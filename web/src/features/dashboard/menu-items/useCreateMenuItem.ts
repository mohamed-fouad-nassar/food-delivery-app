import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { PATHS } from "@/paths";
import { getAxiosErrorMsg } from "@/lib/api";
import { toast } from "@/components/ui/toast";
import { QUERY_KEYS } from "@/lib/react-query";
import { createItemApi } from "@/features/dashboard/menu-items/api";
import type { CreateMenuItemValues } from "@/features/dashboard/menu-items/types";

export function useCreateMenuItem() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: createItem, isPending: isCreating } = useMutation({
    mutationFn: ({
      data,
    }: {
      data: CreateMenuItemValues;
    }) => createItemApi(data),
    onSuccess: (res) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.restaurantMenuCategoryItems(
          res.data.menuItem.menuCategoryId,
        ),
      });
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.dashboard.menuCategoryItems(
          res.data.menuItem.menuCategoryId,
        ),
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

  return { isCreating, createItem };
}
