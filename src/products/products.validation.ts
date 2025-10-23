import * as Joi from 'joi';

export const CreateProductsSchema = Joi.object({
  name: Joi.string().trim().required(),
  price: Joi.number().required(),
  sale: Joi.boolean().required()
});

export const UpdateProductsSchema = Joi.object({
  name: Joi.string().trim().optional(),
  price: Joi.number().optional(),
  sale: Joi.boolean().optional()
});
