const Joi = require('joi');

const createItemSchema=  Joi.object({
    title: Joi.string().required().description('title is required'),
    status:Joi.number().integer().min(1).max(3).required,
})

const validate = (schema, property="body")=>{
    return (req, res, next)=>{
        console.log("req------------->",req);
        
        const {error}= schema.validate(req[property]);
        if(error)
        {
            return res.status(400).json({message:error.details[0].message})
        }
        next();
    }
}
module.exports={
    validate, createItemSchema
}