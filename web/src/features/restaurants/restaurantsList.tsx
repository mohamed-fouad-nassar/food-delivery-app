import { QueryState } from "@/components/query-state";
import { RestaurantCard } from "@/features/restaurants/restaurant-card";
import { useAllRestaurants } from "@/features/restaurants/useAllRestaurants";

export default function RestaurantsList() {
  const { isLoading, data, error } = useAllRestaurants();

  return (
    <QueryState
      error={error}
      isLoading={isLoading}
      hasData={data !== undefined}
      isEmpty={data?.length === 0}
      emptyMessage="No Restaurants Data Yet"
    >
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {data?.map((restaurant) => (
          <RestaurantCard restaurant={restaurant} key={restaurant.id} />
        ))}
      </section>
    </QueryState>
  );
}
