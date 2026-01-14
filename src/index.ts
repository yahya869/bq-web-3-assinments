import express from "express";
import dotenv from 'dotenv';
import { connectDB } from "./db/db";
import userRoutes from './routes/userRoutes'
import productRoutes from './routes/productRoutes'
dotenv.config();


const app= express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
connectDB();

// app.use('/api/users',userRoutes)
app.use('/api/products',productRoutes)

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});
