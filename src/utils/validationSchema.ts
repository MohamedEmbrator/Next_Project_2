import { z } from "zod";

export const createTaskSchema = z.object({
  title: z.string({ error: "Title is not valid" })
    .min(2, { message: "Title Should be at least 2 characters long" })
    .max(200, { message: "Title Should Be Less Than 200 Csharacters" }),
  description: z.string({ error: "Description is not valid" })
    .min(4, { message: "Description Should be at least 4 characters long" })
});
