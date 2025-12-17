import { LayananService } from "@/src/modules/layanan/layanan.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params;
        const id = parseInt(idString);

        if (isNaN(id)) {
            throw new Error("ID penduduk tidak valid");
        }

        const layanan = await LayananService.getByPendudukId(id);
        return createSuccessResponse(layanan);
    } catch (error) {
        return handleApiError(error);
    }
}
