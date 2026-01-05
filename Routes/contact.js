import express from "express";
import { deleteContactById,
     getAllContact,
     getContactById,
     getContactByUserId,
     newContact,
     updateContactById } from "../Controllers/contact.js";
import { isAuthentication } from "../Middlewares/Auth.js";
const router=express.Router();

// new contact
// @api name:- creating contact
// @api method :- POST
// @api endpoint :- /api/contact/new

router.post("/new",isAuthentication,newContact)

// get All contact
router.get("/",getAllContact)

// get contact by id
router.get("/:id",getContactById)

// update contact by id
router.put("/:id",isAuthentication,updateContactById)

// delete contact by id
router.delete("/:id",isAuthentication,deleteContactById)

// get contact by user id
router.get("/userid/:id",getContactByUserId)

export default router;