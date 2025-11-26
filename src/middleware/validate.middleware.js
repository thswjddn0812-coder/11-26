import { celebrate, Joi, Segments } from "celebrate";

export const createMemberValidate = celebrate({
  [Segments.BODY]: Joi.object({
    id: Joi.string().min(3).required(),
    pw: Joi.string().min(4).required(),
  }),
});
