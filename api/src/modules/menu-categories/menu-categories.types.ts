import type { MenuCategoryStatus } from "../../common/types/menu-status";

export type CreateMenuCategoryDto = {
  name: string;
  displayOrder: number;
};

export type UpdateMenuCategoryDto = Partial<CreateMenuCategoryDto> & {
  status?: MenuCategoryStatus;
};
