import { api } from "@/lib/api";
import type {
  MenuItemsSuccessResponse,
  RestaurantSuccessResponse,
  RestaurantsSuccessResponse,
  MenuCategoriesSuccessResponse,
} from "@/features/restaurants/types";

// ---------------- Restaurant ----------------

export async function getAllRestaurants() {
  const res = await api.get<RestaurantsSuccessResponse>("/restaurants");
  return res.data.data.restaurants;
}

export async function getRestaurantDetails(id: string) {
  const res = await api.get<RestaurantSuccessResponse>(`/restaurants/${id}`);
  return res.data.data.restaurant;
}

// ---------------- Menu Category ----------------

export async function getMenuCategories(id: string) {
  const res = await api.get<MenuCategoriesSuccessResponse>(
    `/restaurants/${id}/menu-categories`,
  );
  return res.data.data.menuCategories;
}

// ---------------- Menu Item ----------------

export async function getMenuCategoryItems(categoryId: string) {
  const res = await api.get<MenuItemsSuccessResponse>(
    `/menu-categories/${categoryId}/items`,
  );
  return res.data.data.menuItems;
}
