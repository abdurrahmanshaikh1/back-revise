import { UserModel } from "../models/user.model.js"
import jwt from 'jsonwebtoken'



export const authMiddleware = async (req , res , next)=> {
    try {
        let token =
   req.cookies.token


        if(!token){
            return res.status(401).json({
                message : "unauthorized access token not found "
            })
        }

        let decode =  jwt.verify(token , process.env.Jwt_Secret_Key)
        if(!decode){
            return res.status(400).json({
                message:"invalid token !unauthorized"
            })
        }

        let user = await UserModel.findById(decode.id)
        if(!user){
            return res.status(404).json({
                message:"user not found"
            })
        }

        req.user = user;

        console.log("USER = ", req.user);

        next()

    } catch (error) {
       return res.status(500).json({
        message: "Internal server error"
       }) 
    }
}