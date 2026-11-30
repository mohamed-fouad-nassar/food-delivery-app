import { body, type ValidationChain } from "express-validator";

import { updateMenuCategoryStatusValues } from "../../common/types/menu-status";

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
  ...getMenuCategoryRules().map((rule) => rule.optional()),
  body("status")
    .optional()
    .isIn(updateMenuCategoryStatusValues)
    .withMessage("Invalid Status value"),
];
