import { body, type ValidationChain } from "express-validator";

const getMenuItemsRules = () => [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("imgUrl")
    .optional()
    .isString()
    .withMessage("Image url must be a string"),
  body("isActive")
    .notEmpty()
    .withMessage("Status is required")
    .isBoolean()
    .withMessage("isActive must be boolean value true/false"),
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
  (rule) => rule.optional(),
);
