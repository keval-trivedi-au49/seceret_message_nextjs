import { z } from "zod";

export const verifySchgema = z.object({
    code: z.string().length(6, 'verification code must be six digits')
});