import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const data = await ArtikelService.getBySlug(params.id);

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
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    const artikel = await ArtikelService.update(Number(params.id), body);

    return createSuccessResponse(artikel, "Artikel berhasil diperbarui");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    await ArtikelService.delete(Number(params.id));
    return createSuccessResponse(null, "Artikel berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}
