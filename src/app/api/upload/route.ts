import { NextRequest, NextResponse } from "next/server";
import { uploadImage } from "@/src/utils/upload";

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("file") as File | null;
        const folder = formData.get("folder") as string | null;

        if (!file) {
            return NextResponse.json(
                { success: false, error: "File tidak ditemukan" },
                { status: 400 }
            );
        }

        // Validate file type
        const validTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
        if (!validTypes.includes(file.type)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Tipe file tidak didukung. Gunakan JPG, PNG, atau WebP",
                },
                { status: 400 }
            );
        }

        // Validate file size (max 5MB)
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            return NextResponse.json(
                { success: false, error: "Ukuran file maksimal 5MB" },
                { status: 400 }
            );
        }

        // Upload to Supabase
        const result = await uploadImage(file, "file-gambar", folder || undefined);

        return NextResponse.json({
            success: true,
            data: {
                url: result.url,
                fileName: result.fileName,
                size: result.size,
            },
            message: "File berhasil diupload",
        });
    } catch (error) {
        console.error("Upload error:", error);
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : "Gagal mengupload file",
            },
            { status: 500 }
        );
    }
}
