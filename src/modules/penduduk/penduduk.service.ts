import { prisma } from "@/src/generated/prisma";
import { PendudukSchema, createPendudukSchema, PendudukInput } from "./penduduk.validation";
import { sanitizeUser } from "@/src/utils/utils";
import { AuthService } from "@/src/lib/auth";

// ================================================================
// Penduduk Service
// ================================================================

export const PendudukService = {
  /**
   * Create / Register new penduduk with hashed password
   */
  async create(data: Partial<PendudukInput>) {
    const validated = await createPendudukSchema.parseAsync(data);
    const tanggalLahir = new Date(validated.tanggalLahir);

    // Hash password if provided
    let hashedPassword: string | undefined;
    if (validated.password) {
      hashedPassword = await AuthService.hashPassword(validated.password);
    }

    return prisma.penduduk.create({
      data: {
        ...validated,
        tanggalLahir,
        password: hashedPassword,
      },
    });
  },

  /**
   * Get all penduduk
   */
  async getAll() {
    return prisma.penduduk.findMany({
      orderBy: { nama: "asc" }
    });
  },

  /**
   * Get penduduk by ID
   */
  async getById(id: number) {
    return prisma.penduduk.findUnique({
      where: { id }
    });
  },

  /**
   * Get penduduk by email
   */
  async getByEmail(email: string) {
    return prisma.penduduk.findUnique({
      where: { email }
    });
  },

  /**
   * Get penduduk by NIK
   */
  async getByNik(nik: string) {
    return prisma.penduduk.findUnique({
      where: { nik }
    });
  },

  /**
   * Update penduduk with optional password hashing
   */
  async update(id: number, data: Partial<PendudukInput>) {
    const validated = PendudukSchema.parse(data);

    // Hash password if provided
    if (validated.password) {
      validated.password = await AuthService.hashPassword(validated.password);
    }

    return prisma.penduduk.update({
      where: { id },
      data: validated,
    });
  },

  /**
   * Delete penduduk
   */
  async delete(id: number) {
    return prisma.penduduk.delete({ where: { id } });
  },

  // Aliases for backwards compatibility
  findAll: function () { return this.getAll(); },
  findById: function (id: number) { return this.getById(id); },


  /**
   * Login penduduk by NIK
   */
  async loginByNik(nik: string, password: string) {
    const user = await prisma.penduduk.findUnique({ where: { nik } });

    if (!user) {
      throw new Error("NIK tidak ditemukan");
    }

    if (!user.password) {
      throw new Error("Akun belum memiliki password");
    }

    // Use AuthService for password comparison
    const isValid = await AuthService.comparePassword(password, user.password);

    if (!isValid) {
      throw new Error("Password salah");
    }

    // Remove password from response
    return sanitizeUser(user, ["password"]);
  },

  /**
   * Login penduduk by email (legacy support)
   */
  async login(email: string, password: string) {
    const user = await prisma.penduduk.findUnique({ where: { email } });

    if (!user) {
      throw new Error("Email tidak ditemukan");
    }

    if (!user.password) {
      throw new Error("Akun belum memiliki password");
    }

    // Use AuthService for password comparison
    const isValid = await AuthService.comparePassword(password, user.password);

    if (!isValid) {
      throw new Error("Password salah");
    }

    // Remove password from response
    return sanitizeUser(user, ["password"]);
  },
};
