import { Link } from "react-router";
import { Plus } from "lucide-react";

import { PATHS } from "@/paths";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { QueryState } from "@/components/query-state";
import type { MenuItem } from "@/features/restaurants/types";
import MenuItemRow from "@/features/dashboard/menu-items/menu-item-row";
import MenuItemCard from "@/features/dashboard/menu-items/menu-item-card";
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card";
import { useDashboardMenuCategoryItems } from "@/features/dashboard/menu-items/useDashboardMenuCategoryItems";

export default function MenuCategoryItemsList({
  categoryId,
}: {
  categoryId: string;
}) {
  const { isLoading, error, data } =
    useDashboardMenuCategoryItems(categoryId);

  return (
    <Card>
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Menu Items</CardTitle>
        <Button
          size="sm"
          variant="secondary"
          nativeButton={false}
          render={
            <Link
              to={`${PATHS.RESTAURANT.MENU_ITEMS.CREATE}?category=${categoryId}`}
            />
          }
        >
          <Plus />
          Add New Item
        </Button>
      </CardHeader>
      <CardContent>
        <QueryState
          error={error}
          isLoading={isLoading}
          isEmpty={data?.length === 0}
          hasData={data !== undefined}
          emptyMessage="There is no items in this category"
        >
          <div className="hidden overflow-x-auto lg:block">
            <DataTable
              titles={[
                "Id",
                "Image",
                "Name",
                "Preparation Time",
                "Status",
                "Unit Price",
                "Actions",
              ]}
              data={data as MenuItem[]}
            >
              {(item) => <MenuItemRow item={item} key={item.id} />}
            </DataTable>
          </div>

          <div className="grid gap-3 lg:hidden">
            {data?.map((item) => (
              <MenuItemCard item={item} key={item.id} />
            ))}
          </div>
        </QueryState>
      </CardContent>
    </Card>
  );
}
