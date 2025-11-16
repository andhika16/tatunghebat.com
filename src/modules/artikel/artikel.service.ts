import { prisma } from "@/src/generated/prisma";
import { ArtikelSchema } from "./artikel.validation";
import { z } from "zod";

type ArtikelInput = z.infer<typeof ArtikelSchema>;

export const ArtikelService = {
  async getAll() {
    return prisma.artikel.findMany({
      orderBy: { tanggalBuat: "desc" },
      include: { admin: true },
    });
  },

  async getBySlug(slug: string) {
    return prisma.artikel.findUnique({
      where: { slug },
      include: { admin: true },
    });
  },

async create(data: ArtikelInput) {
    const validated = ArtikelSchema.safeParse(data);

    if (!validated.success) {
      const messages = validated.error.issues
        .map((e) => `${e.path.join(".")}: ${e.message}`)
        .join(", ");
      throw new Error(`Validasi gagal: ${messages}`);
    }

    return prisma.artikel.create({
      data: validated.data, // ✅ gunakan hasil validasi
      include: { admin: true },
    });
  },  

  async update(id: number, data: Partial<ArtikelInput>) {
    // partial() → biar bisa update sebagian field
    
     const validated = ArtikelSchema.parse(data);
   
   
       return prisma.penduduk.update({
         where: { id },
         data: validated,
       });
  },

  async delete(id: number) {
    return prisma.artikel.delete({
      where: { id },
    });
  },
};
