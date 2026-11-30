import type { NextFunction, Response } from "express";

import { MenuCategories } from "./menu-categories.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type {
  CreateMenuCategoryDto,
  UpdateMenuCategoryDto,
} from "./menu-categories.types";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getDashboardMenuCategories = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategories = await MenuCategories.getDashboardAll(
      req.params.restaurantId as string,
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "All Menu Categories Fetched Successfully",
      data: { menuCategories },
    });
  },
);

export const getDashboardMenuCategoryById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategory = await MenuCategories.getDashboardById(
      req.params.categoryId as string,
      req.user.id,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Fetched Successfully",
      data: { menuCategory },
    });
  },
);

export const createDashboardMenuCategory = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategory = await MenuCategories.create(
      req.params.restaurantId as string,
      req.user.id,
      req.body as CreateMenuCategoryDto,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Created Successfully",
      data: { menuCategory },
    });
  },
);

export const updateDashboardMenuCategory = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategory = await MenuCategories.update(
      req.user.id,
      req.params.categoryId as string,
      req.body as UpdateMenuCategoryDto,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Updated Successfully",
      data: { menuCategory },
    });
  },
);
