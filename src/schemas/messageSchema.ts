import { z } from "zod";

export const messageSchgema = z.object({
  content: z
    .string()
    .min(10, { message: "content must be atleast of 10 character" })
    .max(300, { message: "Content must be within 300 characters" })
});
