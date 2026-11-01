import z from "zod";

import type { ApiResponse } from "@/lib/api";
import type { createMenuItemSchema } from "@/features/dashboard/menu-items/validations";
import type { MenuItem } from "@/features/restaurants/types";

export type MenuItemSuccessResponse = ApiResponse<{
  menuItem: MenuItem;
}>;

export type CreateMenuItemValues = z.infer<typeof createMenuItemSchema>;
