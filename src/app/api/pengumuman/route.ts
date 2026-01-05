import { PengumumanService } from "@/src/modules/pengumuman/pengumuman.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET() {
    try {
        const data = await PengumumanService.getAll();
        return createSuccessResponse(data);
    } catch (error) {
        return handleApiError(error);
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const rawData = {
            judul: body.judul,
            isi: body.isi,
            kategori: body.kategori || null,
            tanggal: body.tanggal ? new Date(body.tanggal) : null,
            waktu: body.waktu || null,
            lokasi: body.lokasi || null,
            penting: Boolean(body.penting),
            penulis: body.penulis || null,
            adminId: body.adminId ? Number(body.adminId) : null,
        };

        const pengumuman = await PengumumanService.create(rawData);

        return createSuccessResponse(pengumuman, "Pengumuman berhasil dibuat", 201);
    } catch (error) {
        return handleApiError(error);
    }
}
