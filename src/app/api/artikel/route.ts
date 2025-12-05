import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { ArtikelSchema } from "@/src/modules/artikel/artikel.validation";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";
import { slugify } from "@/src/utils/utils";

export async function GET() {
  try {
    const data = await ArtikelService.getAll();
    return createSuccessResponse(data);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Generate slug from title
    const slug = slugify(body.judul);

    // Build the data object
    const rawData = {
      judul: body.judul,
      slug,
      isi: body.isi,
      gambar: body.gambar || null,
      penulis: body.penulis || null,
      adminId: body.adminId ? Number(body.adminId) : undefined,
      diterbitkan: Boolean(body.diterbitkan),
    };

    // Validate data
    const data = ArtikelSchema.parse(rawData);

    // Save to database
    const artikel = await ArtikelService.create(data);

    return createSuccessResponse(artikel, "Artikel berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}
