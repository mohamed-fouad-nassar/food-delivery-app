import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { PATHS } from "@/paths";
import { getAxiosErrorMsg } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { QUERY_KEYS } from "@/lib/react-query";
import { updateCategoryApi } from "@/features/dashboard/menu-categories/api";
import type { UpdateMenuCategoryValues } from "@/features/dashboard/menu-categories/types";

export function useUpdateCategory() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: updateCategory, isPending: isUpdating } = useMutation({
    mutationFn: ({
      categoryId,
      data,
    }: {
      categoryId: string;
      data: UpdateMenuCategoryValues;
    }) => updateCategoryApi(categoryId, data),
    onSuccess: (res, variables) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.restaurants,
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.dashboard.menuCategoryDetails(
          variables.categoryId,
        ),
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.dashboard.menuCategories(
          res.data.menuCategory.restaurantId,
        ),
      });
      toast.add({ type: "success", description: res.message });
      navigate(
        PATHS.RESTAURANT.MENU_CATEGORIES.DETAILS(res?.data.menuCategory.id),
      );
    },
    onError: (err: unknown) => {
      const message = getAxiosErrorMsg(err);
      toast.add({ type: "error", description: message });
    },
  });

  return { isUpdating, updateCategory };
}
