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
      tanggalLahir: body.tanggalLahir,
      jenisKelamin: body.jenisKelamin,
      alamat: body.alamat,
      rt: body.rt ?? "",
      rw: body.rw ?? "",
      agama: body.agama ?? "",
      statusPerkawinan: body.statusPerkawinan ?? "",
      pekerjaan: body.pekerjaan ?? "",
      pendidikan: body.pendidikan ?? "",
      noHp: body.noHp ?? "",
      email: body.email || undefined,
      password: body.password || undefined,
    };

    // Service will validate using PendudukSchema
    // Cast to any because tanggalLahir is string here but service expects Date (Zod will handle coercion)
    const created = await PendudukService.create(penduduk as any);

    return createSuccessResponse(created, "Penduduk berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}
