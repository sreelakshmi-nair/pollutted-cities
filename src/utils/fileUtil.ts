import fs from 'fs';
import path from 'path';
import Logger from './logger';

export default class FileUtility {
    readonly allowedFileSize = 3;

    private getAppRootDir = (): string => {
        let currentDir = __dirname;
        while (!fs.existsSync(path.join(currentDir, 'package.json'))) {
            currentDir = path.join(currentDir, '..');
        }
        return currentDir;
    };

    public fileRemover = async (): Promise<void> => {
        Promise.all(
            ['all', 'error'].map((file) => {
                const stats = fs.statSync(`${this.getAppRootDir()}/logs/`);
                const fileSizeInMB = stats.size / (1024 * 1024);
                if (fileSizeInMB >= this.allowedFileSize) {
                    fs.unlink(
                        `${this.getAppRootDir()}/logs/${file}.log`,
                        (err) => {
                            if (err) {
                                Logger.error(err);
                            }
                            Logger.info(`${file}.log was deleted`);
                        }
                    );
                }
            })
        );
    };
}
