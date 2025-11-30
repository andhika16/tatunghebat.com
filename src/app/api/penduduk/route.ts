import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

// 🟢 GET all penduduk
export async function GET() {
  try {
    const data = await PendudukService.findAll();
    return createSuccessResponse(data);
  } catch (error) {
    return handleApiError(error);
  }
}

// 🟢 POST create new penduduk
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const penduduk = {
      nik: body.nik,
      nama: body.nama,
      tempatLahir: body.tempatLahir,
      tanggalLahir: new Date(body.tanggalLahir),
      jenisKelamin: body.jenisKelamin,
      alamat: body.alamat,
      email: body.email,
      password: body.password,
    };

    // Service will validate using PendudukSchema
    const created = await PendudukService.create(penduduk);

    return createSuccessResponse(created, "Penduduk berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}
