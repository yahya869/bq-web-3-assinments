import z from "zod";

export const ProductBodySchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters long"),

  price: z
    .number()
    .positive("Price must be greater than 0"),

  category: z
    .string()
    .min(1, "Category is required"),

  inStock: z
    .boolean()
    .optional(),

  tage: z
    .array(z.string())
    .min(1, "At least one tag is required")
});
const productParam = z.object({
  id: z.string(),
});
