import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";

export async function GET() {
  const admins = await AdminService.findAll();
  return NextResponse.json(admins);
}

export async function POST(req: Request) {
  const data = await req.json();
  const admin = await AdminService.create(data);
  return NextResponse.json(admin, { status: 201 });
}
