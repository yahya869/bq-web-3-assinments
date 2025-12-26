import { Document } from "mongoose";

export interface productType extends Document{
    title:String,
    description:String,
    price:Number,
    quantity:Number,
    category:String[]
}