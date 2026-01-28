import { Request, Response } from "express";
import userModel from "../models/user-model";
import { loginSchema, UserSchema } from "../validators/userSchema";
import {comparePassword, hashing} from "../helpers/hashPassword"
import { compare } from "bcrypt";
import { generateJWT } from "../config/jwtConfig";
interface ReqBody {
  userName: string;
  email: string;
  password: string;
  age: number;
  role: string;
  isDeleted: boolean;
}
interface Payload {
  userName?: string;
  email?: string;
  password?: string;
  age: number;
  role?: string;
  isDeleted: boolean;
}

// createUser
export const createUser = async (req: Request, res: Response) => {
  try {
    const { success,data ,error  } = UserSchema.safeParse(req.body);
    if (!success) {
      return res.status(400).json({
        success: false,
        message: "Error while parsing schema " + error.issues[0].message,
      });
    }
    const { userName, email, password } = req.body;
    if (!userName || !email || !password ) {
      return res.status(400).json({ 
        success: false,
        message: "all fields are required!",
      });
    }
    const isFound = await userModel.findOne({email: data!.email})
    if (isFound) {
      return res.status(400).json({
        success:false,
        message:"user already exits with this email! Please try with different email"
      })
    }
    const hashedPassword = await hashing(data!.password)
    const user = new userModel({
      userName:data!.userName,
      email:data!.email,
      password:hashedPassword,
      age:data!.age,
      role:data!.role
    })
    const newUser = await user.save()
    res.status(200).json({
      success: true,
      message: "created successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error" + error,
    });
  }
};
// createUser


// login
export  const login = async (req:Request, res:Response) => {
  try {
    const {success,data, error} = loginSchema.safeParse(req.body)
    if(!success){
      return res.status(400).json({
        success:false,
        message:error.issues[0].message
      })
    }
    const isFound = await userModel.findOne({email: data.email})
    if(!isFound){
      return res.status(404).json({
        success:false,
        message:"User not found!"
      })
    }
    const isCorrect = await comparePassword(data.password, isFound.password);
    if(!isCorrect){
      return res.status(400).json({
        success:false,
        message:"password is miss matched!"
      })
    }
    const payload = {
      name: isFound.userName,
      email: isFound.email,
      role: isFound.role
    }
    const accessToken = generateJWT(payload);
    res.status(200).json({
      success:true,
      message:'User login successfully!',
      accessToken
    })
  } catch (error) {
    res.status(500).json({
      success:false,
      message:'Internal server error'+error
    })
  }
}
// login


// getAllUsers
export async function getAllUsers(req: Request, res: Response) {
  try {
    const usersList = await userModel.find();
    res.status(200).json({
      success: true,
      message: "User found successfully",
      data: usersList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}
// getAllUsers


// getUserById
export async function getUserById(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    const user = await userModel.findOne({ _id: id });
    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }
    res.status(200).json({
      success: true,
      message: "User found successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}
// getUserById


// updateUser
export async function updateUser(
  req: Request<{ id: string }, {}, ReqBody>,
  res: Response
) {
  try {
    const isUserFound = await userModel.findOne({ _id: req.params.id });
    if (!isUserFound) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const hashedPassword = await hashing(req.body.password)
    let payload: any = {};
    if (req.body.userName) {
      payload.userName = req.body.userName;
    }
    if (req.body.email) {
      payload.email = req.body.email;
    }
    if (hashedPassword) {
      payload.password = hashedPassword;
    }
    if (req.body.age) {
      payload.role = req.body.age;
    }
    if (req.body.role) {
      payload.role = req.body.role;
    }
    
    const updatedUser = await userModel.findByIdAndUpdate(
      { _id: req.params.id },
      payload,
      { new: true, runValidators: true }
    );
    console.log(updatedUser)
    res.status(200).json({
      success: true,
      message: "Updete user successfully!",
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}
// updateUser


// deleteUserById
export async function deleteUserById(
  req: Request<{ id: string }, {}, ReqBody>,
  res: Response
) {
  try {
    const deleteUserFound = await userModel.findOne({ _id: req.params.id });
    if (!deleteUserFound) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    const deletedUser = await userModel.findByIdAndUpdate(
      {_id: req.params.id},
      {isDeleted:true},
    )
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "User delete successfully",
      data: deletedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}
// deleteUserById
