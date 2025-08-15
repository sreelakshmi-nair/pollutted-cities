import path from 'path';
import fs from 'fs';

export class KeyReader {
    constructor() {
        this.accessTokenPrivetKey();
        this.accessTokenPublicKey();
        this.refreshTokenPrivetKey();
        this.refreshTokenPublicKey();
    }

    accessTokenPrivetKey = () => {
        fs.readFileSync(path.join(__dirname, 'accessKey'));
    };

    accessTokenPublicKey = () => {
        fs.readFileSync(path.join(__dirname, 'accessKey.pub'));
    };

    refreshTokenPrivetKey = () => {
        fs.readFileSync(path.join(__dirname, 'refreshKey'));
    };

    refreshTokenPublicKey = () => {
        fs.readFileSync(path.join(__dirname, 'refreshKey.pub'));
    };
}
