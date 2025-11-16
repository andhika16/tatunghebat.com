

import { NextResponse } from "next/server";
import { PendudukService } from "@/src/modules/penduduk/penduduk.service";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // Pastikan email dan password diisi
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email dan password wajib diisi" },
        { status: 400 }
      );
    }

    // Jalankan service login
    const result = await PendudukService.login(email, password);

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Terjadi kesalahan saat login" },
      { status: 401 }
    );
  }
}
