import { z } from "zod";

export const LayananSchema = z.object({
  jenisLayanan: z.string().min(3, "Jenis layanan wajib diisi dan minimal 3 karakter"),
  keterangan: z.string().optional().nullable(),
  status: z.enum(["MENUNGGU", "DIPROSES", "SELESAI"]).optional(),
  tanggalPengajuan: z.date().optional(),
  tanggalProses: z.date().optional().nullable(),
  tanggalSelesai: z.date().optional().nullable(),
  fileLampiran: z.string().url("URL lampiran tidak valid").optional().nullable(),
 pendudukId: z.number().refine((val) => val !== undefined && val !== null, {
  message: "ID penduduk wajib diisi",
}),

  adminId: z.number().optional().nullable(),
});

export type LayananInput = z.infer<typeof LayananSchema>;
