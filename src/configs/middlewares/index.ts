import jwt from 'jsonwebtoken';
import { NextFunction, Request, Response } from 'express';
import joi from 'joi';
import morgan, { StreamOptions } from 'morgan';
import rateLimit from 'express-rate-limit';
import BaseController from '../../utils/BaseController';
import { StatusCode } from '../constants/statusCode';
import { ENV } from '../env/envConfig';
import Logger from '../../utils/logger';
import { IncomingMessage, ServerResponse } from 'http';
import { ParamsDictionary } from 'express-serve-static-core';
import { ParsedQs } from 'qs';
import { KeyReader } from '../keys';
const keyReader = new KeyReader();

abstract class Middlewares extends BaseController {
    private objectPicker = (
        object: object,
        keys: any[] // eslint-disable-line
    ) =>
        keys.reduce((obj, key) => {
            if (obj && Object.getOwnPropertyDescriptor(object, key)) {
                obj[key] = obj[key]; // eslint-disable-line
            }
            return obj;
        }, {});

    private stream: StreamOptions = {
        write: (message: unknown) => Logger.http(message)
    };

    private skip = (): boolean => {
        const env = ENV.NODE_ENV || 'development';
        return env !== 'development';
    };

    validateSchema = (
        req: Request,
        res: Response,
        next: NextFunction,
        schema
    ): unknown => {
        const validSchema = this.objectPicker(schema, [
            'params',
            'query',
            'body'
        ]);
        const obj = this.objectPicker(req, Object.keys[validSchema]);
        const { value, error } = joi
            .compile(validSchema)
            .prefs({ errors: { label: 'key' }, abortEarly: false })
            .validate(obj);

        if (error) {
            const errorMessage = error.details
                .map((details) => {
                    details.message;
                })
                .join(', ');
            return next(
                res.send(
                    this.requestFailureMessage(
                        false,
                        StatusCode.VALIDATION,
                        errorMessage
                    )
                )
            );
        }
        Object.assign(req, value);
        return next();
    };

    rateLimiter = () => {
        rateLimit({
            windowMs: 15 * 60 * 1000,
            max: 20,
            skipSuccessfulRequests: true
        });
    };

    morganMiddleware = morgan(
        ':method :url :status :res[content-length] - :response-time ms',
        { stream: this.stream, skip: this.skip }
    );
}

export default class Middleware extends Middlewares {
    rateLimiter: () => void;
    morganMiddleware: (
        req: IncomingMessage,
        res: ServerResponse<IncomingMessage>,
        callback: (err?: Error) => void
    ) => void;
    validateSchema: (
        req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>, // eslint-disable-line
        res: Response<any, Record<string, any>>, // eslint-disable-line
        next: NextFunction,
        schema: any // eslint-disable-line
    ) => unknown;
}