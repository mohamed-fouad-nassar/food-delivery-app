import { QueryState } from "@/components/query-state";
import PageContainer from "@/components/page-container";
import { RestaurantMenuCard } from "@/features/restaurants/restaurant-menu-card";
import { useMenuCategoryItems } from "@/features/restaurants/useMenuCategoryItems";

export function RestaurantMenuDetails({
  categoryId,
  restaurantId,
}: {
  categoryId: string;
  restaurantId: string;
}) {
  const { isLoading, data, error } = useMenuCategoryItems(
    restaurantId,
    categoryId,
  );

  return (
    <PageContainer>
      <QueryState
        error={error}
        isLoading={isLoading}
        hasData={data !== undefined}
        isEmpty={data?.length === 0}
        emptyMessage="There is no items in this category yet"
      >
        <section className="space-y-4">
          {data?.map((item) => (
            <RestaurantMenuCard key={item.id} item={item} />
          ))}
        </section>
      </QueryState>
    </PageContainer>
  );
}
