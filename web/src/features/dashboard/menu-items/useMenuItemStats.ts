import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuItemStats } from "@/features/dashboard/menu-items/api";

export function useMenuItemStats(itemId: string | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.menuItemStats(itemId),
    queryFn: () => {
      if (!itemId) {
        throw new Error("Menu item ID is required.");
      }
      return getMenuItemStats(itemId);
    },
    enabled: Boolean(itemId),
  });

  return { data, isLoading, error };
}
