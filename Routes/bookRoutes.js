import express from "express";
import { handleBookStoreController,handleBookListController } from "../controller/bookController.js";

const router = express.Router()


router.post("/addbook",handleBookStoreController)
router.get("/booklist",handleBookListController)
export default router;