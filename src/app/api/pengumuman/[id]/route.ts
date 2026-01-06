import { PengumumanService } from "@/src/modules/pengumuman/pengumuman.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const parsedId = Number(id)

    const data = await PengumumanService.getById(parsedId)

    if (!data) {
      return handleApiError(new Error("Pengumuman tidak ditemukan"))
    }

    return createSuccessResponse(data)
  } catch (error) {
    return handleApiError(error)
  }
}


export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const id = parseInt((await params).id);
        const body = await req.json();

        const rawData = {
            ...body,
            tanggal: body.tanggal ? new Date(body.tanggal) : undefined,
            adminId: body.adminId ? Number(body.adminId) : undefined,
        };

        const pengumuman = await PengumumanService.update(id, rawData);

        return createSuccessResponse(pengumuman, "Pengumuman berhasil diperbarui");
    } catch (error) {
        return handleApiError(error);
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const id = parseInt(params.id);
        await PengumumanService.delete(id);
        return createSuccessResponse(null, "Pengumuman berhasil dihapus");
    } catch (error) {
        return handleApiError(error);
    }
}
