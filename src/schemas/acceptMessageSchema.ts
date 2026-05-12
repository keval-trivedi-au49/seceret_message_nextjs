import { z } from "zod";

export const acceptingMessageSchgema = z.object({
  acceptMessages: z.boolean()
});