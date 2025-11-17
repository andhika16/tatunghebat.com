import { NextResponse } from "next/server";
import { LayananService } from "@/src/modules/layanan/layanan.service";

// export async function GET() {
//   try {
//     const layanan = await LayananService.getAll();
//     return NextResponse.json(layanan);
//   } catch (error: any) {
//     return NextResponse.json({ error: error.message }, { status: 500 });
//   }
// }

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("fileLampiran") as File | null;

    const data = {
      jenisLayanan: formData.get("jenisLayanan"),
      keterangan: formData.get("keterangan"),
      pendudukId: Number(formData.get("pendudukId")),
    };

    const result = await LayananService.create(data, file || undefined);

    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}



export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    if (status) {
  
      const filtered = await LayananService.getByStatus(status);
      return NextResponse.json(filtered);
    }

    const layanan = await LayananService.getAll();
    return NextResponse.json(layanan);

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

