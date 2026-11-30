import type { NextFunction, Response } from "express";

import { MenuItemsService } from "./menu-items.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getMenuItemsByCategoryId = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuItems = await MenuItemsService.getPublicAllByCategoryId(
      req.params.categoryId as string,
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
    const menuItem = await MenuItemsService.getPublicById(
      req.params.itemId as string,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Item Fetched Successfully",
      data: { menuItem },
    });
  },
);
