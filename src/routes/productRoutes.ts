import { Router } from "express";
import { createProduct, deleteProductById, getAllProducts, getProductById, updateProduct } from "../controllers/productController";

const route = Router();
route.post('/create',createProduct);
route.get('/get',getAllProducts);
route.get('/get/:id',getProductById);
route.put('/update/:id',updateProduct)
route.delete('/delete/:id',deleteProductById)

export default route;