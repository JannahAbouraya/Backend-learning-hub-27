import { Request, Response, NextFunction } from "express";

export const logger = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // TODO: console.log method, url, and ISO timestamp
  // TODO: call next()
  console.log(
    `Method: ${req.method}, URl: ${req.url}, Time: ${new Date().toISOString()}`,
  );

  next();
};
