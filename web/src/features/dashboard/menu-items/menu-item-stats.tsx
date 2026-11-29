import { Clock3, ShoppingBag, ArrowUpRight } from "lucide-react";

import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { QueryState } from "@/components/query-state";
import { useMenuItemStats } from "@/features/dashboard/menu-items/useMenuItemStats";

export default function MenuItemStats({ itemId }: { itemId: string }) {
  const { data, isLoading, error } = useMenuItemStats(itemId);

  return (
    <QueryState
      error={error}
      isLoading={isLoading}
      hasData={data !== undefined}
      emptyMessage="No stats for this item yet"
    >
      <section className="space-y-4" aria-labelledby="menu-item-stats-title">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="menu-item-stats-title" className="text-xl font-semibold">
              Performance
            </h2>
            <p className="text-sm text-muted-foreground">
              A quick look at this item&apos;s activity
            </p>
          </div>
          <Badge variant="outline">Sample data · not connected</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Card size="sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardDescription>Total Order Numbers</CardDescription>
              <ShoppingBag
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">
                {String(data?.ordersCount)}
              </p>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardDescription>Total Sold Units</CardDescription>
              <Clock3
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">
                {String(data?.soldUnitsCount)}
              </p>
            </CardContent>
          </Card>

          <Card size="sm">
            <CardHeader className="flex flex-row items-center justify-between gap-3">
              <CardDescription>Total Revenue</CardDescription>
              <ArrowUpRight
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">
                {formatPrice(Number(data?.totalRevenue))}
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </QueryState>
  );
}
