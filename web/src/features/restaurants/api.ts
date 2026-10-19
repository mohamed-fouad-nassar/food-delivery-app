import type { RestaurantSuccessResponse } from "@/features/restaurants/types";
import { api } from "@/lib/api";

export async function getAllRestaurants() {
  const res = await api.get<RestaurantSuccessResponse>("/restaurants");
  return res.data.data.restaurants;
}
