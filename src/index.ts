import App from './app';
import { ENV } from './configs/env/envConfig';
import LogRemover from './utils/logRemover';
import Logger from './utils/logger';

(async (): Promise<void> => {
    try {
        const app = new App();
        // cron job starting
        new LogRemover();
        const { instance } = app;
        const server = instance.listen(ENV.PORT, (): void => {
            Logger.info(
                `Server listening on port ${ENV.PORT} at ${ENV.NODE_ENV} - URL:- http://localhost:${ENV.PORT}/v1/`
            );
        });

        const graceFullShutter = () => {
            if (server) {
                server.close(() => {
                    Logger.info('Server closed');
                    process.exit(1);
                });
            }
        };

        const unexpectedErrorHandler = (err) => {
            Logger.error(err);
            graceFullShutter();
        };

        process.on('uncaughtException', unexpectedErrorHandler);
        process.on('unhandledRejection', unexpectedErrorHandler);

        process.on('SIGTERM', (): void => {
            Logger.info('SIGTERM signal received.');
            Logger.warn('Closing http server.');
            server.close(() => {
                Logger.warn('Http server closed.');
                process.exit(1);
            });
        });
    } catch (err) {
        Logger.error(err);
    }
})();
