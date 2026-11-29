import type { NextFunction, Response } from "express";

import { MenuItemsService } from "./menu-items.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { CreateMenuItemDto, UpdateMenuItemDto } from "./menu-items.types";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getDashboardRestaurantAllMenuItems = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItems = await MenuItemsService.getDashboardRestaurantAll(
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Items Fetched Successfully",
      data: { menuItems },
    });
  },
);

export const getDashboardMenuItemsByCategoryId = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItems = await MenuItemsService.getDashboardAllByCategoryId(
      req.params.categoryId as string,
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Items Fetched Successfully",
      data: { menuItems },
    });
  },
);

export const getDashboardMenuItemById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItem = await MenuItemsService.getDashboardById(
      req.params.itemId as string,
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Fetched Successfully",
      data: { menuItem },
    });
  },
);

export const getDashboardMenuItemStatsById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const stats = await MenuItemsService.getDashboardItemStatsById(
      req.params.itemId as string,
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Stats Fetched Successfully",
      data: { stats },
    });
  },
);

export const createDashboardMenuItem = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItem = await MenuItemsService.create(
      req.params.categoryId as string,
      req.user,
      req.body as CreateMenuItemDto,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Created Successfully",
      data: { menuItem },
    });
  },
);

export const updateDashboardMenuItem = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItem = await MenuItemsService.update(
      req.user.id,
      req.params.itemId as string,
      req.body as UpdateMenuItemDto,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Updated Successfully",
      data: { menuItem },
    });
  },
);
