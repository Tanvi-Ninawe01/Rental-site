const Joi = require('joi');
module.exports. listingschema=Joi.object({
        listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required().min(0),
        country:Joi.string().required(),
        location:Joi.string().required(),
        image:Joi.string().allow("",null)
    }).required(),
});
module.exports.reviewSchema = Joi.object({
    review: Joi.object({
      rating: Joi.number().required().min(1).max(5), // Number for rating
      comment: Joi.string().required() // Comment field as string
    }).required(),
  });
  