import Joi from "joi";

export const createTodoSchema = Joi.object({
  title:       Joi.string().min(1).max(255).required().messages({
    "any.required": "Title is required",
    "string.empty": "Title cannot be empty",
  }),
  description: Joi.string().max(1000).allow("").optional(),
});

export const updateTodoSchema = Joi.object({
  title:       Joi.string().min(1).max(255).required(),
  description: Joi.string().max(1000).allow("").optional(),
  completed:   Joi.boolean().optional(),
});
