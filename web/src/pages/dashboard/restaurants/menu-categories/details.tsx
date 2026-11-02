import { Pencil } from "lucide-react";
import { Link, useParams } from "react-router";

import { PATHS } from "@/paths";
import { Button } from "@/components/ui/button";
import { QueryState } from "@/components/query-state";
import type { MenuCategory } from "@/features/restaurants/types";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuCategoryDetails from "@/features/dashboard/menu-categories/menu-category-details";
import MenuCategoryItemsList from "@/features/dashboard/menu-categories/menu-category-items-list";
import { useMenuCategoryDetails } from "@/features/dashboard/menu-categories/useMenuCategoryDetails";

export default function DashboardMenuCategoryDetails() {
  const { id } = useParams();
  const { isLoading, error, data } = useMenuCategoryDetails(id);

  return (
    <div className="space-y-5">
      <QueryState
        isLoading={isLoading}
        hasData={data !== undefined}
        error={error}
        isEmpty={!data}
        emptyMessage="No Menu category with this id"
      >
        <DashboardPageHeader
          title={`${data?.name} Details`}
          description="view menu category details with its included items"
        >
          <Button
            nativeButton={false}
            render={
              <Link
                to={PATHS.RESTAURANT.MENU_CATEGORIES.UPDATE(data?.id as string)}
              />
            }
          >
            <Pencil />
            Edit
          </Button>
        </DashboardPageHeader>

        <MenuCategoryDetails category={data as MenuCategory} />
        {id && <MenuCategoryItemsList categoryId={id} />}
      </QueryState>
    </div>
  );
}
