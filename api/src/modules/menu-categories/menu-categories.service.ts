import type {
  CreateMenuCategoryDto,
  UpdateMenuCategoryDto,
} from "./menu-categories.types";
import { prisma } from "../../db";
import { HttpError } from "../../common/utils/http";
import { httpStatus } from "../../common/types/http-status";
import { menuCategoryStatus } from "../../common/types/menu-status";

export class MenuCategories {
  static async getPublicAll(restaurantId: string) {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
    });
    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No Restaurant Found");

    const categories = await prisma.menuCategory.findMany({
      where: { restaurantId, status: menuCategoryStatus.ACTIVE },
      orderBy: { displayOrder: "asc" },
    });

    return categories;
  }

  static async getPublicById(categoryId: string) {
    const category = await prisma.menuCategory.findUnique({
      where: { id: categoryId, status: menuCategoryStatus.ACTIVE },
    });
    if (!category)
      throw new HttpError(
        404,
        httpStatus.FAIL,
        "No Menu Category with this id",
      );

    return category;
  }

  static async getDashboardAll(restaurantId: string, userId: string) {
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

    return prisma.menuCategory.findMany({
      where: { restaurantId },
      orderBy: { displayOrder: "asc" },
    });
  }

  static async getDashboardById(categoryId: string, userId: string) {
    const category = await prisma.menuCategory.findUnique({
      where: { id: categoryId },
      include: { restaurant: true },
    });
    if (!category)
      throw new HttpError(
        404,
        httpStatus.FAIL,
        "No Menu Category with this id",
      );
    if (category.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have access to perform this action",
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
}
