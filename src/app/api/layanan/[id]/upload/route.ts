import { prisma } from "@/src/generated/prisma";
import { uploadDocument } from "@/src/utils/upload";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function POST(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: idString } = await params;
        const id = parseInt(idString);

        if (isNaN(id)) {
            throw new Error("ID layanan tidak valid");
        }

        const formData = await req.formData();
        const file = formData.get("fileSurat") as File | null;

        if (!file) {
            throw new Error("File tidak ditemukan");
        }

        // Upload file to Supabase
        // We reuse the 'file-lampiran' bucket or use a new one if configured.
        // For now reusing uploadDocument which uses 'file-lampiran' bucket but with 'doc' prefix.
        const uploadResult = await uploadDocument(file, "file-lampiran", "surat-balasan");

        // Update Layanan record
        const updated = await prisma.layanan.update({
            where: { id },
            data: {
                fileSurat: uploadResult.url,
                status: "SELESAI", // Auto set status to SELESAI when document is uploaded? Optional.
                tanggalSelesai: new Date(),
            },
        });

        return createSuccessResponse(updated, "File berhasil diunggah");
    } catch (error) {
        return handleApiError(error);
    }
}
