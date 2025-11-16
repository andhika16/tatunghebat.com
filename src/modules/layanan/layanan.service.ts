import { prisma } from "@/src/generated/prisma";
import { LayananSchema, LayananInput } from "./layanan.validation";

export const LayananService = {
  async getAll() {
    return prisma.layanan.findMany({
      orderBy: { tanggalPengajuan: "desc" },
      include: { penduduk: true, admin: true },
    });
  },

  async layananMenunggu() {

    return prisma.layanan.findMany({
      where: { status: "MENUNGGU" },
      include: { penduduk: true, admin: true },
    });
  },
  async getById(id: number) {
    return prisma.layanan.findUnique({
      where: { id },
      include: { penduduk: true, admin: true },
    });
  },

  async create(data: Partial<LayananInput>) {
    const validated = LayananSchema.safeParse(data);

    if (!validated.success) {
      const message = validated.error.errors.map((e) => e.message).join(", ");
      throw new Error(`Validasi gagal: ${message}`);
    }

    return prisma.layanan.create({
      data: {
        ...validated.data,
        tanggalPengajuan: new Date(),
        status: validated.data.status || "MENUNGGU",
      },
      include: { penduduk: true },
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
