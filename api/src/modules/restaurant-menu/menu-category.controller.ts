import type { NextFunction, Response } from "express";

import type {
  CreateMenuCategoryDto,
  UpdateMenuCategoryDto,
} from "./menu.types";
import { MenuCategories } from "./menu-category.service";
import { httpStatus } from "../../common/types/http-status";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getAllMenuCategories = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const menuCategories = await MenuCategories.getAll(
      req.params.restaurantId as string,
      req.user,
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
    const menuCategory = await MenuCategories.getById(
      req.params.restaurantId as string,
      req.user,
      req.params.categoryId as string,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Fetched Successfully",
      data: { menuCategory },
    });
  },
);

export const createMenuCategory = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data: CreateMenuCategoryDto = req.body;
    const menuCategory = await MenuCategories.create(
      req.params.restaurantId as string,
      req.user.id,
      data,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Created Successfully",
      data: { menuCategory },
    });
  },
);
export const updateMenuCategory = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data: UpdateMenuCategoryDto = req.body;
    const menuCategory = await MenuCategories.update(
      req.user.id,
      req.params.categoryId as string,
      data,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Menu Category Updated Successfully",
      data: { menuCategory },
    });
  },
);
