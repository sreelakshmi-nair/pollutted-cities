import { NextFunction, Request, Response } from 'express';

export const asyncWrapper =
    (
        fn: any // eslint-disable-line
    ) =>
    (req: Request, res: Response, next: NextFunction): Promise<unknown> =>
        Promise.resolve(fn(req, res, next)).catch((err) => {
            next(err);
        });
