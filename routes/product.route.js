import express from "express"
import { createProductController, getAllProductController } from "../controller/product.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

router.post('/create' , authMiddleware ,  createProductController)

router.get('/' , getAllProductController )




export default router