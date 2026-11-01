import type { NextFunction, Response } from "express";

import { MenuCategories } from "./menu-categories.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getAllMenuCategories = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategories = await MenuCategories.getPublicAll(
      req.params.restaurantId as string,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "All Menu Categories Fetched Successfully",
      data: { menuCategories },
    });
  },
);

export const getMenuCategoryById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategory = await MenuCategories.getPublicById(
      req.params.categoryId as string,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Fetched Successfully",
      data: { menuCategory },
    });
  },
);
