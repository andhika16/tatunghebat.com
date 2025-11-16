import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";

export async function GET() {
  try {
    const layanan = await LayananService.getAll();
    return NextResponse.json(layanan);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const result = await LayananService.create(data);
    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
