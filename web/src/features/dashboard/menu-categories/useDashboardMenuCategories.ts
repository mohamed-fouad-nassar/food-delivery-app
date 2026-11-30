import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getDashboardMenuCategories } from "@/features/dashboard/menu-categories/api";

export function useDashboardMenuCategories(restaurantId: string | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.menuCategories(restaurantId),
    queryFn: () => {
      if (!restaurantId) {
        throw new Error("Restaurant ID is required to load dashboard categories.");
      }
      return getDashboardMenuCategories(restaurantId);
    },
    enabled: Boolean(restaurantId),
  });

  return { data, isLoading, error };
}
