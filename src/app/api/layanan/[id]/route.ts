import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const { status, adminId } = await req.json();

    const result = await LayananService.updateStatus(Number(id), status, adminId);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}



export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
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

    const result = await LayananService.getById(numId);
    return NextResponse.json(result);

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
