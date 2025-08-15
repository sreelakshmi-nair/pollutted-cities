import Service from '../services/service';
import { Request, Response } from 'express';
import BaseController from '../utils/BaseController';
import { asyncWrapper } from '../utils/promiseResolver';
import { StatusCode } from '../configs/constants/statusCode';

export default class Controller extends BaseController {
    svc: Service;
    constructor(svc: Service) {
        super();
        this.svc = svc;
    }

    apiHealthController = asyncWrapper(async (_req: Request, res: Response) => {
        const data = await this.svc.apiHealthService();
        if (!data) {
            res.send(
                this.requestFailureMessage(
                    false,
                    StatusCode.BAD_REQUEST,
                    'data not found'
                )
            ).status(StatusCode.BAD_REQUEST);
        }
        res.send(
            this.requestSuccessMessage(data, true, StatusCode.SUCCESS)
        ).status(StatusCode.SUCCESS);
    });
}
