import { z } from "zod";

export const userNameValidation = z
  .string()
  .min(2, "Minimum character should be 2")
  .max(20, " Maximum character should be 20")
  .regex(/^[a-zA-Z0-9_]+$/, "Username must not contain special character");

export const signUpSchema = z.object({
    username: userNameValidation,
    email: z.string().email({message: "Invalid Email Address"}),
    password: z.string().min(6,"Password must contain minimum six characters")
});