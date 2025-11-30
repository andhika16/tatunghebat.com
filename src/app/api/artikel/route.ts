import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { ArtikelSchema } from "@/src/modules/artikel/artikel.validation";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";
import { slugify } from "@/src/utils/utils";
import { uploadImage } from "@/src/utils/upload";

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
    const formData = await req.formData();

    const file = formData.get("gambar") as File | null;

    // Extract and format data
    const rawBody = {
      judul: formData.get("judul") as string,
      isi: formData.get("isi") as string,
      penulis: formData.get("penulis") as string | null,
      adminId: formData.get("adminId") ? Number(formData.get("adminId")) : undefined,
      diterbitkan: formData.get("diterbitkan") === "true",
    };

    // Generate slug from title
    const slug = slugify(rawBody.judul);

    const bodyWithSlug = {
      ...rawBody,
      slug,
    };

    // Validate data
    const data = ArtikelSchema.parse(bodyWithSlug);

    // Upload image if provided
    let gambarUrl: string | null = null;

    if (file) {
      const uploadResult = await uploadImage(file, "file-gambar", "artikel");
      gambarUrl = uploadResult.url;
    }

    // Save to database
    const artikel = await ArtikelService.create({
      ...data,
      gambar: gambarUrl,
    });

    return createSuccessResponse(artikel, "Artikel berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}
