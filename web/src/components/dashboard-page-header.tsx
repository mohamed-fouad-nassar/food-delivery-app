import { cn } from "cn";
import type { PropsWithChildren } from "react";

export default function DashboardPageHeader({
  title,
  children,
  className,
  description,
}: PropsWithChildren<{
  title: string;
  className?: string;
  description: string;
}>) {
  return (
    <section
      className={cn(
        "flex flex-col sm:flex-row justify-between gap-2 mb-8",
        className,
      )}
    >
      <div>
        <h1 className="pb-1 text-2xl font-semibold">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {children ?? null}
    </section>
  );
}
