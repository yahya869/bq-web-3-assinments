import { Response, NextFunction } from "express";
import { RequestBody } from "../types/authRolesType";

export function checkAuthorizeRole(roles: string[]) {
  return (req: RequestBody, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      return res.status(400).json({
        status: "failed",
        message: `${req.user.role} access denied.`,
      });
    }

    next();
  };
}