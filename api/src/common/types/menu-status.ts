export enum menuCategoryStatus {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
}

export type MenuCategoryStatus = `${menuCategoryStatus}`;

export const updateMenuCategoryStatusValues = Object.values(
  menuCategoryStatus,
).filter((i) => i !== menuCategoryStatus.PENDING);

export enum menuItemStatus {
  PENDING = "PENDING",
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
}

export type MenuItemStatus = `${menuItemStatus}`;

export const updateMenuItemStatusValues = Object.values(menuItemStatus).filter(
  (i) => i !== menuItemStatus.PENDING,
);
