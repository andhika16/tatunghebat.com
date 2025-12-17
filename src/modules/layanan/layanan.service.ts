import { prisma } from "@/src/generated/prisma";
import { LayananSchema, LayananInput } from "./layanan.validation";
import { StatusLayanan } from "@/src/generated/enums";
import { uploadDocument } from "@/src/utils/upload";

export const LayananService = {
  async getAll() {
    return prisma.layanan.findMany({
      orderBy: { tanggalPengajuan: "desc" },
      include: {
        penduduk: {
          select: { id: true, nama: true, nik: true },
        },
      },
    });
  },

  async getByStatus(status: string) {
    return prisma.layanan.findMany({
      where: { status: status as StatusLayanan },
      orderBy: { tanggalPengajuan: "desc" },
    });
  },

  async getByPendudukId(pendudukId: number) {
    return prisma.layanan.findMany({
      where: { pendudukId },
      orderBy: { tanggalPengajuan: "desc" },
    });
  },

  async getById(id: number) {
    return prisma.layanan.findUnique({
      where: { id },
    });
  },

  async create(data: Partial<LayananInput>, file?: File) {
    const validated = LayananSchema.safeParse(data);

    if (!validated.success) {
      const message = validated.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ");
      throw new Error(`Validasi gagal: ${message}`);
    }

    let fileUrl: string | null = null;

    if (file) {
      try {
        const uploadResult = await uploadDocument(file, "file-lampiran", "lampiran");
        fileUrl = uploadResult.url;
      } catch (error) {
        throw new Error(
          error instanceof Error ? error.message : "Gagal mengunggah file"
        );
      }
    }

    return prisma.layanan.create({
      data: {
        ...validated.data,
        tanggalPengajuan: new Date(),
        status: validated.data.status || "MENUNGGU",
        fileLampiran: fileUrl,
      },
      include: { penduduk: { select: { id: true, nama: true, nik: true } } },
    });
  },

  async updateStatus(
    id: number,
    status: "MENUNGGU" | "DIPROSES" | "SELESAI",
    adminId?: number
  ) {
    // Build update data object with proper types
    const updateData: Record<string, unknown> = {
      status,
    };

    if (status === "DIPROSES") {
      updateData.tanggalProses = new Date();
    }

    if (status === "SELESAI") {
      updateData.tanggalSelesai = new Date();
    }

    if (adminId) {
      updateData.adminId = adminId;
    }

    return prisma.layanan.update({
      where: { id },
      data: updateData,
      include: { penduduk: true, admin: true },
    });
  },

  async delete(id: number) {
    return prisma.layanan.delete({
      where: { id },
    });
  },
};
