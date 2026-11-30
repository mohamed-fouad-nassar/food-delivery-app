import { Plus } from "lucide-react";
import { Link } from "react-router";

import { PATHS } from "@/paths";
import { Button } from "@/components/ui/button";
import DashboardPageHeader from "@/components/dashboard-page-header";
import MenuItemsList from "@/features/dashboard/menu-items/menu-items-list";

export default function DashboardMenuItems() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Menu Items"
        description="Manage and organize your restaurant's menu items."
      >
        <Button
          nativeButton={false}
          render={<Link to={PATHS.RESTAURANT.MENU_ITEMS.CREATE} />}
        >
          <Plus />
          Create New Item
        </Button>
      </DashboardPageHeader>

      <MenuItemsList />
    </div>
  );
}
