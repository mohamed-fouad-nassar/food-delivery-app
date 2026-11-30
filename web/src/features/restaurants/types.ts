import type { ApiResponse } from "@/lib/api";

// ---------------- Restaurant ----------------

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

export type RestaurantsSuccessResponse = ApiResponse<{
  restaurants: Restaurant[];
}>;

export type RestaurantSuccessResponse = ApiResponse<{
  restaurant: Restaurant;
}>;

// ---------------- Menu Category ----------------

export const MENU_CATEGORY_STATUSES = [
  "PENDING",
  "ACTIVE",
  "SUSPENDED",
] as const;

export type MenuCategoryStatus = (typeof MENU_CATEGORY_STATUSES)[number];

export type MenuCategory = {
  id: string;
  restaurantId: string;
  name: string;
  displayOrder: number;
  status: MenuCategoryStatus;
};

export type MenuCategoriesSuccessResponse = ApiResponse<{
  menuCategories: MenuCategory[];
}>;

// ---------------- Menu Item ----------------

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  unitPrice: number;
  imgUrl: string | null;
  isActive: boolean;
  prepTimeMinutes: number;
  menuCategoryId: string;
};

export type MenuItemStats = {
  ordersCount: Number;
  totalRevenue: String;
  soldUnitsCount: Number;
};

export type MenuItemsSuccessResponse = ApiResponse<{
  menuItems: MenuItem[];
}>;
