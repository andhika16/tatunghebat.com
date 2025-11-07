/*
  Warnings:

  - You are about to drop the `Article` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "JenisLayanan" AS ENUM ('SURAT_KETERANGAN_DOMISILI', 'SURAT_KETERANGAN_TIDAK_MAMPU', 'SURAT_PENGANTAR_NIKAH', 'SURAT_KETERANGAN_KELAHIRAN', 'SURAT_KETERANGAN_KEMATIAN', 'SURAT_PINDAH_DOMISILI');

-- CreateEnum
CREATE TYPE "StatusLayanan" AS ENUM ('MENUNGGU', 'DIPROSES', 'SELESAI', 'DITOLAK');

-- CreateEnum
CREATE TYPE "JenisKelamin" AS ENUM ('LAKI_LAKI', 'PEREMPUAN');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'USER');

-- DropTable
DROP TABLE "Article";

-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Artikel" (
    "id" SERIAL NOT NULL,
    "judul" VARCHAR(255) NOT NULL,
    "slug" TEXT NOT NULL,
    "isi" TEXT NOT NULL,
    "gambar" TEXT,
    "penulis" TEXT,
    "tanggalBuat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tanggalUbah" TIMESTAMP(3) NOT NULL,
    "diterbitkan" BOOLEAN NOT NULL DEFAULT false,
    "adminId" INTEGER,

    CONSTRAINT "Artikel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" SERIAL NOT NULL,
    "nama_user" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "tanggalBuat" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tanggalUbah" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Penduduk" (
    "id" SERIAL NOT NULL,
    "nik" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "tempatLahir" TEXT NOT NULL,
    "tanggalLahir" TIMESTAMP(3) NOT NULL,
    "jenisKelamin" "JenisKelamin" NOT NULL,
    "alamat" TEXT NOT NULL,
    "rt" TEXT,
    "rw" TEXT,
    "agama" TEXT,
    "statusPerkawinan" TEXT,
    "pekerjaan" TEXT,
    "pendidikan" TEXT,
    "noHp" TEXT,
    "email" TEXT,
    "password" TEXT,
    "tanggalDaftar" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Penduduk_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Layanan" (
    "id" SERIAL NOT NULL,
    "jenisLayanan" "JenisLayanan" NOT NULL,
    "keterangan" TEXT,
    "status" "StatusLayanan" NOT NULL DEFAULT 'MENUNGGU',
    "tanggalPengajuan" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tanggalProses" TIMESTAMP(3),
    "tanggalSelesai" TIMESTAMP(3),
    "fileLampiran" TEXT,
    "pendudukId" INTEGER NOT NULL,
    "adminId" INTEGER,

    CONSTRAINT "Layanan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Artikel_slug_key" ON "Artikel"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Penduduk_nik_key" ON "Penduduk"("nik");

-- CreateIndex
CREATE UNIQUE INDEX "Penduduk_email_key" ON "Penduduk"("email");

-- AddForeignKey
ALTER TABLE "Artikel" ADD CONSTRAINT "Artikel_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Layanan" ADD CONSTRAINT "Layanan_pendudukId_fkey" FOREIGN KEY ("pendudukId") REFERENCES "Penduduk"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Layanan" ADD CONSTRAINT "Layanan_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Admin"("id") ON DELETE SET NULL ON UPDATE CASCADE;
