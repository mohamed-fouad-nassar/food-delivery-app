import type { ApiResponse } from "@/lib/api";

export type RestaurantStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTED"
  | "SUSPENDED";

export type Restaurant = {
  id: string;
  coverUrl: string | null;
  logoUrl: string | null;
  userId: string;
  name: string;
  description: string | null;
  street: string;
  city: string;
  state: string;
  lat: string;
  lng: string;
  isOpen: boolean;
  status: RestaurantStatus;
  type: string;
  rating: number | null;
  reviewCount: number;
};

// All Restaurants
export type RestaurantsSuccessResponse = ApiResponse<{
  restaurants: Restaurant[];
}>;

export type RestaurantSuccessResponse = ApiResponse<{
  restaurant: Restaurant;
}>;
