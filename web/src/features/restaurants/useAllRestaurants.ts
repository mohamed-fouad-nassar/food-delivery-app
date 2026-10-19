import { getAllRestaurants } from "@/features/restaurants/api";
import { QUERY_KEYS } from "@/lib/react-query";
import { useQuery } from "@tanstack/react-query";

export function useAllRestaurants() {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurants,
    queryFn: getAllRestaurants,
  });

  return { data, isLoading, error };
}
