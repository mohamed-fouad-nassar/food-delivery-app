import type { NextFunction, Request, Response } from "express";

import { HttpError } from "../utils/http";
import { httpStatus } from "../types/http-status";
import { verifyToken, type JwtPayload } from "../utils/token";

export interface AuthRequest extends Request {
  user: JwtPayload;
}

export function isAuthRequest(req: Request): req is AuthRequest {
  return "user" in req && typeof req.user === "object" && req.user !== null;
}

export function protect(req: Request, _: Response, next: NextFunction) {
  let token: string | undefined;

  if (
    req.headers["authorization"] &&
    req.headers["authorization"].startsWith("Bearer")
  )
    token = req.headers["authorization"].split(" ")[1];

  if (!token)
    return next(
      new HttpError(401, httpStatus.FAIL, "No token provided. Login Required!"),
    );

  try {
    const decoded = verifyToken(token);
    (req as AuthRequest).user = decoded;
    return next();
  } catch (err) {
    return next(err);
  }
}
