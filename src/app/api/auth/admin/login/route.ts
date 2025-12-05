import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

// Simple token generator (in production, use JWT or proper session)
function generateToken(adminId: number): string {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return Buffer.from(`${adminId}:${timestamp}:${random}`).toString('base64');
}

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

        // Execute admin login service
        const admin = await AdminService.login(nama_user, password);

        // Generate session token
        const token = generateToken(admin.id);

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
