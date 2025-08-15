import Joi from 'joi';

export const getCities = Joi.object({
  country: Joi.string().required(),
  page: Joi.number().required().default(1),
  limit: Joi.number().required().default(10),
});