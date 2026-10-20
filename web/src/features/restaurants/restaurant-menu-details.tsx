import PageContainer from "@/components/page-container";
import { RestaurantMenuCard } from "@/features/restaurants/restaurant-menu-card";

export function RestaurantMenuDetails({
  restaurantId,
}: {
  restaurantId: string;
}) {
  console.log(restaurantId);

  return (
    <PageContainer>
      <section className="space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <RestaurantMenuCard key={i} item="Menu Card item" />
        ))}
      </section>
    </PageContainer>
  );
}
