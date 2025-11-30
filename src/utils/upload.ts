import { supabase } from "@/src/lib/supabase";
import { generateUniqueFileName, isValidFileSize, isValidFileType } from "./utils";

/**
 * Upload result interface
 */
export interface UploadResult {
    url: string;
    fileName: string;
    size: number;
}

/**
 * Upload configuration
 */
export interface UploadConfig {
    bucketName: string;
    folder?: string;
    maxSizeMB?: number;
    acceptedTypes?: string[];
    prefix?: string;
}

/**
 * Upload file to Supabase Storage
 */
export async function uploadFile(
    file: File,
    config: UploadConfig
): Promise<UploadResult> {
    const {
        bucketName,
        folder = "",
        maxSizeMB = 5,
        acceptedTypes = ["image/*", "application/pdf"],
        prefix,
    } = config;

    // Validate file size
    if (!isValidFileSize(file, maxSizeMB)) {
        throw new Error(`Ukuran file maksimal ${maxSizeMB}MB`);
    }

    // Validate file type
    if (!isValidFileType(file, acceptedTypes)) {
        throw new Error(
            `Tipe file tidak didukung. Hanya ${acceptedTypes.join(", ")} yang diizinkan`
        );
    }

    // Generate unique filename
    const fileName = generateUniqueFileName(file.name, prefix);
    const storagePath = folder ? `${folder}/${fileName}` : fileName;

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Upload to Supabase
    const { error: uploadError } = await supabase.storage
        .from(bucketName)
        .upload(storagePath, buffer, {
            contentType: file.type,
            cacheControl: "3600",
            upsert: false,
        });

    if (uploadError) {
        throw new Error(`Gagal mengunggah file: ${uploadError.message}`);
    }

    // Get public URL
    const { data } = supabase.storage.from(bucketName).getPublicUrl(storagePath);

    return {
        url: data.publicUrl,
        fileName: fileName,
        size: file.size,
    };
}

/**
 * Delete file from Supabase Storage
 */
export async function deleteFile(
    bucketName: string,
    filePath: string
): Promise<void> {
    const { error } = await supabase.storage.from(bucketName).remove([filePath]);

    if (error) {
        throw new Error(`Gagal menghapus file: ${error.message}`);
    }
}

/**
 * Upload image specifically (with image validation)
 */
export async function uploadImage(
    file: File,
    bucketName: string = "file-gambar",
    folder?: string
): Promise<UploadResult> {
    return uploadFile(file, {
        bucketName,
        folder,
        maxSizeMB: 5,
        acceptedTypes: ["image/jpeg", "image/png", "image/webp", "image/jpg"],
        prefix: folder || "image",
    });
}

/**
 * Upload document specifically (PDF, DOC, etc.)
 */
export async function uploadDocument(
    file: File,
    bucketName: string = "file-lampiran",
    folder?: string
): Promise<UploadResult> {
    return uploadFile(file, {
        bucketName,
        folder: folder || "lampiran",
        maxSizeMB: 10,
        acceptedTypes: [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ],
        prefix: "doc",
    });
}
