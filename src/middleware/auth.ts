import { NextFunction, Request, Response } from "express";
import { jwtCompire } from "../config/jwtConfig";

export function checkJWT(req: Request, res: Response, next: NextFunction) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      res.status(404).json({
        success: false,
        message: "Token not found",
      });
    }
    const decoded = jwtCompire(token!)
    // console.log(decoded);
    req.user = decoded;
    next();
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error" + error,
    });
  }
}
