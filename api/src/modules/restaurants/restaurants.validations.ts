import { body, type ValidationChain } from "express-validator";

import { updateRestaurantStatusValues } from "../../common/types/restaurant-status";

const getRestaurantRules = () => ([
    body("name")
    .notEmpty()
    .withMessage("Name is required"),
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be string"),
  body("type")
    .isString()
    .withMessage("Type must be string")
    .notEmpty()
    .withMessage("Type is required"),
  body("street").notEmpty().withMessage("Street is required"),
  body("city").notEmpty().withMessage("City is required"),
  body("state").notEmpty().withMessage("State is required"),
  body("lat")
    .notEmpty()
    .withMessage("Lat is required")
    .isDecimal()
    .withMessage("Lat must be decimal value"),
  body("lng")
    .notEmpty()
    .withMessage("Lng is required")
    .isDecimal()
    .withMessage("Lng must be decimal value"),
  ])

export const createRestaurantRules: ValidationChain[] = getRestaurantRules();

export const updateRestaurantRules: ValidationChain[] = [
  ...getRestaurantRules().map(r => r.optional()),
  body("status")
    .optional()
    .isIn(updateRestaurantStatusValues)
    .withMessage("Invalid status value"),
  body("logoUrl")
    .optional()
    .isString()
    .withMessage("Logo image url must be string"),
  body("coverUrl")
    .optional()
    .isString()
    .withMessage("Cover image url must be string"),
  body("isOpen")
    .optional()
    .isBoolean()
    .withMessage("isOpen must be boolean value true/false"),
  body("operationHours").optional(),
];
