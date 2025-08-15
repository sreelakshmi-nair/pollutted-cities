import request from 'supertest';
import App from '../app';
const app = new App();

const { instance } = app;

export const req = request(instance);
