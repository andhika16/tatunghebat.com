import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";

export async function GET() {
  const data = await ArtikelService.getAll();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  const body = await req.json();
  const artikel = await ArtikelService.create(body);
  return NextResponse.json(artikel);
}
