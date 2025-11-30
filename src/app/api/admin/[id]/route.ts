import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    const admin = await AdminService.findById(Number(params.id));

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          error: "Admin tidak ditemukan",
          timestamp: new Date().toISOString(),
        },
        { status: 404 }
      );
    }

    return createSuccessResponse(admin);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const data = await req.json();
    const updated = await AdminService.update(Number(params.id), data);
    return createSuccessResponse(updated, "Admin berhasil diperbarui");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  try {
    await AdminService.delete(Number(params.id));
    return createSuccessResponse(null, "Admin berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}
