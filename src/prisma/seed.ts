import { PrismaClient, Role } from "@/src/generated/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10); // ubah password sesuai keinginan

  const admin = await prisma.admin.create({
    data: {
      nama_user: "Super Admin",
      password: hashedPassword,
      role: Role.ADMIN, // bisa juga Role.USER kalau kamu ingin default
    },
  });

  console.log("✅ Admin berhasil dibuat:", admin);
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
