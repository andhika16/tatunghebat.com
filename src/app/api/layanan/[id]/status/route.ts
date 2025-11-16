import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    // Unwrap params (karena params adalah Promise)
    const { id: idParam } = await context.params;

    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
    }

    const { status, adminId } = await req.json();

    const result = await LayananService.updateStatus(id, status, adminId);
    
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
