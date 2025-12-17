import { prisma } from "@/src/generated/prisma";
import { AdminSchema, AdminSchemaType } from "./admin.schema";
import bcrypt from "bcryptjs";




export const AdminService = {
  async create(data: Partial<AdminSchemaType>) {
    const validated = AdminSchema.parse(data);

    // Store password as plain text
    return prisma.admin.create({
      data: {
        nama_user: validated.nama_user,
        password: validated.password,
        role: validated.role,
      },
    });
  },

  async login(nama_user: string, password: string) {
    const admin = await prisma.admin.findFirst({
      where: { nama_user },
      select: {
        id: true,
        nama_user: true,
        password: true,
        role: true,
        tanggalBuat: true,
        tanggalUbah: true,
      }
    });

    if (!admin) {
      throw new Error("Nama user tidak ditemukan");
    }

    // Compare plain text password
    const isValid = password === admin.password;

    if (!isValid) {
      throw new Error("Password salah");
    }

    // Return admin with password as requested
    return admin;
  },


  async findAll() {
    return prisma.admin.findMany({
      select: {
        id: true,
        nama_user: true,
        password: true, // Include password
        role: true,
        tanggalBuat: true,
        tanggalUbah: true,
      },
    });
  },

  async findById(id: number) {
    return prisma.admin.findUnique({
      where: { id },
      select: {
        id: true,
        nama_user: true,
        password: true, // Include password
        role: true,
        tanggalBuat: true,
        tanggalUbah: true,
      },
    });
  },

  // TODO:baru saja menggantu Partial<AdminInput> ke Partial<AdminSchemaType> jika error gunakan kembali Partial<AdminInput>

  async update(id: number, data: Partial<AdminSchemaType>) {
    const validated = AdminSchema.partial().parse(data);

    const updateData: Partial<AdminSchemaType> = {
      nama_user: validated.nama_user,
      role: validated.role,
    };

    if (validated.password) {
      updateData.password = validated.password; // Store plain text
    }

    return prisma.admin.update({
      where: { id },
      data: updateData,
    });
  },

  async delete(id: number) {
    return prisma.admin.delete({ where: { id } });
  },
};
