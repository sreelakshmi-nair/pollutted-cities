import { ENV } from "../configs/env/envConfig";
import { ICitiesResult, ICitiesResults } from "../configs/interfaces/polluttedCities.interface";
import Logger from "../utils/logger";
import axios from "axios";
import allCities from "all-the-cities";

export class PollutedCitiesService {
    static async generateBearerToken(){
        try{
            const url = `${ENV.MOCK_API_BASE}${ENV.MOCK_API_AUTH_PATH}`;
            Logger.info(`URL: ${url}`);
            const { data } = await axios.post(url, {
                username: ENV.MOCK_API_USER,
                password: ENV.MOCK_API_PASS
            });

            Logger.info(`data: ${JSON.stringify(data)}`);

            if (!data?.token) { throw new Error("No token returned from auth API"); }
            return data.token;
        }catch(err){
            Logger.error(`Error while generating bearer token: ${err.message}`);
            throw err;
        }
    }

    static async getPollutedCitiesDataService(country:string,page:number,limit:number) {
        try {
            const bearerToken = await this.generateBearerToken();
            Logger.info(`bearerToken: ${bearerToken}`);
            const url = `${ENV.MOCK_API_BASE}${ENV.MOCK_API_PATH}`;
            Logger.info(`URL: ${url}`);
            const response:ICitiesResult = await axios.get(url,{
                headers:{
                    Authorization: `Bearer ${bearerToken}`
                },
                params:{
                    country,
                    page: Number(page),
                    limit: Number(limit)
                }
            });
            Logger.info(`Mock API result: ${JSON.stringify(response?.data?.results)}`);
            return response?.data?.results;

        } catch (error) {
            Logger.error(`Error fetching data: ${error}`);
            throw error;
        }
    }

    static normalizeName(str: string) {
    return str
        .normalize("NFD") // split accents
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .toLowerCase();
}

    static async validateCitiesData(cities:ICitiesResults[],country:string){
        const filteredCitiesForCountry = country?allCities.filter((city) => city.country.toLowerCase() === country.toLowerCase()):allCities;
        // const validCityNames = new Set(filteredCitiesForCountry.map((city) => city.name.toLowerCase()));
        const validCityNames = new Map(
        filteredCitiesForCountry.map((city) => [this.normalizeName(city.name), city])
    );
        const validCities = cities.filter((item) => {
            const name = item?.name?.trim();
            if(!name){
                return false;
            }
            if (/\d/.test(name)){ return false; }
            return validCityNames.has(name.toLowerCase());
        });
        Logger.info(`Valid cities for ${country} found: ${JSON.stringify(validCities)}`);
        return validCities;
    }

    static async getDescriptionForCities(cityName:string){
        try{
            const encodedCityName = encodeURIComponent(cityName);
            const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodedCityName}`;
            const {data} = await axios.get(wikiUrl);
            return data?.extract || "No description available";
        }catch(error){
            Logger.error(`Fetch wiki description for ${cityName} failed with error: ${error.message}`);
            throw error;
        }
    }

    static async fetchWikiDescriptionForCities(validatedCities:ICitiesResults[],country:string,page:number,limit:number){
        const start = (page - 1)*limit;
        const pageCities = validatedCities.slice(start, start + limit);
        const cityDesc = pageCities.map(async(city) => ({
            name:city.name,
            country,
            pollution:city.pollution,
            description: await this.getDescriptionForCities(city?.name?.toLowerCase())
        }));
        const result = await Promise.all(cityDesc);
        return {
            page,
            limit,
            total:validatedCities.length,
            cities:result
        }
    }
}
