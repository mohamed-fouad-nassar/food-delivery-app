import z from "zod";

import type { MenuItem } from "@/features/restaurants/types";

export const createMenuItemSchema = z.object({
  name: z
    .string("Name is required")
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters")
    .trim(),
  description: z
    .string("Description is required")
    .min(10, "Description cannot be less than 10 characters")
    .max(500, "Description cannot be more than 500 characters"),
  isActive: z.boolean(),
  unitPrice: z
    .number("Unit Price is required")
    .min(0, "Unit Price cannot be negative value"),
  prepTimeMinutes: z
    .number("preparation Time is required")
    .min(1, "preparation Time cannot be less than 1"),
  categoryId: z.string("Category id is required"),
  imgUrl: z.string("Image Url must be a string").optional(),
});

export const createMenuItemValues = (categoryId: string) => ({
  categoryId,
  name: "",
  description: "",
  unitPrice: 0,
  prepTimeMinutes: 1,
  isActive: true,
  imgUrl: "https://placehold.co/600x400?text=Menu+Item+Img",
});

export const updateMenuItemSchema = createMenuItemSchema;

export const updateMenuItemValues = (data: MenuItem) => ({
  name: data.name,
  description: data.description,
  isActive: data.isActive,
  unitPrice: data.unitPrice,
  prepTimeMinutes: data.prepTimeMinutes,
  imgUrl: data.imgUrl ?? undefined,
  categoryId: data.menuCategoryId,
});
