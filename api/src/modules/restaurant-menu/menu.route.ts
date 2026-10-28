// import { Router } from "express";

// import {
//   createMenuItemRules,
//   updateMenuItemRules,
//   updateMenuCategoryRules,
//   createMenuCategoryRules,
// } from "./menu.validations";
// import {
//   createMenuItem,
//   updateMenuItem,
//   getMenuItemsByCategoryId,
// } from "./menu-items.controller";
// import {
//   createMenuCategory,
//   updateMenuCategory,
//   getMenuCategoryById,
//   getAllMenuCategories,
// } from "./menu-category.controller";
// import { userRole } from "../../common/types/user-role";
// import { protect } from "../../common/middlewares/protect.middleware";
// import { validate } from "../../common/middlewares/validate.middleware";
// import { authorize } from "../../common/middlewares/authorize.middleware";

// const router = Router({ mergeParams: true });

// router.use(protect);

// // ------------------------ Menu Categories ------------------------

// router
//   .route("/")
//   .get(getAllMenuCategories)
//   .post(
//     authorize(userRole.RESTAURANT_OWNER),
//     validate(createMenuCategoryRules),
//     createMenuCategory,
//   );

// router
//   .route("/:categoryId")
//   .get(getMenuCategoryById)
//   .patch(
//     authorize(userRole.RESTAURANT_OWNER),
//     validate(updateMenuCategoryRules),
//     updateMenuCategory,
//   );

// // ------------------------ Menu Items ------------------------

// router
//   .route("/:categoryId/items")
//   .get(getMenuItemsByCategoryId)
//   .post(
//     authorize(userRole.RESTAURANT_OWNER),
//     validate(createMenuItemRules),
//     createMenuItem,
//   );

// router
//   .route("/:categoryId/items/:itemId")
//   .patch(
//     authorize(userRole.RESTAURANT_OWNER),
//     validate(updateMenuItemRules),
//     updateMenuItem,
//   );

// export default router;

import { Router } from "express";

import {
  createMenuItemRules,
  updateMenuItemRules,
  updateMenuCategoryRules,
  createMenuCategoryRules,
} from "./menu.validations";
import {
  createMenuItem,
  updateMenuItem,
  getMenuItemById,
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
export const menuItemsRouter = Router({ mergeParams: true });
export const menuCategoryRouter = Router({ mergeParams: true });

router.use(protect);
menuItemsRouter.use(protect);
menuCategoryRouter.use(protect);

router
  .route("/")
  .get(getAllMenuCategories)
  .post(
    authorize(userRole.RESTAURANT_OWNER),
    validate(createMenuCategoryRules),
    createMenuCategory,
  );

menuCategoryRouter
  .route("/:categoryId")
  .get(getMenuCategoryById)
  .patch(
    authorize(userRole.RESTAURANT_OWNER),
    validate(updateMenuCategoryRules),
    updateMenuCategory,
  );

menuCategoryRouter
  .route("/:categoryId/items")
  .get(getMenuItemsByCategoryId)
  .post(
    authorize(userRole.RESTAURANT_OWNER),
    validate(createMenuItemRules),
    createMenuItem,
  );

menuItemsRouter
  .route("/:itemId")
  .get(getMenuItemById)
  .patch(
    authorize(userRole.RESTAURANT_OWNER),
    validate(updateMenuItemRules),
    updateMenuItem,
  );

export default router;
