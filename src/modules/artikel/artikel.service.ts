import { prisma } from "@/src/generated/prisma";
import { ArtikelSchema,ArtikelInput } from "./artikel.validation";
import { z } from "zod";


export const ArtikelService = {
  async getAll() {
    return prisma.artikel.findMany({
      orderBy: { tanggalBuat: "desc" },
      include: { admin :{select: {id:true,nama_user:true,role:true}} },
    });
  },

  async getBySlug(slug: string) {
    return prisma.artikel.findUnique({
      where: { slug },
      
    });
  },

async create(data: ArtikelInput) {
    // Validasi input
    const validation = ArtikelSchema.safeParse(data);

    if (!validation.success) {
      const messages = validation.error.issues
        .map((e) => `${e.path.join(".")}: ${e.message}`)
        .join(", ");
      throw new Error(`Validasi gagal: ${messages}`);
    }

    const validated = validation.data;

    return prisma.artikel.create({
      data: {
        judul: validated.judul,
        slug: validated.slug,
        isi: validated.isi,
        penulis: validated.penulis ?? null,
        gambar: validated.gambar ?? null,
        adminId: validated.adminId ?? null,
        diterbitkan: validated.diterbitkan ?? false,
        // tanggalBuat dan tanggalUbah otomatis oleh Prisma
      },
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
