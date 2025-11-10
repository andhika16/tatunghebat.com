import { prisma } from "@/src/generated/prisma";
import { AdminSchema, AdminSchemaType } from "./admin.schema";
import bcrypt from "bcryptjs";
import { AdminInput } from "./admin.type";



export const AdminService = {
  async create(data: Partial<AdminSchemaType>) {
    const validated = AdminSchema.parse(data);

    const hashedPassword = await bcrypt.hash(validated.password, 10);

    return prisma.admin.create({
      data: {
        nama_user: validated.nama_user,
        password: hashedPassword,
        role: validated.role,
      },
    });
  },

  async findAll() {
    return prisma.admin.findMany({
      select: {
        id: true,
        nama_user: true,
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
        role: true,
        tanggalBuat: true,
        tanggalUbah: true,
      },
    });
  },

  async update(id: number, data: Partial<AdminInput>) {
    const validated = AdminSchema.partial().parse(data);

    const updateData: Partial<AdminInput> = {
      nama_user: validated.nama_user,
      role: validated.role,
    };

    if (validated.password) {
      updateData.password = await bcrypt.hash(validated.password, 10);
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
