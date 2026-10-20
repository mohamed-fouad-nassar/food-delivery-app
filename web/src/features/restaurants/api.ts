import { api } from "@/lib/api";
import type {
  RestaurantSuccessResponse,
  RestaurantsSuccessResponse,
} from "@/features/restaurants/types";

export async function getAllRestaurants() {
  const res = await api.get<RestaurantsSuccessResponse>("/restaurants");
  return res.data.data.restaurants;
}

export async function getRestaurantDetails(id: string) {
  const res = await api.get<RestaurantSuccessResponse>(`/restaurants/${id}`);
  return res.data.data.restaurant;
}
