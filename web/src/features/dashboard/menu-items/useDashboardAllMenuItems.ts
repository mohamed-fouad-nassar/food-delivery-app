import { useQuery } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/react-query";
import { getDashboardAllMenuItems } from "@/features/dashboard/menu-items/api";

export function useDashboardAllMenuItems() {
  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEYS.dashboard.allMenuItems,
    queryFn: () => getDashboardAllMenuItems(),
  });

  return { data, isLoading, error };
}
