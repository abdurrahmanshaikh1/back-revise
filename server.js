import express from "express"
import { connectDB } from "./config/db.js"
import userRouter from "./routes/user.route.js"
import cookieParser from "cookie-parser"
import productRoutes from "./routes/product.route.js"

let app = express()
app.use(cookieParser())

app.use(express.json())

app.use('/api/auth' , userRouter)

app.use('/api/product' , productRoutes)


connectDB()
app.listen(3000, ()=> {
    console.log("I'm running on port 3000")
})