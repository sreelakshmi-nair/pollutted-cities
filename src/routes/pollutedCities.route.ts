import express from 'express';
import { createValidator } from 'express-joi-validation';
import { getPollutedCitiesDataController } from "../controllers/pollutedCities.controller";
import { getCities } from '../configs/validations/pollutedCities.validations';

const router = express.Router();
const validator = createValidator({passError:true});

router.get('/',validator.query(getCities), getPollutedCitiesDataController);

export default router;