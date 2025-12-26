import { Request, Response } from "express";
import productModel from "../models/product-model";

interface ReqBody {
    title:String,
    description:String,
    price:Number,
    quantity:Number,
    category:String[]
}
interface Payload {
    title?:String,
    description?:String,
    price?:Number,
    quantity?:Number,
    category?:String[]
}

export async function createProduct(req: Request<{}, {}, ReqBody>, res: Response) {
  try {
    const { title, description, price, quantity,category } = req.body;
    if (!title || !description || !price || !quantity || !category) {
      return res.status(400).json({
        success: false,
        message: "all fields are required!",
      });
    }
    const product = new productModel(req.body);
    const newproduct = await product.save();
    res.status(200).json({
      success: true,
      message: "product created successfully",
      data: newproduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server Error" + error,
    });
  }
}

export async function getAllProducts(req: Request, res: Response) {
  try {
    const productsList = await productModel.find();
    res.status(200).json({
      success: true,
      message: "product found successfully",
      data: productsList,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}

export async function getProductById(req: Request<{ id: string }>, res: Response) {
  try {
    const { id } = req.params;
    const product = await productModel.findOne({ _id: id });
    if (!product) {
      res.status(404).json({
        success: false,
        message: "product not found!",
      });
    }
    res.status(200).json({
      success: true,
      message: "product found successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}

export async function updateProduct(
  req: Request<{ id: string }, {}, ReqBody>,
  res: Response
) {
  try {
    const isproductFound = await productModel.findOne({ _id: req.params.id });
    if (!isproductFound) {
      return res.status(404).json({
        success: false,
        message: "product not found",
      });
    }
    let payload: any = {};
    if (req.body.title) {
      payload.title = req.body.title;
    }
    if (req.body.description) {
      payload.description = req.body.description;
    }
    if (req.body.price) {
      payload.price = req.body.price;
    }
    if (req.body.quantity) {
      payload.quantity = req.body.quantity;
    }
    if (req.body.category) {
      payload.category = req.body.category;
    }
    const updatedproduct = await productModel.findByIdAndUpdate(
      { _id: req.params.id },
      payload,
      { new: true, runValidators: true }
    );
    res.status(200).json({
      success: true,
      message: "Updete product successfully!",
      data: updatedproduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}

export async function deleteProductById(
  req: Request<{ id: string }, {}, ReqBody>,
  res: Response
) {
  try {
    const deleteproductFound = await productModel.findOne({ _id: req.params.id });
    if (!deleteproductFound) {
      return res.status(404).json({
        success: false,
        message: "product not found",
      });
    }
    const deletedproduct = await productModel.findByIdAndDelete({
      _id: req.params.id,
    });
    res.status(200).json({
      success: true,
      message: "product delete successfully",
      data: deletedproduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal server error" + error,
    });
  }
}
