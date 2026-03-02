import express from "express";
import { handleBookStoreController,handleBookListController,handleOnDelete } from "../controller/bookController.js";

const router = express.Router()


router.post("/addbook",handleBookStoreController)
router.get("/booklist",handleBookListController)
router.delete("/deleteBook",handleOnDelete)
export default router;