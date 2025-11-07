import { z } from "zod";

export const ArtikelSchema = z.object({
  judul: z.string().min(5, "Judul minimal 5 karakter"),
  slug: z.string().min(3, "Slug minimal 3 karakter"),
  isi: z.string().min(10, "Isi artikel terlalu pendek"),
  gambar: z.string().url("URL gambar tidak valid").optional().nullable(),
  penulis: z.string().optional().nullable(),
  diterbitkan: z.boolean().optional(),
  adminId: z.number().optional().nullable(),
});
