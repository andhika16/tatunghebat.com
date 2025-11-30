import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const numId = Number(id);

    if (isNaN(numId)) {
      return NextResponse.json(
        {
          success: false,
          error: "ID tidak valid",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const result = await LayananService.getById(numId);

    if (!result) {
      return NextResponse.json(
        {
          success: false,
          error: "Layanan tidak ditemukan",
          timestamp: new Date().toISOString(),
        },
        { status: 404 }
      );
    }

    return createSuccessResponse(result);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status, adminId } = await req.json();

    const result = await LayananService.updateStatus(
      Number(id),
      status,
      adminId
    );

    return createSuccessResponse(result, "Status layanan berhasil diperbarui");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await LayananService.delete(Number(id));
    return createSuccessResponse(null, "Layanan berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}
