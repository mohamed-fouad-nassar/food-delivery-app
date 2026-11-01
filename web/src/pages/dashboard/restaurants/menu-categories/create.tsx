import DashboardPageHeader from "@/components/dashboard-page-header";
import CreateMenuCategoryForm from "@/features/dashboard/menu-categories/menu-category-create-form";

export default function DashboardCreateMenuCategory() {
  return (
    <div className="max-w-2xl mx-auto w-full">
      <DashboardPageHeader
        title="Create Menu Category"
        description="Add a new menu category for your restaurant"
      />

      <CreateMenuCategoryForm />
    </div>
  );
}
