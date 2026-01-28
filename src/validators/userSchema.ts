import { string, z } from "zod";


// UserSchema 
export const UserSchema = z.object({
  userName: z
    .string()
    .min(1, "Name is required")
    .min(3, "Name must be at least 3 characters long"),

 email: z
  .string()
  .min(1, "Email is required")
  .regex(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    "Email must be in a valid format (example: user@example.com)"
  ),

  password: z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(8, "Password must not exceed 8 characters")
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
    "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character"
  ),
    age: z
    .number()
    .int("Age must be a whole number")
    .min(18, "Age must be at least 18")
    .max(80, "Age must be less than or equal to 80"),

  isActive: z
    .boolean()
    .optional()
    .default(true),


  role: z
    .enum(["user", "admin"])
    .optional(),

    isDeleted: z.boolean().default(false)
});
// UserSchema 


// loginSchema
export const loginSchema = z.object({
  email: z.email(),
  password: z
  .string()
  .min(0)
  .regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
    "Password must contain at least 1 uppercase, 1 lowercase, 1 number, and 1 special character"
  ),
})
// loginSchema


 // User Params Schema id
export const UserParamSchema = z.object({
  id: z
    .string()
    .min(1, "User id is required"),
});
 // User Params Schema id

