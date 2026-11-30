import type { RestaurantStatus } from "../../common/types/restaurant-status";

export type CreateRestaurantDto = {
  name: string;
  type: string;
  description?: string;
  street: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
};

export type UpdateRestaurantDto = Partial<CreateRestaurantDto> & {
  status?: RestaurantStatus; // @TODO: fix this removing the pending status
  isOpen?: boolean;
  logoUrl?: string;
  coverUrl?: string;
};
