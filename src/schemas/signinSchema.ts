import { z } from "zod";

export const signinSchgema = z.object({
  email: z.string(),
  password: z.string(),
});
