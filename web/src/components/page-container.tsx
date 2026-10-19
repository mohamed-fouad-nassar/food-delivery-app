import type { PropsWithChildren } from "react";

export default function PageContainer({ children }: PropsWithChildren) {
  return <div className="px-6 py-8 mx-auto w-full max-w-5xl">{children}</div>;
}
