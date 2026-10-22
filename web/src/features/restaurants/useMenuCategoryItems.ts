import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuCategoryItems } from "@/features/restaurants/api";

export function useMenuCategoryItems(restaurantId: string, categoryId: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurantMenuCategoryItems(restaurantId, categoryId),
    queryFn: () => getMenuCategoryItems(restaurantId, categoryId),
    enabled: Boolean(restaurantId && categoryId),
  });

  return { data, isLoading, error };
}
