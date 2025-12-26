import { Document } from "mongoose";

export interface userType extends Document{
    name:String,
    email:String,
    password:String,
    age:Number,
    role:String
}