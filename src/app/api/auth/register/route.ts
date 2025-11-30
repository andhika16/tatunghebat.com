import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";
import { sanitizeUser } from "@/src/utils/utils";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Persiapkan data untuk registrasi
        const registerData = {
            nik: body.nik,
            nama: body.nama,
            tempatLahir: body.tempatLahir,
            tanggalLahir: new Date(body.tanggalLahir),
            jenisKelamin: body.jenisKelamin,
            alamat: body.alamat,
            email: body.email,
            password: body.password,
        };

        // Service akan melakukan validasi menggunakan Zod
        // dan hashing password
        const created = await PendudukService.create(registerData);

        // Hapus password dari response untuk keamanan
        const sanitizedUser = sanitizeUser(created, ["password"]);

        return createSuccessResponse(
            sanitizedUser,
            "Registrasi berhasil. Silakan login.",
            201
        );
    } catch (error) {
        return handleApiError(error);
    }
}
