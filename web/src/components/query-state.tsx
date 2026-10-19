import type { ReactNode } from "react";

import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

type QueryStateProps = {
  isLoading: boolean;
  error: unknown;
  hasData: boolean;
  isEmpty?: boolean;
  onRetry?: () => void;
  loadingState?: ReactNode;
  emptyMessage?: string;
  children: ReactNode;
};

export function QueryState({
  isLoading,
  error,
  hasData,
  isEmpty = false,
  onRetry,
  loadingState,
  emptyMessage,
  children,
}: QueryStateProps) {
  if (isLoading && !hasData) {
    return loadingState ?? <Spinner />;
  }

  if (error && !hasData) {
    return (
      <div role="alert">
        <p>{error instanceof Error ? error.message : "Unable to load data."}</p>
        {onRetry && (
          <Button size="sm" type="button" onClick={onRetry}>
            Retry
          </Button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return <p>{emptyMessage ?? "No items found."}</p>;
  }

  return <>{children}</>;
}
