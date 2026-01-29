import bcrypt from 'bcrypt'
import { UserModel } from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import 'dotenv/config'

export const registerUserController = async (req , res)=> {
    try {
        let {userName , email , mobile , password} = req.body

        if(!userName || !email || !mobile || !password){
           return res.status(400).json({
                message: "All fields are required"
            })
        }

        let hashPass = await bcrypt.hash(password , 10)

        let user = await UserModel.create({
            userName,
            email,
            mobile,
            password: hashPass,
        })

        let token = jwt.sign({id:user._id} , process.env.Jwt_Secret_Key , {
            expiresIn: "1h"
        })

        res.cookie("token" , token , {
            httpOnly:true,
        })

        return res.status(201).json({
            message: "User regiseres successfully",
            token,
            user,
        })
    } catch (error) {
        return res.status(500).json({
            message: "register controller error",
            error,
        })
    }
}

export const loginUserController = async (req , res)=> {
    try {
        let {email , password} = req.body
        if(!email || !password){
            return res.status(400).json({
                message: "all fields are required"
            })
        }

        let user = await UserModel.findOne({email})
        if(!user){
            return res.status(404).json({
                message: "user not found"
            })
        }

        let comparePass = await bcrypt.compare(password , user.password);
        if(!comparePass){
            return res.status(401).json({
                message: "Invalid creadentials"
            })
        }

        let token = jwt.sign({id:user._id} , process.env.Jwt_Secret_Key , {
            expiresIn: "1h"
        })

        res.cookie("token" , token , {
            httpOnly: true,
            
        })

        return res.status(200).json({
            message: "user login successfully",
            user,
            token,
        })
    } catch (error) {
        res.status(500).json({
            message: "login User Controller"
        })
    }
}

export const logoutUserController = async (req , res)=> {
    try {
       let {user_id} = req.body
       if(!user_id){
        return res.status(401).json({
            message:"user id not found"
        })
       } 

       let user = await UserModel.findById(user_id);
       if(!user){
        return res.status(404).json({
            message: "user Id not found",
        })
       }

       

       res.clearCookie('token')

       return res.status(200).json({
        message: "user logout successfully",
        user,
       })

    } catch (error) {
        res.status(500).json({
            message: "login User Controller"
        }) 
    }
}



