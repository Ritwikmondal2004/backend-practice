import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";


const connectDB=async ()=>{
    try{
        const connection=await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log(`\n mongodb connected !! \n ${connection.connection.host}`)

    }catch(error){
        console.log("\n mongodb connection failed \n ",error);
        process.exit(1)
    }
}
 



export  default connectDB