import { Router } from "express";

import {
  getAllMenuCategories,
  getMenuCategoryById,
} from "./menu-categories.controller";
import {
  createDashboardMenuCategory,
  getDashboardMenuCategories,
  getDashboardMenuCategoryById,
  updateDashboardMenuCategory,
} from "./menu-categories.dashboard.controller";
import {
  createMenuCategoryRules,
  updateMenuCategoryRules,
} from "./menu-categories.validations";
import { userRole } from "../../common/types/user-role";
import { protect } from "../../common/middlewares/protect.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { authorize } from "../../common/middlewares/authorize.middleware";

const publicRestaurantMenuCategoriesRouter = Router({ mergeParams: true });
export const publicMenuCategoriesRouter = Router();
export const dashboardMenuCategoriesRouter = Router();

publicRestaurantMenuCategoriesRouter.use(protect);
publicMenuCategoriesRouter.use(protect);
dashboardMenuCategoriesRouter.use(
  protect,
  authorize(userRole.RESTAURANT_OWNER),
);

publicRestaurantMenuCategoriesRouter.get("/", getAllMenuCategories);
publicMenuCategoriesRouter.get("/:categoryId", getMenuCategoryById);

dashboardMenuCategoriesRouter
  .route("/restaurants/:restaurantId/menu-categories")
  .get(getDashboardMenuCategories)
  .post(
    validate(createMenuCategoryRules),
    createDashboardMenuCategory,
  );
dashboardMenuCategoriesRouter
  .route("/menu-categories/:categoryId")
  .get(getDashboardMenuCategoryById)
  .patch(
    validate(updateMenuCategoryRules),
    updateDashboardMenuCategory,
  );

export default publicRestaurantMenuCategoriesRouter;
