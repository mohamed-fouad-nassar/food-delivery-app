import { useParams } from "react-router";

import BackBtn from "@/components/back-btn";
import { QueryState } from "@/components/query-state";
import PageContainer from "@/components/page-container";
import type { Restaurant } from "@/features/restaurants/types";
import { RestaurantHero } from "@/features/restaurants/restaurant-hero";
import { useRestaurantDetails } from "@/features/restaurants/useRestaurantDetails";
import { RestaurantMenuDetails } from "@/features/restaurants/restaurant-menu-details";
import { RestaurantMenuCategories } from "@/features/restaurants/restaurant-menu-categories";

export default function RestaurantDetails() {
  const { id } = useParams();
  const { isLoading, error, data } = useRestaurantDetails(id as string);

  return (
    <QueryState
      error={error}
      isLoading={isLoading}
      hasData={data !== undefined}
    >
      <PageContainer>
        <BackBtn title="Back to restaurants" />
        <RestaurantHero restaurant={data as Restaurant} />
      </PageContainer>

      <RestaurantMenuCategories restaurantId={id as string} />
      <RestaurantMenuDetails restaurantId={id as string} />
    </QueryState>
  );
}
