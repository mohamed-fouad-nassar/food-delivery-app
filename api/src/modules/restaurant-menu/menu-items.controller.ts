import type { NextFunction, Response } from "express";

import { catchAuthAsync } from "../../common/utils/catch-async";
import type { AuthRequest } from "../../common/middlewares/protect.middleware";

export const getMenuItemsByCategoryId = catchAuthAsync(
  async (req: AuthRequest, res: Response, next: NextFunction) => {},
);

export const createMenuItem = catchAuthAsync(
  async (req: AuthRequest, res: Response, next: NextFunction) => {},
);
