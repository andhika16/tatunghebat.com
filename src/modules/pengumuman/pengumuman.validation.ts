import { z } from "zod";

export const PengumumanSchema = z.object({
    judul: z.string().min(1, "Judul harus diisi").max(255),
    isi: z.string().min(1, "Isi pengumuman harus diisi"),
    kategori: z.string().optional().nullable(),
    tanggal: z.date().optional().nullable(),
    waktu: z.string().optional().nullable(),
    lokasi: z.string().optional().nullable(),
    penting: z.boolean().default(false),
    penulis: z.string().optional().nullable(),
    adminId: z.number().optional().nullable(),
});

export type PengumumanInput = z.infer<typeof PengumumanSchema>;
