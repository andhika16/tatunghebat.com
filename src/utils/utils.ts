/**
 * Generate URL-friendly slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove non-word chars (except spaces and hyphens)
    .replace(/[\s_-]+/g, "-") // Replace spaces, underscores, and multiple hyphens with single hyphen
    .replace(/^-+|-+$/g, ""); // Remove leading and trailing hyphens
}

/**
 * Serialize object for JSON response (handles Date and BigInt)
 */
export const serialize = (obj: unknown): unknown =>
  JSON.parse(
    JSON.stringify(obj, (_key, value) => {
      if (typeof value === "bigint") {
        return value.toString();
      }
      if (value instanceof Date) {
        return value.toISOString();
      }
      return value;
    })
  );

/**
 * Sanitize user data by removing sensitive fields
 */
export function sanitizeUser<T extends Record<string, unknown>>(
  user: T,
  fieldsToRemove: string[] = ["password"]
): Omit<T, keyof typeof fieldsToRemove> {
  const sanitized = { ...user };
  fieldsToRemove.forEach((field) => {
    delete sanitized[field];
  });
  return sanitized;
}

/**
 * Generate a unique filename with timestamp
 */
export function generateUniqueFileName(originalName: string, prefix?: string): string {
  const ext = originalName.split(".").pop();
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  const prefixPart = prefix ? `${prefix}-` : "";
  return `${prefixPart}${timestamp}-${random}.${ext}`;
}

/**
 * Validate file type
 */
export function isValidFileType(file: File, acceptedTypes: string[]): boolean {
  return acceptedTypes.some((type) => {
    if (type.endsWith("/*")) {
      const baseType = type.split("/")[0];
      return file.type.startsWith(baseType);
    }
    return file.type === type;
  });
}

/**
 * Validate file size (in MB)
 */
export function isValidFileSize(file: File, maxSizeMB: number): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}
