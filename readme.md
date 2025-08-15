<h1 align="center">Interview Assessment</h1>

It is an interview assessment
The service integrates with:
1. External mock API (/pollution) to fetch pollution data for cities.
2. All-the-cities npm package to validate and normalize city names.
3. Wikipedia REST API to enrich valid cities with short descriptions.

# Quick Start

#### Manual Installation

For manual installation, follow these steps

1. Unzip the file

2. Navigate to this folder:

`cd polluted_cities`

3. Install the dependencies:

`npm i`

4. Set the environment variables:

`cp .env.example .env && rm -rf .env.example`

> Note: You need to add environment variables in **types/environment.d.ts** and call them in **/configs/env/envConfig.ts** to use in the project.

# Features
`
-   **Validation**: request data validation using [Joi](https://github.com/hapijs/joi)
-   **Logging**: using [winston](https://jestjs.io/)
-   **Error handling**: centralized error handling mechanism
-   **API documentation**: with [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) and [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express)
-   **Dependency management**: with [npm](https://www.npmjs.com/)
-   **Environment variables**: using [dotenv](https://github.com/motdotla/dotenv) and [cross-env](https://github.com/kentcdodds/cross-env#readme)
-   **Security**: set security HTTP headers using [helmet](https://helmetjs.github.io/)
-   **CORS**: Cross-Origin Resource-Sharing enabled using [cors](https://github.com/expressjs/cors)
-   **API Workflow**
-   **City Validation Logic**
-   **Wikipedia Description**
-   **Pagination**

# Commands

Running locally:

`npm run dev`

Running in production:

`npm start`

Testing:

`npm run test`

```

Linting:

```
# eslint check

npm run eslint:check

# prettier check

npm run prettier:check

# eslint fix

npm run eslint:fix

# prettier fix

npm run prettier:fix
```

# Environment Variables

The environment variables can be found and modified in the .env file. They come with these default values:

```
# Port
PORT=3000

# node env
NODE_ENV=development

```

# Project Structure

```
src\
 |--configs\
 |--controllers\
 |--routes\
 |--services\
 |--swagger\
 |--tests\
 |--types\
 |--utils\
 |--validations\
 |--app.ts
 |--index.ts
```

# API Documentation

To access the list of available APIs and their specifications, you must start the server and visit http://localhost:3002/documentation/ in your browser. This documentation page is automatically generated through the use of [Swagger](https://swagger.io/) definitions that are written as comments in the route files. So, make sure to follow these steps to view the APIs and their specifications without any further delay!

# Error Handling

The application has a centralized error handling mechanism in place. You can use the catchAsync utility wrapper to enclose the controller, which will catch and forward errors for you

```
export const asyncWrapper =
    (
        fn: any // eslint-disable-line
    ) =>
    (req: Request, res: Response, next: NextFunction): Promise<unknown> =>
        Promise.resolve(fn(req, res, next)).catch((err) => {
            next(err);
        });

```

# Validation

Data validation is performed using [Joi](https://joi.dev/). For more information on how to write validation schemas using Joi, please refer to the [documentation](https://joi.dev/api/).

The validation schemas are located in the src/validations directory and are implemented in the routes by passing them as parameters to the validate middleware (located in middleware class **configs/middlewares**)

```
    validateSchema = (
        req: Request,
        res: Response,
        next: NextFunction,
        schema
    ): unknown => {
        const validSchema = this.objectPicker(schema, [
            'params',
            'query',
            'body'
        ]);
        const obj = this.objectPicker(req, Object.keys[validSchema]);
        const { value, error } = joi
            .compile(validSchema)
            .prefs({ errors: { label: 'key' }, abortEarly: false })
            .validate(obj);

        if (error) {
            const errorMessage = error.details
                .map((details) => {
                    details.message;
                })
                .join(', ');
            return next(
                res.send(
                    this.requestFailureMessage(
                        false,
                        StatusCode.VALIDATION,
                        errorMessage
                    )
                )
            );
        }
        Object.assign(req, value);
        return next();
    };

```
# Logging

Import the logger from **src/utils/logger.ts**. It is using the [Winston](https://github.com/winstonjs/winston) logging library.

API request details (URL, code, timestamp) are logged automatically using [morgan](https://github.com/expressjs/morgan).

Our server has a cron job in place that clears log files effectively. This job clears the files with a size greater than 3 MB and removes them from the server on the first day of each month. (feature located in **utils/fileUtil.ts**)

To view the Docker logs in this project, you must navigate to:
http://localhost:9999

# Linting

Linting is done using [ESLint](https://eslint.org/) and [Prettier](https://prettier.io/).

To modify the ESLint configuration, update the `.eslintrc.json` file. To modify the Prettier configuration, update the `.prettierrc.json` file.

To prevent a certain file or directory from being linted, add it to `.eslintignore` and `.prettierignore`.

# API workflow

Generate Bearer Token:
generateBearerToken() calls the external auth endpoint with username/password to get a valid token.

Fetch Pollution Data:
getPollutedCitiesDataService(country, page, limit) uses the token to fetch pollution data for the requested country.

Validate Cities:
validateCitiesData(cities, country) filters out invalid or corrupted city entries using:

Comparison with all-the-cities dataset

Removing entries with numbers or missing names

Normalizing names for accurate matching

Fetch Wikipedia Descriptions:
fetchWikiDescriptionForCities(validatedCities, country, page, limit) enriches each valid city with a short description using the Wikipedia REST API.

Paginate Results:
Pagination is applied using page and limit parameters.

# City Validation Logic

Used an npm package all-the-cities to get all cities based on country code

Only cities that exist in all-the-cities for the given country are accepted.

City names are normalized:

Trimmed of extra spaces

Converted to lowercase

Accents removed (normalize("NFD") + regex)

Entries with numbers or empty names are discarded.

# Wikipedia Description
Each valid city is enriched with a short description from Wikipedia.

The service calls the Wikipedia REST API:
https://en.wikipedia.org/api/rest_v1/page/summary/<city-name>

If a description is not found, a fallback "No description available" is used.

# Pagination

Uses page and limit to return a subset of cities.