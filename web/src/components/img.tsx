import { cn, setFallbackImage } from "@/lib/utils";

export function Img({
  alt,
  src,
  className,
}: {
  alt: string;
  src: string | null;
  className?: string;
}) {
  return (
    <img
      alt={alt}
      className={cn(
        "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out",
        className,
      )}
      src={setFallbackImage(src)}
    />
  );
}
