import { NextResponse } from "next/server";
import { AdminService } from "@/src/modules/admin/admin.service";
import { handleApiError, createSuccessResponse } from "@/src/utils/error-handler";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const admin = await AdminService.findById(Number(id));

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

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await req.json();
    const updated = await AdminService.update(Number(id), data);
    return createSuccessResponse(updated, "Admin berhasil diperbarui");
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await AdminService.delete(Number(id));
    return createSuccessResponse(null, "Admin berhasil dihapus");
  } catch (error) {
    return handleApiError(error);
  }
}
