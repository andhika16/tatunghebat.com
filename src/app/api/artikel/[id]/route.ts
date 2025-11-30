import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await ArtikelService.getBySlug(id);

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: "Artikel tidak ditemukan",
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
    const artikel = await ArtikelService.update(Number(id), body);

    return createSuccessResponse(artikel, "Artikel berhasil diperbarui");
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
    await ArtikelService.delete(Number(id));
    return createSuccessResponse(null, "Artikel berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}
