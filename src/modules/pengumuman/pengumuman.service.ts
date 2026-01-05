import { prisma } from "@/src/generated/prisma";
import { PengumumanSchema, PengumumanInput } from "./pengumuman.validation";

export const PengumumanService = {
    async getAll() {
        return prisma.pengumuman.findMany({
            orderBy: { tanggalBuat: "desc" },
            include: { admin: { select: { id: true, nama_user: true, role: true } } },
        });
    },

    async getById(id: number) {
        return prisma.pengumuman.findUnique({
            where: { id },
            include: { admin: { select: { id: true, nama_user: true, role: true } } },
        });
    },

    async create(data: PengumumanInput) {
        const validated = PengumumanSchema.parse(data);

        return prisma.pengumuman.create({
            data: {
                judul: validated.judul,
                isi: validated.isi,
                kategori: validated.kategori,
                tanggal: validated.tanggal,
                waktu: validated.waktu,
                lokasi: validated.lokasi,
                penting: validated.penting,
                penulis: validated.penulis,
                adminId: validated.adminId,
            },
        });
    },

    async update(id: number, data: Partial<PengumumanInput>) {
        const validated = PengumumanSchema.partial().parse(data);

        return prisma.pengumuman.update({
            where: { id },
            data: validated,
        });
    },

    async delete(id: number) {
        return prisma.pengumuman.delete({
            where: { id },
        });
    },
};
