import { Router } from "express";

import {
  updateRestaurant,
  createRestaurant,
  getAllRestaurants,
  getRestaurantById,
} from "./restaurants.controller";
import {
  createRestaurantRules,
  updateRestaurantRules,
} from "./restaurants.validations";
import { userRole } from "../../common/types/user-role";
import { protect } from "../../common/middlewares/protect.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { authorize } from "../../common/middlewares/authorize.middleware";

const router = Router();

router
  .route("/")
  .get(protect, getAllRestaurants)
  .post(
    protect,
    authorize(userRole.RESTAURANT_OWNER),
    validate(createRestaurantRules),
    createRestaurant,
  );

router
  .route("/:id")
  .get(protect, getRestaurantById)
  .patch(
    protect,
    authorize(userRole.RESTAURANT_OWNER),
    validate(updateRestaurantRules),
    updateRestaurant,
  );

export default router;
