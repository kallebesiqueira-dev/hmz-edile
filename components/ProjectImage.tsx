import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  objectPosition?: string;
};

export function ProjectImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
  objectPosition = "center",
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className ?? ""}`}
      style={{ objectPosition }}
    />
  );
}
