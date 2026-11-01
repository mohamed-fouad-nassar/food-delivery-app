import { useSearchParams } from "react-router";

import BackBtn from "@/components/back-btn";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuItemForm from "@/features/dashboard/menu-items/menu-item-form";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { QueryState } from "@/components/query-state";
import { useDashboardMenuCategories } from "@/features/dashboard/menu-categories/useDashboardMenuCategories";
import type { MenuCategory } from "@/features/restaurants/types";

export default function DashboardCreateMenuItem() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("category") || "";
  const { data: userData } = useCurrentUser();
  const { isLoading, error, data } = useDashboardMenuCategories(
    userData?.user.restaurant?.id,
  );

  return (
    <div className="max-w-2xl mx-auto w-full">
      <DashboardPageHeader
        className="flex-col-reverse"
        title="Create new menu item"
        description="Add a new menu items to your restaurant menu categories"
      >
        <BackBtn className="mb-0" />
      </DashboardPageHeader>

      <QueryState
        error={error}
        isLoading={isLoading}
        hasData={data !== undefined}
        isEmpty={data?.length === 0}
        emptyMessage="There is no menu categories. add menu category first. then the menu items"
      >
        <MenuItemForm
          categoryId={categoryId}
          categories={data as MenuCategory[]}
        />
      </QueryState>
    </div>
  );
}
