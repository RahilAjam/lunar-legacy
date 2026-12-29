// Lunar albedo map from NASA SVS's CGI Moon Kit (LRO/LROC), https://svs.gsfc.nasa.gov/4720.
const surfaceMap = "/images/lroc-moon.webp";

const surfaceVertex = `
  attribute vec2 aPosition;
  uniform vec2 uCenter, uScale;
  varying vec2 vPoint;
  void main() {
    vPoint = aPosition;
    gl_Position = vec4(uCenter + aPosition * uScale, 0.0, 1.0);
  }
`;

const surfaceFragment = `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uTurn, uOpacity;
  varying vec2 vPoint;
  void main() {
    float r = length(vPoint);
    if (r > 1.34) discard;
    vec3 normal = vec3(vPoint, sqrt(max(0.0001, 1.0 - r * r)));
    vec2 uv = vec2(fract(0.5 + (atan(normal.x, normal.z) + uTurn) / 6.2831853),
                   0.5 - asin(clamp(normal.y, -1.0, 1.0)) / 3.1415927);
    vec3 textureColor = texture2D(uMap, uv).rgb;
    float albedo = dot(textureColor, vec3(0.299, 0.587, 0.114));
    float light = dot(normal, normalize(vec3(-0.78, 0.43, 0.54)));
    float day = pow(max(0.0, light), 0.63);
    vec3 cold = vec3(0.22, 0.27, 0.36);
    vec3 warm = vec3(1.0, 0.89, 0.77);
    vec3 terrain = albedo * (cold * 0.38 + warm * day * 1.55);
    float rim = pow(1.0 - clamp(normal.z, 0.0, 1.0), 5.0);
    terrain += vec3(0.82, 0.42, 0.22) * rim * max(light, 0.0) * 0.22;
    float disk = 1.0 - smoothstep(0.995, 1.005, r);
    float halo = exp(-max(0.0, r - 1.0) * 17.0) * 0.18;
    gl_FragColor = vec4(mix(vec3(0.52, 0.23, 0.09), terrain, disk),
                        uOpacity * mix(halo, 1.0, disk));
  }
`;

const particlesVertex = `
  attribute vec3 aPosition;
  attribute vec2 aRandom;
  uniform vec2 uCenter, uScale;
  uniform float uTurn, uTime, uPixelRatio, uAssembly, uSurfaceOpacity;
  varying vec4 vColor;
  varying vec2 vLunarUv;
  varying float vTerrainMix;

  void main() {
    float ca = cos(uTurn);
    float sa = sin(uTurn);
    vec3 point = aPosition;
    point.xz = mat2(ca, sa, -sa, ca) * point.xz;
    float seed = aRandom.x;
    float front = smoothstep(-0.12, 0.20, point.z);
    float lighting = max(0.0, dot(normalize(point), normalize(vec3(-0.78, 0.43, 0.54))));
    // Vertical position determines when a particle settles into the sphere.
    float altitude = clamp(point.y * 0.5 + 0.5, 0.0, 1.0);
    float delay = altitude * 0.64 + fract(seed * 13.7) * 0.08;
    float travel = smoothstep(delay, delay + 0.28, uAssembly);

    // Start beyond the viewport and fade into view along the inward path.
    float crossAxis = seed * 2.0 - 1.0;
    float edge = 1.12 + fract(seed * 8.7) * 0.27;
    float side = aRandom.y;
    vec2 origin = vec2(crossAxis, edge);
    if (side > 2.5) origin = vec2(-edge, crossAxis);
    else if (side > 1.5) origin = vec2(edge, crossAxis);
    else if (side > 0.5) origin.y = -edge;

    vec2 arc = vec2(-origin.y, origin.x) * sin(travel * 3.1415927)
      * (0.10 + seed * 0.13);
    vec2 destination = uCenter + point.xy * uScale;
    vec2 position = mix(origin, destination, travel) + arc;
    gl_Position = vec4(position, 0.0, 1.0);

    float distanceToEdge = max(abs(position.x), abs(position.y));
    float edgeFade = 1.0 - smoothstep(0.62 + seed * 0.12, 0.91, distanceToEdge);
    float wink = 0.83 + 0.17 * sin(uTime * 1.35 + seed * 102.0);
    float settled = smoothstep(0.77, 1.0, travel);
    float surfaceLight = (0.3 + lighting * 0.68) * mix(0.16, 1.0, front);
    float rim = smoothstep(0.85, 1.0, length(point.xy));
    float sphereAlpha = min(1.0, mix(surfaceLight * 1.12 + rim * 0.24, surfaceLight * 0.24, uSurfaceOpacity));
    float streamAlpha = (0.34 + seed * 0.24) * smoothstep(0.02, 0.18, travel);
    vec3 copper = vec3(1.0, 0.43, 0.20);
    vec3 starlight = vec3(0.96, 0.92, 0.86);
    float visibility = mix(edgeFade, 1.0, smoothstep(0.90, 1.0, uAssembly));
    vec3 color = mix(copper, starlight, seed * 0.46 + lighting * 0.42 * settled);
    vColor = vec4(color, mix(streamAlpha, sphereAlpha, settled) * wink * visibility);
    vLunarUv = vec2(0.5 + atan(aPosition.x, aPosition.z) / 6.2831853,
                    0.5 - asin(clamp(normalize(aPosition).y, -1.0, 1.0)) / 3.1415927);
    vTerrainMix = settled * (1.0 - uSurfaceOpacity);
    gl_PointSize = (0.9 + seed * seed * 1.65 + mix(0.62, 0.48 * (1.0 - uSurfaceOpacity), settled)) * uPixelRatio;
  }
`;

const particlesFragment = `
  precision mediump float;
  uniform sampler2D uMap;
  varying vec4 vColor;
  varying vec2 vLunarUv;
  varying float vTerrainMix;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float glow = 1.0 - smoothstep(0.05, 0.5, r);
    // The surface map shades individual points while leaving the space between them empty.
    vec3 mapColor = texture2D(uMap, vLunarUv).rgb;
    float albedo = dot(mapColor, vec3(0.299, 0.587, 0.114));
    float terrain = mix(0.52, 1.24, smoothstep(0.24, 0.70, albedo));
    gl_FragColor = vec4(vColor.rgb, vColor.a * glow * mix(1.0, terrain, vTerrainMix));
  }
`;

type GL = WebGLRenderingContext;

function program(gl: GL, vertexSource: string, fragmentSource: string) {
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const result = gl.createProgram();
  if (!result) throw new Error("Could not create moon program");

  try {
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("Could not create moon shader");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(result, shader);
      gl.deleteShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) ?? "Moon shader failed");
      }
    }
    gl.linkProgram(result);
    if (!gl.getProgramParameter(result, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(result) ?? "Could not link moon program");
    }
  } catch (error) {
    gl.deleteProgram(result);
    throw error;
  }

  return {
    use: () => gl.useProgram(result),
    attribute: (name: string) => gl.getAttribLocation(result, name),
    uniform: (name: string) => {
      if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(result, name));
      return uniforms.get(name) ?? null;
    },
    dispose: () => gl.deleteProgram(result),
  };
}

function buildParticles(count: number) {
  // A repeatable Fibonacci sphere avoids clumps in the highlights and silhouette.
  const data = new Float32Array(count * 5);
  let seed = 314159;
  for (let index = 0; index < count; index += 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const random = seed / 4294967296;
    const y = 1 - (2 * (index + 0.5)) / count;
    const angle = index * 2.39996323;
    const ring = Math.sqrt(1 - y * y);
    const radius = 1.005 + random ** 14 * 0.075;
    data.set([
      Math.cos(angle) * ring * radius,
      y * radius,
      Math.sin(angle) * ring * radius,
      random,
      index % 4,
    ], index * 5);
  }
  return data;
}

export function createMoonRenderer(canvas: HTMLCanvasElement, rotationSeconds: number) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) throw new Error("WebGL is unavailable");

  const surface = program(gl, surfaceVertex, surfaceFragment);
  const particles = program(gl, particlesVertex, particlesFragment);
  const quad = gl.createBuffer();
  const points = gl.createBuffer();
  const map = gl.createTexture();
  if (!quad || !points || !map) throw new Error("Could not allocate moon buffers");

  const count = window.innerWidth < 768 ? 8_000 : 20_000;
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1.34, -1.34, 1.34, -1.34, -1.34, 1.34, 1.34, 1.34,
  ]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, points);
  gl.bufferData(gl.ARRAY_BUFFER, buildParticles(count), gl.STATIC_DRAW);

  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
    new Uint8Array([126, 125, 131, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const image = new Image();
  const ready = new Promise<void>((resolve) => {
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, map);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      resolve();
    };
    image.onerror = () => resolve();
  });
  image.src = surfaceMap;

  let width = 1;
  let height = 1;
  let ratio = 1;
  const surfacePosition = surface.attribute("aPosition");
  const particlePosition = particles.attribute("aPosition");
  const particleRandom = particles.attribute("aRandom");

  return {
    ready,
    resize() {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      ratio = Math.min(window.devicePixelRatio || 1, 1.65);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    draw({ x, y, radius, time, assembly, surfaceOpacity }: {
      x: number;
      y: number;
      radius: number;
      time: number;
      assembly: number;
      surfaceOpacity: number;
    }) {
      const centerX = x / width * 2 - 1;
      const centerY = 1 - y / height * 2;
      const turn = ((time / rotationSeconds) % 1) * Math.PI * 2;
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (surfaceOpacity > 0) {
        surface.use();
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.enableVertexAttribArray(surfacePosition);
        gl.vertexAttribPointer(surfacePosition, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(surface.uniform("uCenter"), centerX, centerY);
        gl.uniform2f(surface.uniform("uScale"), radius * 2 / width, radius * 2 / height);
        gl.uniform1f(surface.uniform("uTurn"), turn);
        gl.uniform1f(surface.uniform("uOpacity"), surfaceOpacity);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.disableVertexAttribArray(surfacePosition);
      }

      particles.use();
      gl.bindBuffer(gl.ARRAY_BUFFER, points);
      gl.enableVertexAttribArray(particlePosition);
      gl.enableVertexAttribArray(particleRandom);
      gl.vertexAttribPointer(particlePosition, 3, gl.FLOAT, false, 20, 0);
      gl.vertexAttribPointer(particleRandom, 2, gl.FLOAT, false, 20, 12);
      gl.uniform2f(particles.uniform("uCenter"), centerX, centerY);
      gl.uniform2f(particles.uniform("uScale"), radius * 2 / width, radius * 2 / height);
      gl.uniform1f(particles.uniform("uTurn"), turn);
      gl.uniform1f(particles.uniform("uTime"), time);
      gl.uniform1f(particles.uniform("uPixelRatio"), ratio);
      gl.uniform1f(particles.uniform("uAssembly"), assembly);
      gl.uniform1f(particles.uniform("uSurfaceOpacity"), surfaceOpacity);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.disableVertexAttribArray(particlePosition);
      gl.disableVertexAttribArray(particleRandom);
    },
    dispose() {
      image.onload = null;
      image.onerror = null;
      gl.deleteTexture(map);
      gl.deleteBuffer(quad);
      gl.deleteBuffer(points);
      surface.dispose();
      particles.dispose();
    },
  };
}
