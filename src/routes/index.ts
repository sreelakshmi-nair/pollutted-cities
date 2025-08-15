import express from 'express';
import Controller from '../controllers/controller';
import Service from '../services/service';
import { asyncWrapper } from '../utils/promiseResolver';
import PollutedCitiesRoutes from './pollutedCities.route';
const routes = express.Router();
const ctrlr = new Controller(new Service());

/**
 * @swagger
 * /v1/apiHealth:
 *   get:
 *     summary: Testing API health
 *     description: Testing server health
 *     responses:
 *       200:
 *         description: Successful response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: object
 *                   items:
 *                     type: object
 *                     properties:
 *                       status:
 *                         type: boolean
 *                         description: Status flag
 *                         example: true
 *                       statusCode:
 *                         type: integer
 *                         description: The status code
 *                         example: Test
 *                 success:
 *                   type: boolean
 *                   description: Indicates if the operation was successful
 *                   example: true
 */

routes.get(
    '/apiHealth',
    asyncWrapper(
        async (req, res, next): Promise<unknown> =>
            await ctrlr.apiHealthController(req, res, next)
    )
);

routes.use('/cities', PollutedCitiesRoutes);

export default routes;
