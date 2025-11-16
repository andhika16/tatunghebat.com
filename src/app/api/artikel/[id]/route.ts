import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";
import { z } from "zod";
import { ArtikelSchema } from "@/src/modules/artikel/artikel.validation";

export async function GET( { params }: { params: { id: string } }) {
  const data = await ArtikelService.getBySlug(params.id);
  return NextResponse.json(data);
}

export async function PUT(req: Request,
  context: { params: { id: string } }) {
   try {
    const { id } = await context.params;
    const body = await req.json();
 
     // lanjutkan simpan ke DB, misalnya prisma.artikel.create({ data })
     const simpan = await ArtikelService.update(Number(id), body);
     return Response.json({ message: "Artikel berhasil dibuat", simpan });
   } catch (error:any) {
     if (error instanceof z.ZodError) {
       // Gunakan `issues` bukan `errors`
       return Response.json(
         { message: "Validasi gagal", errors: error.issues },
         { status: 400 }
       );
     }
 
     return Response.json(  { error: error.message || "Internal server error" }, { status: 500 });
   }
}

export async function DELETE( req: Request,
  context: { params: Promise<{ id: string }> } ) {
  try {
     const { id } = await context.params;
     await ArtikelService.delete(Number(id));
 
     return NextResponse.json({ message: "Penduduk berhasil dihapus" });
   } catch (error: any) {
     console.error("Error DELETE:", error);
     return NextResponse.json(
       { error: error.message || "Internal server error" },
       { status: 500 }
     );
   }
}
