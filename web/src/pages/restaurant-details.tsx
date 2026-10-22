import { useParams } from "react-router";

import { PATHS } from "@/paths";
import BackBtn from "@/components/back-btn";
import { QueryState } from "@/components/query-state";
import PageContainer from "@/components/page-container";
import type { Restaurant } from "@/features/restaurants/types";
import RestaurantMenu from "@/features/restaurants/restaurant-menu";
import { RestaurantHero } from "@/features/restaurants/restaurant-hero";
import { useRestaurantDetails } from "@/features/restaurants/useRestaurantDetails";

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
        <BackBtn
          title="Back to restaurants"
          fallbackRoute={PATHS.APP.RESTAURANTS}
        />
        <RestaurantHero restaurant={data as Restaurant} />
      </PageContainer>
      <RestaurantMenu restaurantId={id as string} />
    </QueryState>
  );
}
