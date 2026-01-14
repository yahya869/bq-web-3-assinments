import mongoose from "mongoose";
import { productType } from "../types/productType";
import { boolean } from "zod";

const productSchema = new mongoose.Schema<productType>(
    {
       name:{type:String,required:true,trim:true},
       price:{type:Number,required:true,min:0},
       category:{type:String,required:true},
       inStock:{type:Boolean,default:true},
       tage:{type:[String],required:true,min:0},
       isDeleted:{type: Boolean,default: false}
    },
    {
        timestamps:true
    }
)
export default mongoose.model("Product",productSchema)