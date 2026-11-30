export { cn } from "cn";

export function setFallbackImage(src: string | null) {
  return src ?? "/fallback.svg";
}

export function formatPrice(price: number, currency = "USD", locale = "en-US") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(price);
}
