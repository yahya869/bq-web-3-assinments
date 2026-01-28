import { Document } from "mongoose";

export interface userType extends Document{
    userName:string,
    email:string,
    password:string,
    age:number,
    isActive:boolean,
    role:string,
    isDeleted:boolean
}