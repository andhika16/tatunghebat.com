import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idParam } = await params;
    const id = Number(idParam);

    if (isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          error: "ID tidak valid",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const { status, adminId } = await req.json();

    const result = await LayananService.updateStatus(id, status, adminId);

    return createSuccessResponse(result, "Status layanan berhasil diperbarui");
  } catch (error) {
    return handleApiError(error);
  }
}
