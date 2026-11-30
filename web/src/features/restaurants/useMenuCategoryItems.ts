import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuCategoryItems } from "@/features/restaurants/api";

export function useMenuCategoryItems(categoryId: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurantMenuCategoryItems(categoryId),
    queryFn: () => getMenuCategoryItems(categoryId),
    enabled: Boolean(categoryId),
  });

  return { data, isLoading, error };
}
