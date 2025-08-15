import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.log('Global Error Handler:', err);
  return res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
};