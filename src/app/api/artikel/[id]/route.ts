import { NextResponse } from "next/server";
import { ArtikelService } from "@/src/modules/artikel/artikel.service";


export async function GET( { params }: { params: { id: string } }) {
  const data = await ArtikelService.getBySlug(params.id);
  return NextResponse.json(data);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json();
  const updated = await ArtikelService.update(Number(params.id), body);
  return NextResponse.json(updated);
}

export async function DELETE( { params }: { params: { id: string } }) {
  await ArtikelService.delete(Number(params.id));
  return NextResponse.json({ message: "Artikel berhasil dihapus" });
}
