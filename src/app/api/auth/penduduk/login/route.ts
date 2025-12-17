import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { nik, password } = await req.json();

        if (!nik || !password) {
            return NextResponse.json(
                { success: false, error: "NIK dan password wajib diisi" },
                { status: 400 }
            );
        }

        // Find penduduk by nik
        const penduduk = await PendudukService.getByNik(nik);

        if (!penduduk) {
            return NextResponse.json(
                { success: false, error: "NIK atau password salah" },
                { status: 401 }
            );
        }

        // Verify password
        const isValidPassword = password === (penduduk.password || "");

        if (!isValidPassword) {
            return NextResponse.json(
                { success: false, error: "NIK atau password salah" },
                { status: 401 }
            );
        }

        // Remove password from response
        const { password: _, ...pendudukWithoutPassword } = penduduk;

        // Generate simple token (in production, use JWT)
        const token = Buffer.from(`${penduduk.id}:${Date.now()}`).toString('base64');

        return createSuccessResponse({
            user: pendudukWithoutPassword,
            token,
        }, "Login berhasil");

    } catch (error) {
        return handleApiError(error);
    }
}
