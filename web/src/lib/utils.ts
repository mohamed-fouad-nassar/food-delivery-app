export { cn } from "cn";

export function setFallbackImage(src: string | null) {
  return src ?? "/fallback.svg";
}
