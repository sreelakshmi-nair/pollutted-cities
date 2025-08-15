import express, { Application, Request, json, urlencoded } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import passport from "passport";
import session from 'express-session';
/* eslint-disable */
import * as swaggerUi from 'swagger-ui-express';
import routes from './routes';
import { ENV } from './configs/env/envConfig';
import compression from 'compression';

import Middleware from './configs/middlewares';
const middleware = new Middleware();

import { swagger } from './swagger/swagger';
export default class App {
    instance: Application;

    constructor() {
        this.instance = express();
        this.configApp();
    }

    configApp(): void {
        this.instance.use(helmet());
        this.instance.use(urlencoded({ extended: true }));
        this.instance.use(json());
        this.instance.use(
            cors<Request>({
                origin: '*', // Allow all origins, modify for security
                methods: ['GET', 'POST', 'PUT', 'DELETE'],
                allowedHeaders: ['Content-Type']
            })
        );
        this.instance.use(compression());
        this.instance.use(middleware.morganMiddleware);
        this.instance.disable('x-powered-by');
        if (ENV.NODE_ENV === 'production') {
            this.instance.use('/v1', middleware.rateLimiter, routes);
        }
        this.instance.use(session({
            secret: ENV.SESSION_SECRET || 'secret', // Add to .env for security
            resave: false,
            saveUninitialized: false,
            cookie: {
                secure: ENV.NODE_ENV === 'production', // Use HTTPS in production
                httpOnly: true,
                maxAge: 1000 * 60 * 60 * 24 // 1 day
            }
        }));
        
        this.instance.use(passport.initialize());
        this.instance.use(passport.session());
        this.instance.use('/v1', routes);
        this.instance.use(
            '/documentation',
            swaggerUi.serve,
            swaggerUi.setup(swagger)
        );
    }
}
