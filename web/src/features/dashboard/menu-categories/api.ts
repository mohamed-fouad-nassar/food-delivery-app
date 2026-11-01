import { api } from "@/lib/api";
import type {
  CreateMenuCategoryValues,
  MenuCategorySuccessResponse,
} from "@/features/dashboard/menu-categories/types";

export async function getMenuCategoryDetails(categoryId: string) {
  const res = await api.get<MenuCategorySuccessResponse>(
    `/menu-categories/${categoryId}`,
  );
  return res.data.data.menuCategory;
}

export async function createCategoryApi(
  restaurantId: string,
  data: CreateMenuCategoryValues,
): Promise<MenuCategorySuccessResponse> {
  const res = await api.post<MenuCategorySuccessResponse>(
    `/restaurants/${restaurantId}/menu-categories`,
    data,
  );
  return res.data;
}

export async function updateCategoryApi(
  categoryId: string,
  data: CreateMenuCategoryValues,
): Promise<MenuCategorySuccessResponse> {
  const res = await api.patch<MenuCategorySuccessResponse>(
    `/menu-categories/${categoryId}`,
    data,
  );
  return res.data;
}
