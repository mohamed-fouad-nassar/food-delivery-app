import { api } from "@/lib/api";
import type {
  CreateMenuCategoryValues,
  MenuCategorySuccessResponse,
  UpdateMenuCategoryValues,
} from "@/features/dashboard/menu-categories/types";
import type { MenuCategoriesSuccessResponse } from "@/features/restaurants/types";

export async function getMenuCategoryDetails(categoryId: string) {
  const res = await api.get<MenuCategorySuccessResponse>(
    `/dashboard/menu-categories/${categoryId}`,
  );
  return res.data.data.menuCategory;
}

export async function getDashboardMenuCategories(restaurantId: string) {
  const res = await api.get<MenuCategoriesSuccessResponse>(
    `/dashboard/restaurants/${restaurantId}/menu-categories`,
  );
  return res.data.data.menuCategories;
}

export async function createCategoryApi(
  restaurantId: string,
  data: CreateMenuCategoryValues,
): Promise<MenuCategorySuccessResponse> {
  const res = await api.post<MenuCategorySuccessResponse>(
    `/dashboard/restaurants/${restaurantId}/menu-categories`,
    data,
  );
  return res.data;
}

export async function updateCategoryApi(
  categoryId: string,
  data: UpdateMenuCategoryValues,
): Promise<MenuCategorySuccessResponse> {
  const res = await api.patch<MenuCategorySuccessResponse>(
    `/dashboard/menu-categories/${categoryId}`,
    data,
  );
  return res.data;
}
