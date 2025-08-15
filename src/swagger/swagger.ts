import path from 'path';
import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'Pollutted Cities  Documentation',
            version: '1.0.0',
            description: 'Sample project interview documentation'
        }
    },
    apis: [path.join(__dirname, '../', 'routes', '*')]
};

export const swagger = swaggerJsdoc(options);
