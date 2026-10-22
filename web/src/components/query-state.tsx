import type { ReactNode } from "react";
import { AlertTriangle, FileXCorner } from "lucide-react";

import {
  Alert,
  AlertTitle,
  AlertAction,
  AlertDescription,
} from "@/components/ui/alert";
import {
  Empty,
  EmptyMedia,
  EmptyTitle,
  EmptyHeader,
  EmptyDescription,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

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
  if (isLoading && !hasData) return loadingState ?? <Spinner />;

  if (error && !hasData)
    return (
      <Alert variant="destructive">
        <AlertTriangle />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error instanceof Error ? error.message : "Unable to load data."}
        </AlertDescription>
        {onRetry && (
          <AlertAction>
            <Button size="sm" type="button" onClick={onRetry}>
              Retry
            </Button>
          </AlertAction>
        )}
      </Alert>
    );

  if (isEmpty)
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FileXCorner />
          </EmptyMedia>
          <EmptyTitle>No Items Found</EmptyTitle>
          <EmptyDescription>{emptyMessage}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );

  return <>{children}</>;
}
