import type { Request, Response, NextFunction, RequestHandler } from "express";

import { httpStatus } from "../types/http-status";
import {
  isAuthRequest,
  type AuthRequest,
} from "../middlewares/protect.middleware";
import { HttpError } from "./http";

export const catchAsync = (fn: RequestHandler) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

type AuthHandler = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => Promise<void>;

export const catchAuthAsync =
  (handler: AuthHandler): RequestHandler =>
  (req: Request, res: Response, next: NextFunction) => {
    if (!isAuthRequest(req)) {
      return next(
        new HttpError(401, httpStatus.FAIL, "No user provided. Login Required"),
      );
    }

    Promise.resolve()
      .then(() => handler(req, res, next))
      .catch(next);
  };
