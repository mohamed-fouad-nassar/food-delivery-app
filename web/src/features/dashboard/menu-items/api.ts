import { api } from "@/lib/api";
import type {
  CreateMenuItemValues,
  MenuItemSuccessResponse,
} from "@/features/dashboard/menu-items/types";
import type { MenuItemsSuccessResponse } from "@/features/restaurants/types";

export async function getMenuItem(itemId: string) {
  const res = await api.get<MenuItemSuccessResponse>(
    `/dashboard/menu-items/${itemId}`,
  );
  return res.data.data.menuItem;
}

export async function getDashboardMenuItemsByCategoryId(categoryId: string) {
  const res = await api.get<MenuItemsSuccessResponse>(
    `/dashboard/menu-categories/${categoryId}/items`,
  );
  return res.data.data.menuItems;
}

export async function createItemApi(
  data: CreateMenuItemValues,
): Promise<MenuItemSuccessResponse> {
  const res = await api.post<MenuItemSuccessResponse>(
    `/dashboard/menu-categories/${data.categoryId}/items`,
    data,
  );
  return res.data;
}
