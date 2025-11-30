import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { NextResponse } from "next/server";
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

    const data = await PendudukService.findById(numId);

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: "Penduduk tidak ditemukan",
          timestamp: new Date().toISOString(),
        },
        { status: 404 }
      );
    }

    return createSuccessResponse(data);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await PendudukService.update(Number(id), body);

    return createSuccessResponse(updated, "Penduduk berhasil diperbarui");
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
    await PendudukService.delete(Number(id));
    return createSuccessResponse(null, "Penduduk berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}