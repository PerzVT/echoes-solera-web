import Image, { type ImageProps } from "next/image";
import { mediaUrl } from "@/lib/media";

type MediaImageProps = Omit<ImageProps, "src"> & { src: string };

export function MediaImage({ src, alt, ...props }: MediaImageProps) {
  return <Image src={mediaUrl(src)} alt={alt} {...props} />;
}
