import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { ArtikelSchema } from "@/src/modules/artikel/artikel.validation";

import { z } from "zod";
export async function GET() {
  const data = await ArtikelService.getAll();
  return NextResponse.json(data);
}


export async function POST(req: Request, res: Response) {
  try {
    const body = await req.json();

    const data = ArtikelSchema.parse(body);

    // lanjutkan simpan ke DB, misalnya prisma.artikel.create({ data })
    const simpan = await ArtikelService.create(data);
    return Response.json({ message: "Artikel berhasil dibuat", simpan });
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Gunakan `issues` bukan `errors`
      return Response.json(
        { message: "Validasi gagal", errors: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: false,
      message: error instanceof Error ? error.message : 'Internal server error'
    }, { status: 500 });
  }
}
