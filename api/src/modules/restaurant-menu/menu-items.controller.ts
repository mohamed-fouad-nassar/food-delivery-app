import type { NextFunction, Response } from "express";

import { MenuItemsService } from "./menu-items.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { CreateMenuItemDto, UpdateMenuItemDto } from "./menu.types";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getMenuItemsByCategoryId = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItems = await MenuItemsService.getAllByCategoryId(
      req.params.categoryId as string,
      req.user,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Items Fetched Successfully",
      data: { menuItems },
    });
  },
);

export const getMenuItemById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItem = await MenuItemsService.getById(
      req.params.itemId as string,
      req.user,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Fetched Successfully",
      data: { menuItem },
    });
  },
);

export const createMenuItem = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data: CreateMenuItemDto = req.body;
    const menuItem = await MenuItemsService.create(
      req.params.categoryId as string,
      req.user,
      data,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Created Successfully",
      data: { menuItem },
    });
  },
);

export const updateMenuItem = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data: UpdateMenuItemDto = req.body;
    const menuItem = await MenuItemsService.update(
      req.user.id,
      req.params.itemId as string,
      data,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Updated Successfully",
      data: { menuItem },
    });
  },
);
