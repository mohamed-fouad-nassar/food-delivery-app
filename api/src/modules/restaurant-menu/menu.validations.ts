import { body, type ValidationChain } from "express-validator";
import { updateMenuCategoryStatusValues } from "../../common/types/menu-status";

// param("restaurantId")
//   .notEmpty()
//   .withMessage("Missing Restaurant Id")
//   .isString()
//   .withMessage("Restaurant Id must be string")
//   .isUUID()
//   .withMessage("Restaurant id must be uuid format"),

// ------------------------ Menu Categories ------------------------

const getMenuCategoryRules = () => [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("displayOrder")
    .isInt()
    .withMessage("Order must be integer")
    .notEmpty()
    .withMessage("Order is required"),
];

export const createMenuCategoryRules: ValidationChain[] =
  getMenuCategoryRules();

export const updateMenuCategoryRules: ValidationChain[] = [
  ...getMenuCategoryRules().map((r) => r.optional()),
  body("status")
    .isIn(updateMenuCategoryStatusValues)
    .withMessage("Invalid Status value"),
];

// ------------------------ Menu Items ------------------------

const getMenuItemsRules = () => [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("imgUrl")
    .isString()
    .withMessage("Image url must be a string")
    .optional(),
  body("isActive")
    .notEmpty()
    .withMessage("Status is required")
    .isBoolean()
    .withMessage("isActive must be boolean value true/false"),
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("prepTimeMinutes")
    .notEmpty()
    .withMessage("Preparation time in minutes is required")
    .isInt()
    .withMessage("Preparation time in minutes must be integer"),
  body("unitPrice")
    .notEmpty()
    .withMessage("Price is required")
    .isDecimal()
    .withMessage("Price must be decimal"),
];

export const createMenuItemRules: ValidationChain[] = getMenuItemsRules();

export const updateMenuItemRules: ValidationChain[] = getMenuItemsRules().map(
  (r) => r.optional(),
);
