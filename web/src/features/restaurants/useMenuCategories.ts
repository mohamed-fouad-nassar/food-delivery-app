import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuCategories } from "@/features/restaurants/api";

export function useMenuCategories(id: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurantMenuCategories(id),
    queryFn: () => getMenuCategories(id),
    enabled: Boolean(id),
  });

  return { data, isLoading, error };
}
