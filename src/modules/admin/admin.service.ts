import { prisma } from "@/src/generated/prisma";
import { AdminSchema, AdminSchemaType } from "./admin.schema";
import { AuthService } from "@/src/lib/auth";

// ================================================================
// Types
// ================================================================

export interface AdminLoginResult {
  id: number;
  nama_user: string;
  role: string;
  tanggalBuat: Date;
  tanggalUbah: Date;
}

// ================================================================
// Admin Service
// ================================================================

export const AdminService = {
  /**
   * Create a new admin with hashed password
   */
  async create(data: Partial<AdminSchemaType>) {
    const validated = AdminSchema.parse(data);

    // Hash password before storing
    const hashedPassword = await AuthService.hashPassword(validated.password);

    return prisma.admin.create({
      data: {
        nama_user: validated.nama_user,
        password: hashedPassword,
        role: validated.role,
      },
    });
  },

  /**
   * Authenticate admin with username and password
   */
  async login(nama_user: string, password: string): Promise<AdminLoginResult> {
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

    // Use AuthService for password comparison (supports both hashed and legacy plain text)
    const isValid = await AuthService.comparePassword(password, admin.password);

    if (!isValid) {
      throw new Error("Password salah");
    }

    // Return admin without password
    const { password: _, ...adminWithoutPassword } = admin;
    return adminWithoutPassword;
  },

  /**
   * Get all admins
   */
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

  /**
   * Get admin by ID
   */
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

  /**
   * Update admin (with optional password hashing)
   */
  async update(id: number, data: Partial<AdminSchemaType>) {
    const validated = AdminSchema.partial().parse(data);

    const updateData: any = {
      nama_user: validated.nama_user,
      role: validated.role,
    };

    // Hash new password if provided
    if (validated.password) {
      updateData.password = await AuthService.hashPassword(validated.password);
    }

    return prisma.admin.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        nama_user: true,
        role: true,
        tanggalBuat: true,
        tanggalUbah: true,
      },
    });
  },

  /**
   * Delete admin
   */
  async delete(id: number) {
    return prisma.admin.delete({ where: { id } });
  },
};
