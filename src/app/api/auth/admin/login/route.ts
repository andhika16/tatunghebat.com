import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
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

        // Execute admin login service
        const admin = await AdminService.login(nama_user, password);

        return createSuccessResponse(
            { user: admin },
            "Login admin berhasil",
            200
        );
    } catch (error) {
        return handleApiError(error);
    }
}
