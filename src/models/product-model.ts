import mongoose from "mongoose";
import { productType } from "../types/productType";

const productSchema = new mongoose.Schema<productType>(
    {
       title:{type:String,required:true,trim:true},
       description:{type:String},
       price:{type:Number,required:true,min:0},
       quantity:{type:Number,required:true,min:0},
       category:{type:[String],required:true},

    },
    {
        timestamps:true
    }
)
export default mongoose.model("Product",productSchema)