export enum restaurantStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  SUSPENDED = "SUSPENDED",
};

export type RestaurantStatus = `${restaurantStatus}`;

export const updateRestaurantStatusValues = Object.values(restaurantStatus).filter(i => i !== restaurantStatus.PENDING);
