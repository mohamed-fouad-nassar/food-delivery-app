import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuItem } from "@/features/dashboard/menu-items/api";

export function useMenuItemDetails(
  itemId: string | undefined,
) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.menuItemDetails(itemId),
    queryFn: () => {
      if (!itemId) {
        throw new Error("Menu item ID is required.");
      }
      return getMenuItem(itemId);
    },
    enabled: Boolean(itemId),
  });

  return { data, isLoading, error };
}
