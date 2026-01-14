import { Request, Response } from "express";
import productModel from "../models/product-model";
import { ProductBodySchema } from "../schemas/product-schema";
import { success } from "zod";

interface ReqBody {
  name: String;
  price: Number;
  category: String;
  inStock: boolean;
  tage: String[];
}
interface payload {
  name?: String;
  price?: Number;
  category?: String;
  inStock?: boolean;
  tage?: String[];
}

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { success, error, data } = ProductBodySchema.safeParse(req.body);
    if (!success) {
      res.status(400).json({
        success: false,
        message: "Error while parsing schema " + error.issues[0].message,
      });
    }
    const { name, price, category, inStock, tage } = req.body;
    if (!name || !price || !category || !inStock || !tage) {
      return res.status(400).json({ 
        success: false,
        message: "all fields are required!",
      });
    }
    
    const product = await productModel.create(data!);
    res.status(200).json({
      success: true,
      message: "created successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "internal server error" + error,
    });
  }
};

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

export async function getProductById(
  req: Request<{ id: string }>,
  res: Response
) {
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

export async function updateProduct(req: Request<{ id: string }, {}, ReqBody>,res: Response) {
  try {
    const isproductFound = await productModel.findOne({ _id: req.params.id });
    if (!isproductFound) {
      return res.status(404).json({
        success: false,
        message: "product not found",
      });
    }
    const { success, error, data } = ProductBodySchema.safeParse(req.body);
    if (!success) {
      res.status(400).json({
        success: false,
        message: "Error while parsing schema " + error.issues[0].message,
      });
    }
    const { name, price, category, inStock, tage } = req.body;
    if (!name || !price || !category || !inStock || !tage) {
      return res.status(400).json({ 
        success: false,
        message: "all fields are required!",
      });
    }
    let payload: any = {};
    if (req.body.name) {
      payload.name = req.body.name;
    }
    if (req.body.price) {
      payload.price = req.body.price;
    }
    if (req.body.category) {
      payload.category = req.body.category;
    }
    if (req.body.inStock) {
      payload.inStock = req.body.inStock;
    }
    if (req.body.tage) {
      payload.tage = req.body.tage;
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
    const deletedproduct = await productModel.findByIdAndUpdate({
      _id: req.params.id,
      isDeleted:true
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