import { prisma } from "@/src/generated/prisma";
import { ArtikelSchema } from "./artikel.validation";
import {z} from "zod"

type ArtikelInput = z.infer<typeof ArtikelSchema>;



export const ArtikelService = {
  // Ambil semua artikel
  async getAll() {
    return prisma.artikel.findMany({
      orderBy: { tanggalBuat: "desc" },
      include: { admin: true },
    });
  },

  // Ambil artikel berdasarkan slug
  async getBySlug(slug: string) {
    return prisma.artikel.findUnique({
      where: { slug },
      include: { admin: true },
    });
  },

  // Buat artikel baru
  async create(data: Partial<ArtikelInput>) {
    
    const validated = ArtikelSchema.parse(data);
    return prisma.artikel.create({
      data: validated,
      include: { admin: true },
    });
  },

  // Update artikel berdasarkan ID
  async update(id: number, data: Partial<ArtikelInput>) {
    const validated = ArtikelSchema.partial().parse(data);
    return prisma.artikel.update({
      where: { id },
      data: validated,
      include: { admin: true },
    });
  },

  // Hapus artikel berdasarkan ID
  async delete(id: number) {
    return prisma.artikel.delete({
      where: { id },
    });
  },
};
