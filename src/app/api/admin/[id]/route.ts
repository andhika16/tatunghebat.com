import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const admin = await AdminService.findById(Number(params.id));
  return NextResponse.json(admin);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const data = await req.json();
  const updated = await AdminService.update(Number(params.id), data);
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  await AdminService.delete(Number(params.id));
  return NextResponse.json({ message: "Admin berhasil dihapus" });
}
