import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase } from "@/src/lib/supabase";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { ArtikelSchema } from "@/src/modules/artikel/artikel.validation";

// Fungsi membuat slug
function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function GET() {
  const data = await ArtikelService.getAll();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("gambar") as File | null;

    // FIX: convert semua input mentah menjadi format yang Zod harapkan
    const rawBody = {
      judul: formData.get("judul") as string,
      isi: formData.get("isi") as string,
      penulis: formData.get("penulis") as string | null,
      adminId: formData.get("adminId") ? Number(formData.get("adminId")) : undefined,

      // diterbitkan dari formData adalah string → convert ke boolean
      diterbitkan: formData.get("diterbitkan") === "true"
    };

    // FIX: generate slug sebelum masuk validasi schema
    const slug = slugify(rawBody.judul);

    // Gabungkan slug ke rawBody
    const bodyWithSlug = {
      ...rawBody,
      slug,
    };

    // Validasi setelah slug dan tipe diperbaiki
    const data = ArtikelSchema.parse(bodyWithSlug);

    // ======= UPLOAD GAMBAR =======
    let gambarUrl: string | null = null;

    if (file) {
      const ext = file.name.split(".").pop();
      const fileName = `artikel-${Date.now()}.${ext}`;

      const buffer = Buffer.from(await file.arrayBuffer());

      const { error } = await supabase.storage
        .from("file-gambar")
        .upload(fileName, buffer, {
          contentType: file.type,
        });

      if (error) {
        return NextResponse.json({ message: "Gagal upload", error }, { status: 500 });
      }

      const { data: publicUrl } = supabase.storage
        .from("file-gambar")
        .getPublicUrl(fileName);

      gambarUrl = publicUrl.publicUrl;
    }

    // SIMPAN KE DB
    const simpan = await ArtikelService.create({
      ...data,
      gambar: gambarUrl,
    });

    return NextResponse.json({
      success: true,
      message: "Artikel berhasil dibuat",
      simpan,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: "Validasi gagal", errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : "Server error" },
      { status: 500 }
    );
  }
}
