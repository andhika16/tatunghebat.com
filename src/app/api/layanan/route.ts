import { LayananService } from "@/src/modules/layanan/layanan.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("fileLampiran") as File | null;

    // Extract data from FormData - validation will be done by LayananService
    const data = {
      jenisLayanan: formData.get("jenisLayanan") as string,
      keterangan: formData.get("keterangan") as string | null,
      pendudukId: Number(formData.get("pendudukId")),
    } as any; // Type assertion - Zod will validate the actual values

    const result = await LayananService.create(data, file || undefined);

    return createSuccessResponse(result, "Layanan berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    if (status) {
      const filtered = await LayananService.getByStatus(status);
      return createSuccessResponse(filtered);
    }

    const layanan = await LayananService.getAll();
    return createSuccessResponse(layanan);
  } catch (error) {
    return handleApiError(error);
  }
}
