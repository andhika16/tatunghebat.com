import { z } from "zod";

export const ArtikelSchema = z.object({
  judul: z.string().min(3),
  slug: z.string().min(3),
  isi: z.string().min(10),
  gambar: z.string().optional().nullable(),
  penulis: z.string().optional().nullable(),
  adminId: z.number().optional().nullable(),
  diterbitkan: z.boolean().optional(),
});

export type ArtikelInput = z.infer<typeof ArtikelSchema>;
