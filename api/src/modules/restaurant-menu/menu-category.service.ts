import type {
  CreateMenuCategoryDto,
  UpdateMenuCategoryDto,
} from "./menu.types";
import { prisma } from "../../db";
import { HttpError } from "../../common/utils/http";
import { userRole } from "../../common/types/user-role";
import type { JwtPayload } from "../../common/utils/token";
import { httpStatus } from "../../common/types/http-status";
import type { Restaurant } from "../../generated/prisma/client";
import { menuCategoryStatus } from "../../common/types/menu-status";
import type { MenuCategoryWhereInput } from "../../generated/prisma/models";

export class MenuCategories {
  static async getAll(restaurantId: string, user: JwtPayload) {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No Restaurant Found");

    const categories = await prisma.menuCategory.findMany({
      where: { restaurantId, ...this.getQueryOptions(user, restaurant) },
      orderBy: { displayOrder: "asc" },
    });
    if (!categories)
      throw new HttpError(
        404,
        httpStatus.FAIL,
        "No Menu Categories for this restaurant",
      );

    return categories;
  }

  static async getById(user: JwtPayload, categoryId: string) {
    const category = await prisma.menuCategory.findUnique({
      where: {
        id: categoryId,
        ...this.getQueryOptions(user),
      },
    });
    if (!category)
      throw new HttpError(
        404,
        httpStatus.FAIL,
        "No Menu Category with this id",
      );

    return category;
  }

  static async create(
    restaurantId: string,
    userId: string,
    data: CreateMenuCategoryDto,
  ) {
    const { name, displayOrder } = data;

    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No Restaurant Found");
    if (restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have access to perform this action",
      );

    const isCategoryExists = await prisma.menuCategory.findUnique({
      where: {
        name_restaurantId: {
          name,
          restaurantId,
        },
      },
    });
    if (isCategoryExists)
      throw new HttpError(400, httpStatus.FAIL, "Category already exists");

    const newCategory = await prisma.menuCategory.create({
      data: {
        name,
        displayOrder,
        restaurantId,
      },
    });

    return newCategory;
  }

  static async update(
    userId: string,
    categoryId: string,
    data: UpdateMenuCategoryDto,
  ) {
    const category = await prisma.menuCategory.findUnique({
      where: { id: categoryId },
      include: { restaurant: true },
    });
    if (!category)
      throw new HttpError(404, httpStatus.FAIL, "No Category Found");
    if (category.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have access to perform this action",
      );

    const newCategory = await prisma.menuCategory.update({
      where: { id: categoryId },
      data: { ...data },
    });

    return newCategory;
  }

  // Helper functions
  // @TODO: add also owner of this restaurant to view his pending and blocked restaurant
  static getQueryOptions(
    user: JwtPayload,
    restaurant?: Restaurant,
  ): Pick<MenuCategoryWhereInput, "status"> {
    return user.role === userRole.ADMIN ||
      (restaurant && user.id === restaurant.userId)
      ? {}
      : {
          status: menuCategoryStatus.ACTIVE,
        };
  }
}
