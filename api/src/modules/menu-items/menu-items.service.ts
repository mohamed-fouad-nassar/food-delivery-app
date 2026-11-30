import { prisma } from "../../db";
import { HttpError } from "../../common/utils/http";
import type { JwtPayload } from "../../common/utils/token";
import { httpStatus } from "../../common/types/http-status";
import { menuCategoryStatus } from "../../common/types/menu-status";
import { OrderStatus, PaymentStatus } from "../../generated/prisma/enums";
import type { CreateMenuItemDto, UpdateMenuItemDto } from "./menu-items.types";

export class MenuItemsService {
  static async getPublicAllByCategoryId(menuCategoryId: string) {
    const category = await prisma.menuCategory.findUnique({
      where: { id: menuCategoryId },
    });
    if (!category || category.status !== menuCategoryStatus.ACTIVE)
      throw new HttpError(404, httpStatus.FAIL, "No Category Found");

    return prisma.menuItem.findMany({
      where: {
        menuCategoryId,
        isActive: true,
      },
    });
  }

  static async getPublicById(id: string) {
    const item = await prisma.menuItem.findFirst({
      where: {
        id,
        isActive: true,
        menuCategory: { status: menuCategoryStatus.ACTIVE },
      },
      include: {
        menuCategory: true,
      },
    });
    if (!item) throw new HttpError(404, httpStatus.FAIL, "No Menu Items Found");

    return item;
  }

  static async getDashboardAllByCategoryId(
    menuCategoryId: string,
    userId: string,
  ) {
    const category = await prisma.menuCategory.findUnique({
      where: { id: menuCategoryId },
      include: { restaurant: true },
    });
    if (!category)
      throw new HttpError(404, httpStatus.FAIL, "No Category Found");
    if (category.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to perform this action",
      );

    return prisma.menuItem.findMany({ where: { menuCategoryId } });
  }

  static async getDashboardRestaurantAll(userId: string) {
    const restaurant = await prisma.restaurant.findUnique({
      where: { userId },
    });
    if (!restaurant)
      throw new HttpError(404, httpStatus.FAIL, "No Restaurant Found");

    return prisma.menuItem.findMany({
      where: { menuCategory: { restaurantId: restaurant.id } },
    });
  }

  static async getDashboardById(id: string, userId: string) {
    const item = await prisma.menuItem.findUnique({
      where: { id },
      include: { menuCategory: { include: { restaurant: true } } },
    });
    if (!item) throw new HttpError(404, httpStatus.FAIL, "No Menu Items Found");
    if (item.menuCategory.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to perform this action",
      );
    return item;
  }

  static async getDashboardItemStatsById(id: string, userId: string) {
    const item = await prisma.menuItem.findUnique({
      where: { id },
      include: { menuCategory: { include: { restaurant: true } } },
    });
    if (!item) throw new HttpError(404, httpStatus.FAIL, "No Menu Item Found");
    if (item.menuCategory.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to perform this action",
      );

    const completedSaleStatuses = {
      status: OrderStatus.DELIVERED,
      paymentStatus: {
        notIn: [PaymentStatus.REFUNDED, PaymentStatus.REJECTED],
      },
    };

    const [ordersCount, itemTotals] = await Promise.all([
      prisma.order.count({
        where: {
          ...completedSaleStatuses,
          orderItems: { some: { menuItemId: item.id } },
        },
      }),
      prisma.orderItem.aggregate({
        _sum: { qty: true, totalPrice: true },
        where: {
          menuItemId: item.id,
          order: completedSaleStatuses,
        },
      }),
    ]);

    return {
      ordersCount,
      soldUnitsCount: itemTotals._sum.qty ?? 0,
      totalRevenue: itemTotals._sum.totalPrice?.toFixed(2) ?? "0.00",
    };
  }

  static async create(
    menuCategoryId: string,
    user: JwtPayload,
    data: CreateMenuItemDto,
  ) {
    const { name, description, imgUrl, isActive, unitPrice, prepTimeMinutes } =
      data;

    const category = await prisma.menuCategory.findUnique({
      where: { id: menuCategoryId },
      include: { restaurant: true },
    });
    if (!category)
      throw new HttpError(404, httpStatus.FAIL, "No Category Found");
    if (category.status !== "ACTIVE" && category.restaurant.userId !== user.id)
      throw new HttpError(404, httpStatus.FAIL, "No Category Found");

    if (category.restaurant.userId !== user.id)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to perform this action",
      );

    // @TODO: add this block to other functions to check uniqueness for unique constraints fields
    const item = await prisma.menuItem.findFirst({
      where: { name, menuCategoryId },
    });
    if (item)
      throw new HttpError(
        400,
        httpStatus.FAIL,
        "Item already exist in this category",
      );

    const newItem = await prisma.menuItem.create({
      data: {
        name,
        description,
        imgUrl: imgUrl ?? null,
        isActive,
        unitPrice,
        prepTimeMinutes,
        menuCategoryId,
      },
    });

    return newItem;
  }

  static async update(userId: string, id: string, data: UpdateMenuItemDto) {
    const item = await prisma.menuItem.findUnique({
      where: { id },
      include: {
        menuCategory: {
          include: { restaurant: true },
        },
      },
    });
    if (!item)
      throw new HttpError(404, httpStatus.FAIL, "No Item Found with this id");

    if (data.menuCategoryId && data?.menuCategoryId !== item.menuCategoryId) {
      const categoryExists = await prisma.menuCategory.findFirst({
        where: {
          AND: {
            id: data.menuCategoryId,
            restaurantId: item.menuCategory.restaurantId,
          },
        },
      });
      if (!categoryExists)
        throw new HttpError(
          404,
          httpStatus.FAIL,
          "No category found with this id",
        );

      if (data?.name) {
        const itemExists = await prisma.menuItem.findUnique({
          where: {
            name_menuCategoryId: {
              name: data.name,
              menuCategoryId: data.menuCategoryId,
            },
          },
        });
        if (itemExists)
          throw new HttpError(
            404,
            httpStatus.FAIL,
            "Item already exists in this category",
          );
      }
    }

    if (item.menuCategory.restaurant.userId !== userId)
      throw new HttpError(
        403,
        httpStatus.FAIL,
        "You don't have permission to perform this action",
      );

    const newItem = await prisma.menuItem.update({
      where: { id },
      data: { ...data },
    });

    return newItem;
  }
}
