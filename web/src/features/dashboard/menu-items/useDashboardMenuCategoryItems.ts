import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getDashboardMenuItemsByCategoryId } from "@/features/dashboard/menu-items/api";

export function useDashboardMenuCategoryItems(categoryId: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.menuCategoryItems(categoryId),
    queryFn: () => getDashboardMenuItemsByCategoryId(categoryId),
    enabled: Boolean(categoryId),
  });

  return { data, isLoading, error };
}
