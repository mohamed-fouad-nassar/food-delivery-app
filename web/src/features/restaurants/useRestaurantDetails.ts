import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getRestaurantDetails } from "@/features/restaurants/api";

export function useRestaurantDetails(id: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurantDetails(id),
    queryFn: () => getRestaurantDetails(id),
    enabled: Boolean(id),
  });

  return { data, isLoading, error };
}
