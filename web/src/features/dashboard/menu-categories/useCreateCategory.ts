import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { PATHS } from "@/paths";
import { getAxiosErrorMsg } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { QUERY_KEYS } from "@/lib/react-query";
import { createCategoryApi } from "@/features/dashboard/menu-categories/api";
import type { CreateMenuCategoryValues } from "@/features/dashboard/menu-categories/types";

export function useCreateCategory() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: createCategory, isPending: isCreating } = useMutation({
    mutationFn: ({
      restaurantId,
      data,
    }: {
      restaurantId: string;
      data: CreateMenuCategoryValues;
    }) => createCategoryApi(restaurantId, data),
    onSuccess: (res, variables) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.restaurants,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.dashboard.menuCategories(variables.restaurantId),
      });
      toast.add({ type: "success", description: res.message });
      navigate(PATHS.RESTAURANT.MENU_CATEGORIES.INDEX);
    },
    onError: (err: unknown) => {
      const message = getAxiosErrorMsg(err);
      toast.add({ type: "error", description: message });
    },
  });

  return { isCreating, createCategory };
}
