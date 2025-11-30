import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email dan password wajib diisi",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    // Execute login service
    const user = await PendudukService.login(email, password);

    return createSuccessResponse(
      { user },
      "Login berhasil",
      200
    );
  } catch (error) {
    return handleApiError(error);
  }
}
