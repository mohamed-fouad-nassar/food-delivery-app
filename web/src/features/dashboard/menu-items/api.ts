import { api } from "@/lib/api";
import type {
  CreateMenuItemValues,
  MenuItemSuccessResponse,
} from "@/features/dashboard/menu-items/types";

export async function getMenuItem(itemId: string) {
  const res = await api.get<MenuItemSuccessResponse>(`/menu-items/${itemId}`);
  return res.data.data.menuItem;
}

export async function createItemApi(
  data: CreateMenuItemValues,
): Promise<MenuItemSuccessResponse> {
  const res = await api.post<MenuItemSuccessResponse>(
    `/menu-categories/${data.categoryId}/items`,
    data,
  );
  return res.data;
}
