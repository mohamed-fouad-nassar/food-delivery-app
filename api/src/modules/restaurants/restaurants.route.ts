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
import menuRouter from "../menu-categories/menu-categories.route";
import { userRole } from "../../common/types/user-role";
import { protect } from "../../common/middlewares/protect.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { authorize } from "../../common/middlewares/authorize.middleware";

const router = Router();

router.use(protect);

// Restaurant
router
  .route("/")
  .get(getAllRestaurants)
  .post(
    authorize(userRole.RESTAURANT_OWNER),
    validate(createRestaurantRules),
    createRestaurant,
  );
router
  .route("/:id")
  .get(getRestaurantById)
  .patch(
    authorize(userRole.RESTAURANT_OWNER),
    validate(updateRestaurantRules),
    updateRestaurant,
  );

// Menu
router.use("/:restaurantId/menu-categories", menuRouter);

export default router;
