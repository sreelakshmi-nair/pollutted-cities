import env from 'dotenv';
env.config();
export const ENV = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 3000,
    SESSION_SECRET: process.env.SESSION_SECRET || 'secret',
    MOCK_API_USER: process.env.MOCK_API_USER || 'testuser',
    MOCK_API_PASS: process.env.MOCK_API_PASS || 'testpass',
    MOCK_API_BASE: process.env.MOCK_API_BASE || 'https://be-recruitment-task.onrender.com',
    MOCK_API_PATH: process.env.MOCK_API_PATH || '/pollution',
    MOCK_API_AUTH_PATH: process.env.MOCK_API_AUTH_PATH || '/auth/login',
    WIKI_CACHE_TTL_SECONDS: Number(process.env.WIKI_CACHE_TTL_SECONDS) || 86400

};
