import type {
  MenuItemStatus,
  MenuCategoryStatus,
} from "../../common/types/menu-status";

// ------------------------ Menu Categories ------------------------

export type CreateMenuCategoryDto = {
  name: string;
  displayOrder: number;
};

export type UpdateMenuCategoryDto = Partial<CreateMenuCategoryDto> & {
  status?: MenuCategoryStatus; // @TODO: fix this removing the pending status
};

// ------------------------ Menu Items ------------------------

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
  status?: MenuItemStatus; // @TODO: fix this removing the pending status
};
