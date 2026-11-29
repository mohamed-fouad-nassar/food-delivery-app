import { useParams } from "react-router";

import { QueryState } from "@/components/query-state";
import type { MenuCategory } from "@/features/restaurants/types";
import DashboardPageHeader from "@/components/dashboard-page-header";
import UpdateMenuCategoryForm from "@/features/dashboard/menu-categories/menu-category-update-form";
import { useMenuCategoryDetails } from "@/features/dashboard/menu-categories/useMenuCategoryDetails";

export default function DashboardUpdateMenuCategory() {
  const { id } = useParams();
  const { isLoading, data, error } = useMenuCategoryDetails(id);

  return (
    <div className="max-w-2xl mx-auto w-full">
      <DashboardPageHeader
        title="Edit Menu Category"
        description="Edit menu category details for your restaurant"
      />

      <QueryState
        isLoading={isLoading}
        error={error}
        hasData={data !== undefined}
        emptyMessage="There is no menu category with this id"
      >
        <UpdateMenuCategoryForm category={data as MenuCategory} />
      </QueryState>
    </div>
  );
}
