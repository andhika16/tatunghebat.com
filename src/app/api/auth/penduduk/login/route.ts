import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { AuthService } from "@/src/lib/auth";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function POST(req: Request) {
    try {
        const { nik, password } = await req.json();

        // Validate required fields
        if (!nik || !password) {
            return NextResponse.json(
                {
                    success: false,
                    error: "NIK dan password wajib diisi",
                    timestamp: new Date().toISOString(),
                },
                { status: 400 }
            );
        }

        // Authenticate penduduk by NIK
        const penduduk = await PendudukService.loginByNik(nik, password);

        // Generate session token
        const token = AuthService.generateToken(penduduk.id as number, 'penduduk');

        return createSuccessResponse({
            user: penduduk,
            token,
        }, "Login berhasil");

    } catch (error) {
        return handleApiError(error);
    }
}
