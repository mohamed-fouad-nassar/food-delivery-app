import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuCategories } from "@/features/restaurants/api";

export function useMenuCategories(id: string | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.restaurantMenuCategories(id),
    queryFn: () => {
      if (!id) throw new Error("Restaurant ID is required to load categories.");
      return getMenuCategories(id);
    },
    enabled: Boolean(id),
  });

  return { data, isLoading, error };
}
