import { prisma } from "@/src/generated/prisma";
import { ArtikelSchema } from "./artikel.validation";
import { z } from "zod";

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
    // Validasi data
    const validated = ArtikelSchema.safeParse(data);

    // Jika validasi gagal, lempar error
    if (!validated.success) {
      const messages = validated.error.errors.map((e) => e.message).join(", ");
      throw new Error(`Validasi gagal: ${messages}`);
    }

    // Gunakan validated.data, bukan validated
    return prisma.artikel.create({
      data: validated.data,
      include: { admin: true },
    });
  },

  // Update artikel berdasarkan ID
  async update(id: number, data: Partial<ArtikelInput>) {
    // partial() → biar bisa update sebagian field
    const validated = ArtikelSchema.partial().safeParse(data);

    if (!validated.success) {
      const messages = validated.error.errors.map((e) => e.message).join(", ");
      throw new Error(`Validasi gagal: ${messages}`);
    }

    return prisma.artikel.update({
      where: { id },
      data: validated.data,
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
