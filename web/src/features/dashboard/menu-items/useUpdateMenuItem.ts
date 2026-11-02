import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { PATHS } from "@/paths";
import { getAxiosErrorMsg } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { QUERY_KEYS } from "@/lib/react-query";
import { updateItemApi } from "@/features/dashboard/menu-items/api";
import type { UpdateMenuItemValues } from "@/features/dashboard/menu-items/types";

export function useUpdateMenuItem() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: updateItem, isPending: isUpdating } = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateMenuItemValues;
      previousCategoryId: string;
    }) => updateItemApi(id, data),
    onSuccess: (res, variables) => {
      const categoryIds = new Set([
        variables.previousCategoryId,
        res.data.menuItem.menuCategoryId,
      ]);

      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.dashboard.menuItemDetails(variables.id),
      });

      categoryIds.forEach((categoryId) => {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.restaurantMenuCategoryItems(categoryId),
        });
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.dashboard.menuCategoryItems(categoryId),
        });
      });
      toast.add({ type: "success", description: res.message });
      navigate(
        PATHS.RESTAURANT.MENU_CATEGORIES.DETAILS(
          res.data.menuItem.menuCategoryId,
        ),
      );
    },
    onError: (err: unknown) => {
      const message = getAxiosErrorMsg(err);
      toast.add({ type: "error", description: message });
    },
  });

  return { isUpdating, updateItem };
}
