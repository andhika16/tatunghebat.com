import { prisma } from "@/src/generated/prisma";
import bcrypt from "bcryptjs";
import { PendudukSchema, createPendudukSchema, PendudukInput } from "./penduduk.validation";
import { sanitizeUser } from "@/src/utils/utils";

export const PendudukService = {
  // 🟢 Create / Register
  async create(data: Partial<PendudukInput>) {
    // Gunakan schema yang async dan pakai parseAsync
    const validated = await createPendudukSchema.parseAsync(data);

    const tanggalLahir = new Date(validated.tanggalLahir);

    return prisma.penduduk.create({
      data: {
        ...validated,
        tanggalLahir,
        password: validated.password,
      },
    });
  }
  ,

  // 🔵 Get all penduduk
  async findAll() {
    return prisma.penduduk.findMany({
      select: {
        id: true,
        nama: true,
        nik: true,
        password: true, // Include password
        layanan: {
          select: {
            status: true,
            jenisLayanan: true,
            keterangan: true
          }
        }
      },
      orderBy: { tanggalDaftar: "desc" }
    });
  },

  // 🔵 Get by id
  async findById(id: number) {
    return prisma.penduduk.findUnique({
      where: { id }
    });
  },

  // 🔵 Get by email (for login)
  async getByEmail(email: string) {
    return prisma.penduduk.findUnique({
      where: { email }
    });
  },

  // 🔵 Get by NIK (for login)
  async getByNik(nik: string) {
    return prisma.penduduk.findUnique({
      where: { nik }
    });
  },

  // 🟠 Update data penduduk
  async update(id: number, data: Partial<PendudukInput>) {
    const validated = PendudukSchema.parse(data);

    if (validated.password) {
      validated.password = await bcrypt.hash(validated.password, 10);
    }

    return prisma.penduduk.update({
      where: { id },
      data: validated,
    });
  },

  // 🔴 Delete penduduk
  async delete(id: number) {
    return prisma.penduduk.delete({ where: { id } });
  },

  // 🟡 Login
  async login(email: string, password: string) {
    const user = await prisma.penduduk.findUnique({ where: { email } });

    if (!user) {
      throw new Error("Email tidak ditemukan");
    }

    const isValid = password === (user.password || "");

    if (!isValid) {
      throw new Error("Password salah");
    }

    // Remove password from response
    return sanitizeUser(user, ["password"]);
  },
};


