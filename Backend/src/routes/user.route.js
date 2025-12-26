import { Router } from "express";
import { loginUpValidation, signUpValidation } from "../middlewares/authValidation.js";
import { SignUp,Login } from "../controllers/user.controller.js"

const router = Router();

router.post("/login", loginUpValidation, Login )
router.post("/signup", signUpValidation,SignUp )


export default router;



