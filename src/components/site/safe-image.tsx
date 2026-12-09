import Image from "next/image";

export function SafeImage({
  src,
  alt,
  className = "object-cover",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 800px",
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={className} />;
}
