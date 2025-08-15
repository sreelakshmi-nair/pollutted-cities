import { PollutedCitiesService } from '../services/pollutedCities.service';
import { Request, Response } from 'express';
import { StatusCode } from '../configs/constants/statusCode';
import Logger from '../utils/logger';
import { v4 as uuidv4 } from 'uuid';



export const getPollutedCitiesDataController = async (req: Request, res: Response) => {
    try {
        const {country,page,limit} = req.query;
        Logger.info(`List most polluted cities with description`);

        const citiesData = await PollutedCitiesService.getPollutedCitiesDataService(country as string,Number(page),Number(limit));
        Logger.info(`List most polluted cities with description response:${JSON.stringify(citiesData)}`);

        const validatedCities = await PollutedCitiesService.validateCitiesData(citiesData,country as string);
        Logger.info(`Valid cities in country ${country}: ${JSON.stringify(validatedCities)}`);

        const result = await PollutedCitiesService.fetchWikiDescriptionForCities(validatedCities,country as string,Number(page),Number(limit));
        Logger.info(`Polluted cities with description: ${JSON.stringify(result)}`);
        res.status(StatusCode.SUCCESS).json(result);
    } catch (e) {
        res.status(StatusCode.BAD_REQUEST).json({ message: e.message });
    }
};
