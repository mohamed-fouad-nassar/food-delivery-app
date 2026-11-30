import { DataTable } from "@/components/data-table";
import { QueryState } from "@/components/query-state";
import { Card, CardContent } from "@/components/ui/card";
import type { MenuItem } from "@/features/restaurants/types";
import MenuItemRow from "@/features/dashboard/menu-items/menu-item-row";
import MenuItemCard from "@/features/dashboard/menu-items/menu-item-card";
import { useDashboardAllMenuItems } from "@/features/dashboard/menu-items/useDashboardAllMenuItems";

export default function MenuItemsList() {
  const { isLoading, error, data } = useDashboardAllMenuItems();

  return (
    <Card>
      <CardContent>
        <QueryState
          error={error}
          isLoading={isLoading}
          isEmpty={data?.length === 0}
          hasData={data !== undefined}
          emptyMessage="There is no menu items for this restaurant"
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
