import express from'express'
import { register,login } from '../controllers/user.js';
const router=express.Router();

//user register 
router.post('/register',register)


router.post('/login',login)


export default router
