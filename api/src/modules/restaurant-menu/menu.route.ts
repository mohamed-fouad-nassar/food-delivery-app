import { Router } from "express";

import {
  createMenuCategoryRules,
  updateMenuCategoryRules,
} from "./menu.validations";
import {
  createMenuItem,
  getMenuItemsByCategoryId,
} from "./menu-items.controller";
import {
  createMenuCategory,
  updateMenuCategory,
  getMenuCategoryById,
  getAllMenuCategories,
} from "./menu-category.controller";
import { userRole } from "../../common/types/user-role";
import { protect } from "../../common/middlewares/protect.middleware";
import { validate } from "../../common/middlewares/validate.middleware";
import { authorize } from "../../common/middlewares/authorize.middleware";

const router = Router({ mergeParams: true });

router.use(protect);

router
  .route("/")
  .get(getAllMenuCategories)
  .post(
    authorize(userRole.RESTAURANT_OWNER),
    validate(createMenuCategoryRules),
    createMenuCategory,
  );
router
  .route("/:categoryId")
  .get(getMenuCategoryById)
  .patch(
    authorize(userRole.RESTAURANT_OWNER),
    validate(updateMenuCategoryRules),
    updateMenuCategory,
  );

router
  .route("/:categoryId/items")
  .get(getMenuItemsByCategoryId)
  .post(authorize(userRole.RESTAURANT_OWNER), validate([]), createMenuItem);

export default router;
