import { useParams } from "react-router";

import BackBtn from "@/components/back-btn";
import { QueryState } from "@/components/query-state";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import type { MenuCategory } from "@/features/restaurants/types";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuItemForm from "@/features/dashboard/menu-items/menu-item-form";
import { useMenuItemDetails } from "@/features/dashboard/menu-items/useMenuItemDetails";
import { useDashboardMenuCategories } from "@/features/dashboard/menu-categories/useDashboardMenuCategories";

export default function DashboardUpdateMenuItem() {
  const { id } = useParams();
  const { data: userData } = useCurrentUser();
  const { isLoading, error, data } = useDashboardMenuCategories(
    userData?.user.restaurant?.id,
  );
  const {
    data: menuItem,
    error: menuItemErr,
    isLoading: isLoadingMenuItem,
  } = useMenuItemDetails(id);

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
        error={error || menuItemErr}
        isEmpty={!data || !menuItem}
        isLoading={isLoading || isLoadingMenuItem}
        hasData={data !== undefined && menuItem !== undefined}
        emptyMessage={
          !data
            ? "There is no menu categories. add menu category first. then the menu items"
            : "There is no menu item with this id"
        }
      >
        <MenuItemForm
          categories={data as MenuCategory[]}
          menuItem={menuItem}
          categoryId={menuItem?.menuCategoryId ?? ""}
        />
      </QueryState>
    </div>
  );
}
