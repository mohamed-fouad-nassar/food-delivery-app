import z from "zod";

export const MENU_CATEGORY_STATUS = {
  ACTIVE: "ACTIVE",
  PENDING: "PENDING",
  SUSPENDED: "SUSPENDED",
} as const;

import type { ApiResponse } from "@/lib/api";
import type {
  createMenuCategorySchema,
  updateMenuCategorySchema,
} from "@/features/dashboard/menu-categories/validations";
import type { MenuCategory } from "@/features/restaurants/types";

// ---------------- Menu Category ----------------

export type MenuCategorySuccessResponse = ApiResponse<{
  menuCategory: MenuCategory;
}>;

export type CreateMenuCategoryValues = z.infer<typeof createMenuCategorySchema>;
export type UpdateMenuCategoryValues = z.infer<typeof updateMenuCategorySchema>;
