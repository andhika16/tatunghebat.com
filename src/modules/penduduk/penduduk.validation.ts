import { z } from "zod";
import { prisma } from "@/src/generated/prisma";

export const PendudukSchema = z.object({
  nik: z
    .string()
    .min(16, "NIK minimal 16 digit")
    .max(16, "NIK maksimal 16 digit"),
  nama: z
    .string()
    .min(3, "Nama minimal 3 karakter")
    .max(50, "Nama maksimal 50 karakter"),
  tempatLahir: z
    .string()
    .min(3, "Tempat lahir minimal 3 karakter")
    .max(50, "Tempat lahir maksimal 50 karakter"),
  tanggalLahir: z
    .coerce.date()
    .refine((val) => !isNaN(val.getTime()), { message: "Tanggal lahir wajib diisi" }),
  jenisKelamin: z.enum(["LAKI_LAKI", "PEREMPUAN"]),
  alamat: z
    .string()
    .min(3, "Alamat minimal 3 karakter")
    .max(100, "Alamat maksimal 100 karakter"),
  rt: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  rw: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  agama: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  statusPerkawinan: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  pekerjaan: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  pendidikan: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  noHp: z.string().optional().or(z.literal("")).transform((v) => v === "" ? undefined : v),
  email: z
    .string()
    .email("Format email tidak valid")
    .optional()
    .or(z.literal(""))
    .transform((e) => (e === "" ? undefined : e)),
  password: z
    .string()
    .min(6, "Password minimal 6 karakter")
    .optional()
    .or(z.literal(""))
    .transform((p) => (p === "" ? undefined : p)),
});

// ✅ Async validation untuk email unik
export const createPendudukSchema = PendudukSchema.superRefine(
  async (data, ctx) => {
    if (!data.email) return; // Skip check if email is empty

    const existing = await prisma.penduduk.findUnique({
      where: { email: data.email },
    });

    if (existing) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Email sudah terdaftar",
      });
    }
  }
);

export type PendudukInput = z.infer<typeof PendudukSchema>;
