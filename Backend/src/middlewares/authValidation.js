import Joi from "joi";

// SIGNUP VALIDATION MIDDLEWARE
const signUpValidation = (req,res,next) => {
    Joi.object({
        username: Joi.string().alphanum().min(3).max(30).required(),
        email: Joi.string().email().required(), 
        password: Joi.string().min(6).max(100).required()
    }).validateAsync(req.body)
    .then(() => next())
    .catch((err) => res.status(400).json({ error: err.details[0].message }));   
    
}

// LOGIN VALIDATION MIDDLEWARE
const loginUpValidation = (req,res,next) => {
    Joi.object({
        email: Joi.string().email().required(), 
        password: Joi.string().min(6).max(100).required()
    }).validateAsync(req.body)
    .then(() => next())
    .catch((err) => res.status(400).json({ error: err.details[0].message }));   
    
}



export { signUpValidation, loginUpValidation };