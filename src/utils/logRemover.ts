import { CronJob } from 'cron';
import Logger from './logger';
import FileUtility from './fileUtil';

const fileUtility = new FileUtility();

export default class LogRemover {
    cronJob: CronJob;
    constructor() {
        this.cronJob = new CronJob('0 0 1 * *', async () => {
            try {
                Logger.info('Cron Job started');
                await this.removeLogs();
            } catch (error) {
                Logger.error(error);
            }
        });

        if (!this.cronJob.running) {
            this.cronJob.start();
        }
    }

    removeLogs = async (): Promise<void> => {
        await fileUtility.fileRemover();
    };
}
