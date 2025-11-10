import { z } from "zod";

export const AdminSchema = z.object({
  nama_user: z.string().min(3, "Nama user minimal 3 karakter"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["ADMIN", "USER"]).optional().default("USER"),
});

export type AdminSchemaType = z.infer<typeof AdminSchema>;
