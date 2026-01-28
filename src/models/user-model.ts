import mongoose from "mongoose";
import { userType } from "../types/userType";

const userSchema = new mongoose.Schema<userType>(
    {
        userName:{type:String,required:true,trim:true},
        email:{type:String,required:true,unique:true,lowercase:true},
        password:{
            type:String,
            required:true,
            minlength:8,
            regex:[ /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    "Password must contain uppercase, lowercase, number & special character"]
        },
        age:{type:Number,required:true,min:18,max:80},
        isActive:{type:Boolean,default:true},
        role:{type:String,default:"user"},
        isDeleted: { type: Boolean, default: false },
    },
    {
        timestamps:true
    }
)
export default mongoose.model("User",userSchema)