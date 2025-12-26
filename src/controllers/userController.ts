import { Request, Response } from "express";
import userModel from "../models/user-model";

interface ReqBody {
  name: String;
  email: String;
  password: String;
  age: Number;
  role: String;
}
interface Payload {
  name?: String;
  email?: String;
  password?: String;
  age?: Number;
  role?: String;
}

export async function createUser(req: Request<{}, {}, ReqBody>, res: Response) {
  try {
    const { name, email, password, age } = req.body;
    if (!name || !email || !password || !age) {
      return res.status(400).json({
        success: false,
        message: "all fields are required!",
      });
    }
    const isFound = await userModel.findOne({ email });
    if (isFound) {
      return res.status(400).json({
        success: false,
        message: "Email already exists! Plase try with defferent email ",
      });
    }
    const user = new userModel(req.body);
    const newUser = await user.save();
    res.status(200).json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server Error" + error,
    });
  }
}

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
    let payload: any = {};
    if (req.body.name) {
      payload.name = req.body.name;
    }
    if (req.body.email) {
      payload.email = req.body.email;
    }
    if (req.body.password) {
      payload.password = req.body.password;
    }
    if (req.body.age) {
      payload.age = req.body.age;
    }
    if (req.body.role) {
      payload.role = req.body.role;
    }
    const updatedUser = await userModel.findByIdAndUpdate(
      { _id: req.params.id },
      payload,
      { new: true, runValidators: true }
    );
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
    const deletedUser = await userModel.findByIdAndDelete({
      _id: req.params.id,
    });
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
