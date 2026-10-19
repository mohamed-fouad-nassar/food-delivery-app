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
};

// All Restaurants
export type RestaurantSuccessResponse = ApiResponse<{
  restaurants: Restaurant[];
}>;
