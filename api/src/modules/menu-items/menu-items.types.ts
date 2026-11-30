import type { MenuItemStatus } from "../../common/types/menu-status";

export type CreateMenuItemDto = {
  name: string;
  description: string;
  unitPrice: number;
  imgUrl?: string;
  isActive: boolean;
  prepTimeMinutes: number;
};

export type UpdateMenuItemDto = Partial<CreateMenuItemDto> & {
  menuCategoryId?: string;
  status?: MenuItemStatus;
};
