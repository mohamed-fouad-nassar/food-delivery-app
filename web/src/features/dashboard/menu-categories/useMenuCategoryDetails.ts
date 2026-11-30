import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getMenuCategoryDetails } from "@/features/dashboard/menu-categories/api";

export function useMenuCategoryDetails(categoryId: string | undefined) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.menuCategoryDetails(categoryId),
    queryFn: () => {
      if (!categoryId) {
        throw new Error("Category ID is required.");
      }
      return getMenuCategoryDetails(categoryId);
    },
    enabled: Boolean(categoryId),
  });

  return { data, isLoading, error };
}
