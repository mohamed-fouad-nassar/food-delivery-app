import type { NextFunction, Response } from "express";

import { RestaurantService } from "./restaurants.service";
import type { JwtPayload } from "../../common/utils/token";
import { httpStatus } from "../../common/types/http-status";
import type { CreateRestaurantDto } from "./restaurants.types";
import { catchAuthAsync } from "../../common/utils/catch-async";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getAllRestaurants = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data = await RestaurantService.getAll(req.user.role);

    res.json({
      status: httpStatus.SUCCESS,
      message: "Restaurants Fetched Successfully",
      data: {
        restaurants: data,
      },
    });
  },
);

export const getRestaurantById = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const restaurant = await RestaurantService.getById(
      req.params.id as string,
      req.user.role,
    );

    res.json({
      status: httpStatus.SUCCESS,
      message: "Restaurant Fetched Successfully",
      data: {
        restaurant,
      },
    });
  },
);

export const createRestaurant = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data: CreateRestaurantDto = req.body;
    const user: JwtPayload = req.user;
    const restaurant = await RestaurantService.createRestaurant(user, data);

    res.json({
      status: httpStatus.SUCCESS,
      message: "Restaurant Created Successfully",
      data: { restaurant },
    });
  },
);

export const updateRestaurant = catchAuthAsync(
  async (req: AuthRequest, res: Response, _: NextFunction) => {
    const data = req.body;
    const user = req.user;
    const id = req.params.id as string;
    const restaurant = await RestaurantService.updateRestaurant(id, user, data);

    res.json({
      status: httpStatus.SUCCESS,
      message: "Restaurant Updated Successfully",
      data: { restaurant },
    });
  },
);
