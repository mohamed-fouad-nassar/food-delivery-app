import type {
  CreateRestaurantDto,
  UpdateRestaurantDto,
} from "./restaurants.types";
import { prisma } from "../../db";
import { HttpError } from "../../common/utils/http";
import type { JwtPayload } from "../../common/utils/token";
import { httpStatus } from "../../common/types/http-status";
import type { UserRole } from "../../common/types/user-role";
import type { RestaurantWhereInput } from "../../generated/prisma/models";

export class RestaurantService {
  static async getAll(role: UserRole) {
    const data = await prisma.restaurant.findMany({
      where: this.getQueryOptions(role),
    });

    return data;
  }

  static async getById(id: string, role: UserRole) {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id, ...this.getQueryOptions(role) },
    });

    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No active restaurant found");

    return restaurant;
  }

  static async createRestaurant(user: JwtPayload, data: CreateRestaurantDto) {
    const { name, description, street, city, state, lat, lng, type } = data;

    const userFromDB = await prisma.user.findUnique({
      where: { id: user.id },
      include: { restaurant: true },
    });
    if (!userFromDB)
      throw new HttpError(404, httpStatus.FAIL, "No user Founded with this id");
    if (userFromDB.restaurant)
      throw new HttpError(
        400,
        httpStatus.FAIL,
        "User already have a restaurant",
      );

    const newRestaurant = await prisma.restaurant.create({
      data: {
        name,
        description: description ?? null,
        street,
        city,
        state,
        lat,
        lng,
        type,
        userId: user?.id,
      },
    });

    return newRestaurant;
  }

  static async updateRestaurant(
    id: string,
    user: JwtPayload,
    data: UpdateRestaurantDto,
  ) {
    const restaurant = await prisma.restaurant.findUnique({ where: { id } });
    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No restaurant with found");
    if (restaurant.userId !== user.id)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to access this restaurant",
      );

    const newRestaurant = await prisma.restaurant.update({
      where: { id },
      data: { ...data },
    });

    return newRestaurant;
  }

  // Helper functions
  // @TODO: add also owner of this restaurant to view his pending and blocked restaurant
  static getQueryOptions(role: UserRole): Pick<RestaurantWhereInput, "status"> {
    return role !== "ADMIN"
      ? {}
      : {
          status: "APPROVED",
        };
  }
}
