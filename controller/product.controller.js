import { ProductModel } from "../models/product.model.js"

export const createProductController = async (req,res)=> {
    try {
        let {productName , description , currency , amount , category , sizes , colors , images} = req.body

        if(!productName || !description || !currency || !amount || !category || !sizes || !colors || !images){
          return res.status(400).json({
        message: "All fields are required"
       })   
        }

        let newProduct = await ProductModel.create({
            productName ,
            description ,
            price:{
                currency,
                amount
            },
            category ,
            sizes ,
            colors ,
            images ,
            user_id: req.user._id 
        })


        if(!newProduct){
            return res.status(400).json({
        message: "Something went wrong",
       }) 
        }

       return res.status(201).json({
        message: "Product  created",
        product: newProduct
       }) 
    } catch (error) {
        return res.status(500).json({
            message: "error in create product controller",
            error,
        })
    }
}

export const getAllProductController = async (req , res)=> {
    try {
        let allProducts = await ProductModel.find().populate("user_id");

        return res.status(200).json({
            message: "All products are fetched",
            products: allProducts
        })
    } catch (error) {
        return res.status(500).json({
            message: "Error in getting product controller"
        })
    }
}