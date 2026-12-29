import express from 'express'
import {getbyid,getallContact,  newContact} from "../Controllers/contact.js";
const router =express.Router();
router.post('/new',newContact)
router.get('/',getallContact)
router.get('/:id',getbyid)

export default router