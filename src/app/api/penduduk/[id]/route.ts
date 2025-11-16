import { PendudukService } from "@/src/modules/penduduk/penduduk.service";
import { NextResponse } from "next/server";
import { z } from "zod";
// ✅ GET /api/penduduk/[id]
export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> } // ✅ params bisa Promise di runtime baru
) {
  try {
    const { id } = await context.params; // ✅ harus di-await
    const numId = Number(id);

    if (isNaN(numId)) {
      return NextResponse.json(
        { error: "ID tidak valid" },
        { status: 400 }
      );
    }

    const data = await PendudukService.findById(numId);

    if (!data) {
      return NextResponse.json(
        { error: "Penduduk tidak ditemukan" },
        { status: 404 }
      );
    }

    const serialized = {
      ...data,
      tanggalLahir: data.tanggalLahir?.toISOString?.() ?? null,
    };

    return NextResponse.json(serialized);
  } catch (error: any) {
    console.error("Error GET:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}

// ✅ PUT /api/penduduk/[id]
export async function PUT(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();


    // ✅ Lakukan update ke database
    const updated = await PendudukService.update(Number(id), body);

    // ✅ Kembalikan hasil update
    return NextResponse.json(updated);
  } catch (error: any) {
      if (error instanceof z.ZodError) {
          // Gunakan `issues` bukan `errors`
          return Response.json(
            { message: "Validasi gagal", errors: error.issues },
            { status: 400 }
          );
        }
    
    
        // ✅ Handle error lainnya
        console.error('Error creating penduduk:', error);
        
        return NextResponse.json({
          success: false,
          message: error instanceof Error ? error.message : 'Internal server error'
        }, { status: 500 });
  }
}


// ✅ DELETE /api/penduduk/[id]
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await PendudukService.delete(Number(id));

    return NextResponse.json({ message: "Penduduk berhasil dihapus" });
  } catch (error: any) {
    console.error("Error DELETE:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}