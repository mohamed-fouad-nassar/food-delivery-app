import z from "zod";

import {
  MENU_CATEGORY_STATUS,
  type CreateMenuCategoryValues,
  type UpdateMenuCategoryValues,
} from "@/features/dashboard/menu-categories/types";
import type { MenuCategory } from "@/features/restaurants/types";

// Create Menu Category
export const createMenuCategorySchema = z.object({
  name: z
    .string("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters")
    .trim(),
  displayOrder: z
    .number("Order is required")
    .min(1, "Order cannot be less than 1")
    .max(50, "Order cannot be more than 50"),
});
export const createMenuCategoryValues: CreateMenuCategoryValues = {
  displayOrder: 1,
  name: "",
};

// Update Menu Category
export const menuCategoryStatus = [
  { label: "Active", value: MENU_CATEGORY_STATUS.ACTIVE },
  { label: "Suspended", value: MENU_CATEGORY_STATUS.SUSPENDED },
] as const;
const menuCategoryStatusValues = menuCategoryStatus.map((u) => u.value);
const menuCategoryEnum = z.enum(menuCategoryStatusValues);
export type MenuCategoryStatus = z.infer<typeof menuCategoryEnum>;
export const updateMenuCategorySchema = z.object({
  name: z
    .string("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters")
    .trim(),
  displayOrder: z
    .number("Order is required")
    .min(1, "Order cannot be less than 1")
    .max(50, "Order cannot be more than 50"),
  status: z.enum(menuCategoryStatusValues),
});
export const updateMenuCategoryValues = (
  data: MenuCategory,
): UpdateMenuCategoryValues => ({
  displayOrder: data.displayOrder,
  name: data.name,
  status: data.status as MenuCategoryStatus,
});
