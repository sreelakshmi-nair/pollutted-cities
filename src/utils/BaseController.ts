import { Request } from 'express';
import { IRequestData, IResponseMessage } from '../configs/interfaces';
import { StatusCode } from '../configs/constants/statusCode';

export default abstract class BaseController {
    getRequestData = (req: Request): IRequestData => ({
        body: req.body,
        queryParams: req.query,
        params: req.params
    });

    requestSuccessMessage = (data, status, statusCode): IResponseMessage => ({
        data,
        status,
        statusCode
    });

    requestFailureMessage = (status, statusCode, data): IResponseMessage => ({
        data: data || [],
        status,
        statusCode
    });

    badRequestMessage = (): IResponseMessage => ({
        data: 'Bad request',
        status: false,
        statusCode: StatusCode.BAD_GATEWAY
    });

    unauthorizedMessage = (): IResponseMessage => ({
        data: 'Unauthorized request',
        status: false,
        statusCode: StatusCode.UNAUTHORIZED
    });

    badGatewayMessage = (): IResponseMessage => ({
        data: 'Bad Gateway',
        status: false,
        statusCode: StatusCode.BAD_GATEWAY
    });

    forbiddenMessage = (): IResponseMessage => ({
        data: 'Forbidden',
        status: false,
        statusCode: StatusCode.FORBIDDEN
    });
}
