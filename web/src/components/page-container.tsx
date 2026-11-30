import { cn } from "cn";
import type { PropsWithChildren } from "react";

export default function PageContainer({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={cn("px-6 py-8 mx-auto w-full max-w-5xl", className)}>
      {children}
    </div>
  );
}
