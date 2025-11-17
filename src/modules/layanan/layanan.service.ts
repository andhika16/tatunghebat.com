import { prisma } from "@/src/generated/prisma";
import { LayananSchema, LayananInput } from "./layanan.validation";
import { StatusLayanan } from "@/src/generated/enums";
import {supabase } from "@/src/lib/supabase";


export const LayananService = {
  async getAll() {
    return prisma.layanan.findMany({
      orderBy: { tanggalPengajuan: "desc" },
      include : {
        penduduk: {
          select: { id: true, nama: true, nik: true }
        }
      }
      
    });
  },

 async getByStatus(status: string) {
  return prisma.layanan.findMany({
    where: { status: status as StatusLayanan },
    orderBy: { tanggalPengajuan: "desc" },
  });
}
,
  async getById(id: number) {
    return prisma.layanan.findUnique({
      where: { id },
    
    });
  },

  async create(data: Partial<LayananInput>,file? : File) {
    const validated = LayananSchema.safeParse(data);

    if (!validated.success) {
      const message = validated.error.errors.map((e) => e.message).join(", ");
      throw new Error(`Validasi gagal: ${message}`);
    }
    let fileUrl:string | null = null;

    if (file) {
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}.${ext}`;
      const storagePath = `lampiran/${fileName}`;

      const {error: uploadError} = await supabase.storage
        .from("file-lampiran")
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert : true
        });
      if (uploadError) {
        throw new Error("Gagal mengunggah file");
      }
     const { data } = await supabase.storage
        .from("file-lampiran")
        .getPublicUrl(storagePath);
      fileUrl = data.publicUrl;
    }


    return prisma.layanan.create({
      data: {
        ...validated.data,
        tanggalPengajuan: new Date(),
        status: validated.data.status || "MENUNGGU",
        fileLampiran: fileUrl ?? null
      },
      include: { penduduk: {select: { id: true, nama: true, nik: true }} },
    });
  },

  async updateStatus(id: number, status: "MENUNGGU" | "DIPROSES" | "SELESAI", adminId?: number) {
    const updateData: any = { status };

    if (status === "DIPROSES") updateData.tanggalProses = new Date();
    if (status === "SELESAI") updateData.tanggalSelesai = new Date();
    if (adminId) updateData.adminId = adminId;

    return prisma.layanan.update({
      where: { id },
      data: updateData,
      include: { penduduk: true, admin: true },
    });
  },

  // 🔹 Hapus layanan
  async delete(id: number) {
    return prisma.layanan.delete({
      where: { id },
    });
  },
};
