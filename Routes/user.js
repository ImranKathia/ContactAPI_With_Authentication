import express from "express"
import { register,login } from "../Controllers/user.js"

const router=express.Router()

// user register
// @api name:- user registration
// @api method :- POST
// @api endpoint :- /api/user/register

router.post("/register",register)

// user login
// @api name:- login
// @api method :- POST
// @api endpoint :- /api/user/register
router.post("/login",login)
export default router