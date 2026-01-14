import { Document } from "mongoose";

export interface productType extends Document {
  name: String;
  price: Number;
  category: String;
  inStock: boolean;
  tage: String;
  isDeleted?: boolean;
}
