import { z } from "zod";
import { JenisLayanan } from "@/src/generated/enums"; 
export const LayananSchema = z.object({
  jenisLayanan: z.enum(JenisLayanan).refine((val) => val !== undefined && val !== null, {
    message: "Jenis layanan wajib diisi",
  }),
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
