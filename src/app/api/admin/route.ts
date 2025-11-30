import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET() {
  try {
    const admins = await AdminService.findAll();
    return createSuccessResponse(admins, undefined, 200);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const admin = await AdminService.create(data);
    return createSuccessResponse(admin, "Admin berhasil dibuat", 201);
  } catch (error) {
    return handleApiError(error);
  }
}
