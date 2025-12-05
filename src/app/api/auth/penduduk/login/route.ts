import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { success: false, error: "Email dan password wajib diisi" },
                { status: 400 }
            );
        }

        // Find penduduk by email
        const penduduk = await PendudukService.getByEmail(email);

        if (!penduduk) {
            return NextResponse.json(
                { success: false, error: "Email atau password salah" },
                { status: 401 }
            );
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, penduduk.password);

        if (!isValidPassword) {
            return NextResponse.json(
                { success: false, error: "Email atau password salah" },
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
