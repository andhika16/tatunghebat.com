import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
import { AuthService } from "@/src/lib/auth";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function POST(req: Request) {
    try {
        const { nama_user, password } = await req.json();

        // Validate required fields
        if (!nama_user || !password) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Nama user dan password wajib diisi",
                    timestamp: new Date().toISOString(),
                },
                { status: 400 }
            );
        }

        // Authenticate admin
        const admin = await AdminService.login(nama_user, password);

        // Generate session token
        const token = AuthService.generateToken(admin.id, 'admin');

        return createSuccessResponse(
            {
                user: admin,
                token: token
            },
            "Login admin berhasil",
            200
        );
    } catch (error) {
        return handleApiError(error);
    }
}
