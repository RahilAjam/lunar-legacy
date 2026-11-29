"use client";

import { useEffect, useRef, useState } from "react";

import Moon from "@/components/Moon";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const VERTEX_SHADER = `
  attribute vec3 aPosition;
  attribute float aSeed;
  attribute float aSize;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vSeed;
  varying float vShade;

  void main() {
    vec3 pos = aPosition;

    float angle = uTime * 0.22;
    float ca = cos(angle);
    float sa = sin(angle);
    pos.xz = mat2(ca, -sa, sa, ca) * pos.xz;

    float tilt = sin(uTime * 0.07) * 0.18;
    float ct = cos(tilt);
    float st = sin(tilt);
    pos.yz = mat2(ct, -st, st, ct) * pos.yz;

    float perspective = 2.5 / (2.5 - pos.z);
    gl_Position = vec4(pos.xy * perspective, 0.0, 1.0);
    gl_PointSize = max(1.0, aSize * 1.25) * uPixelRatio;

    float depthShade = smoothstep(-0.75, 0.75, pos.z);
    vShade = 0.35 + depthShade * 0.65;
    vSeed = aSeed;
    vAlpha = (0.35 + aSeed * 0.35) * (0.45 + depthShade * 0.55);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying float vAlpha;
  varying float vSeed;
  varying float vShade;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.05, d);
    vec3 ember = vec3(1.0, 0.36, 0.12);
    vec3 light = vec3(1.0, 0.96, 0.89);
    vec3 color = mix(ember, light, soft * vShade * (0.4 + vSeed * 0.6));
    gl_FragColor = vec4(color, soft * vAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not create shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(message ?? "Shader compilation failed");
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!program) throw new Error("Could not create program");
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(message ?? "Program linking failed");
  }
  return program;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function particleCount() {
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 4;

  if (width < 768) return 30_000;
  if (width >= 1200 && cores >= 8) return 500_000;
  if (cores >= 4) return 150_000;
  return 80_000;
}

/** Points evenly distributed across a full 3D sphere. */
function buildParticles(count: number) {
  const data = new Float32Array(count * 5);
  const random = mulberry32(0x1a2b3c4d);
  const radius = 0.88;

  for (let i = 0; i < count; i += 1) {
    const cosTheta = random() * 2 - 1;
    const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
    const phi = random() * Math.PI * 2;
    const ux = sinTheta * Math.cos(phi);
    const uy = sinTheta * Math.sin(phi);
    const uz = cosTheta;

    const offset = i * 5;
    data[offset] = ux * radius + (random() - 0.5) * 0.006;
    data[offset + 1] = uy * radius + (random() - 0.5) * 0.006;
    data[offset + 2] = uz * radius + (random() - 0.5) * 0.006;
    data[offset + 3] = random();
    data[offset + 4] = 0.5 + random() * 1.2;
  }

  return data;
}

type ParticleMoonProps = {
  className?: string;
  decorative?: boolean;
};

export default function ParticleMoon({
  className = "",
  decorative = true,
}: ParticleMoonProps) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (failed) return;

    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    let gl: WebGLRenderingContext | null = null;
    let frame = 0;
    let observer: ResizeObserver | null = null;

    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
      });
      if (!gl) throw new Error("WebGL unavailable");

      const context = gl;
      const program = createProgram(context);
      const buffer = context.createBuffer();
      if (!buffer) throw new Error("Could not create buffer");

      const data = buildParticles(particleCount());
      host.dataset.particles = String(data.length / 5);
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.bufferData(context.ARRAY_BUFFER, data, context.STATIC_DRAW);

      const position = context.getAttribLocation(program, "aPosition");
      const seed = context.getAttribLocation(program, "aSeed");
      const size = context.getAttribLocation(program, "aSize");
      const time = context.getUniformLocation(program, "uTime");
      const pixelRatio = context.getUniformLocation(program, "uPixelRatio");

      context.useProgram(program);
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.enableVertexAttribArray(position);
      context.vertexAttribPointer(position, 3, context.FLOAT, false, 20, 0);
      context.enableVertexAttribArray(seed);
      context.vertexAttribPointer(seed, 1, context.FLOAT, false, 20, 12);
      context.enableVertexAttribArray(size);
      context.vertexAttribPointer(size, 1, context.FLOAT, false, 20, 16);

      context.disable(context.DEPTH_TEST);
      context.enable(context.BLEND);
      context.blendFunc(context.SRC_ALPHA, context.ONE);
      context.clearColor(0, 0, 0, 0);

      const resize = () => {
        const rect = host.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        context.viewport(0, 0, canvas.width, canvas.height);
        context.uniform1f(pixelRatio, dpr);
        context.uniform1f(time, 0);
        context.clear(context.COLOR_BUFFER_BIT);
        context.drawArrays(context.POINTS, 0, data.length / 5);
      };

      observer = new ResizeObserver(resize);
      observer.observe(host);
      resize();

      if (!reduceMotion) {
        const render = (now: number) => {
          context.uniform1f(time, now * 0.001);
          context.clear(context.COLOR_BUFFER_BIT);
          context.drawArrays(context.POINTS, 0, data.length / 5);
          frame = requestAnimationFrame(render);
        };
        frame = requestAnimationFrame(render);
      }

      return () => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
        context.deleteBuffer(buffer);
        context.deleteProgram(program);
      };
    } catch {
      setFailed(true);
      return () => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      };
    }
  }, [failed, reduceMotion]);

  if (failed) {
    return (
      <Moon
        size="fluid"
        decorative={decorative}
        className={`${className} moon-fallback`.trim()}
      />
    );
  }

  return (
    <span
      ref={hostRef}
      className={`particle-moon ${className}`.trim()}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Glowing moon made of particles"}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </span>
  );
}
