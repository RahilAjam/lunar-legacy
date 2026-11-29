import Image from "next/image";

type PhotoFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export default function PhotoFrame({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: PhotoFrameProps) {
  return (
    <div className={`photo-frame ${className}`.trim()}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
    </div>
  );
}
