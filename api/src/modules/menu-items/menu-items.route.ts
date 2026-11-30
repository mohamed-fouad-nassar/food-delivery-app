import { Router } from "express";

import {
  getMenuItemById,
  getMenuItemsByCategoryId,
} from "./menu-items.controller";
import {
  createMenuItemRules,
  updateMenuItemRules,
} from "./menu-items.validations";
import {
  createDashboardMenuItem,
  updateDashboardMenuItem,
  getDashboardMenuItemById,
  getDashboardMenuItemStatsById,
  getDashboardMenuItemsByCategoryId,
  getDashboardRestaurantAllMenuItems,
} from "./menu-items.dashboard.controller";
import { userRole } from "../../common/types/user-role";
import { protect } from "../../common/middlewares/protect.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { authorize } from "../../common/middlewares/authorize.middleware";

export const publicMenuCategoryItemsRouter = Router();
export const publicMenuItemsRouter = Router();
export const dashboardMenuItemsRouter = Router();

publicMenuCategoryItemsRouter.use(protect);
publicMenuItemsRouter.use(protect);
dashboardMenuItemsRouter.use(protect, authorize(userRole.RESTAURANT_OWNER));

publicMenuCategoryItemsRouter.get(
  "/:categoryId/items",
  getMenuItemsByCategoryId,
);
publicMenuItemsRouter.get("/:itemId", getMenuItemById);

dashboardMenuItemsRouter
  .route("/menu-categories/:categoryId/items")
  .get(getDashboardMenuItemsByCategoryId)
  .post(validate(createMenuItemRules), createDashboardMenuItem);
dashboardMenuItemsRouter
  .route("/menu-items/:itemId")
  .get(getDashboardMenuItemById)
  .patch(validate(updateMenuItemRules), updateDashboardMenuItem);

dashboardMenuItemsRouter.get(
  "/menu-items/:itemId/stats",
  getDashboardMenuItemStatsById,
);
dashboardMenuItemsRouter.get("/menu-items", getDashboardRestaurantAllMenuItems);
