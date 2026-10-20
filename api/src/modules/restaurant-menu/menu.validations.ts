import { body, type ValidationChain } from "express-validator";
import { updateMenuCategoryStatusValues } from "../../common/types/menu-status";

// param("restaurantId")
//   .notEmpty()
//   .withMessage("Missing Restaurant Id")
//   .isString()
//   .withMessage("Restaurant Id must be string")
//   .isUUID()
//   .withMessage("Restaurant id must be uuid format"),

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
