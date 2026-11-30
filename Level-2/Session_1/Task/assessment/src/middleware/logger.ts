import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: console.log method, url, and ISO timestamp
  // TODO: call next()

  const timestamp = new Date().toISOString();
  console.log(`method : ${req.method}\nURL : ${req.originalUrl} ${timestamp}`)
  next()
};
