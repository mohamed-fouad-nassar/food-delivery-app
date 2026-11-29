import { Pencil } from "lucide-react";
import { Link, useParams } from "react-router";

import { PATHS } from "@/paths";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/query-state";
import type { MenuItem } from "@/features/restaurants/types";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuItemStats from "@/features/dashboard/menu-items/menu-item-stats";
import MenuItemDetails from "@/features/dashboard/menu-items/menu-item-details";
import { useMenuItemDetails } from "@/features/dashboard/menu-items/useMenuItemDetails";

export default function Details() {
  const { id } = useParams();
  const { isLoading, error, data } = useMenuItemDetails(id);

  return (
    <div className="space-y-5">
      <QueryState
        error={error}
        isEmpty={!data}
        isLoading={isLoading}
        hasData={data !== undefined}
        emptyMessage="No Menu Items with this id"
      >
        <DashboardPageHeader
          title={`${data?.name} Details`}
          description="view menu item details with its statistics"
        >
          <Button
            nativeButton={false}
            render={
              <Link
                to={PATHS.RESTAURANT.MENU_ITEMS.UPDATE(data?.id as string)}
              />
            }
          >
            <Pencil />
            Edit
          </Button>
        </DashboardPageHeader>

        <MenuItemDetails item={data as MenuItem} />
        {id && <MenuItemStats itemId={id} />}
      </QueryState>
    </div>
  );
}
