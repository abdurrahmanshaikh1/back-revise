import mongoose from "mongoose"


export const connectDB = async ()=> {
    try {
        let user = await mongoose.connect("mongodb://0.0.0.0/backend-rev")
        if(user){
            console.log("mongodb connected")
        }
    } catch (error) {
        console.log("error in mongodb")
    }
}