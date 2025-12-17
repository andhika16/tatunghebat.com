import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Standard error response interface
 */
export interface ErrorResponse {
  success: false;
  error: string;
  details?: unknown;
  timestamp: string;
}

/**
 * Standard success response interface
 */
export interface SuccessResponse<T = unknown> {
  success: true;
  data: T;
  message?: string;
  timestamp: string;
}

/**
 * Centralized error handler for API routes
 */
export function handleApiError(error: unknown): NextResponse<ErrorResponse> {
  const timestamp = new Date().toISOString();

  // Zod validation errors
  if (error instanceof z.ZodError) {
    const errorMessages = error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join(", ");

    return NextResponse.json(
      {
        success: false,
        error: `Validasi gagal: ${errorMessages}`,
        details: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
        timestamp,
      },
      { status: 400 }
    );
  }

  // Custom application errors
  if (error instanceof Error) {
    // Database unique constraint errors
    if (error.message.includes("Unique constraint")) {
      return NextResponse.json(
        {
          success: false,
          error: "Data sudah ada dalam database",
          details: error.message,
          timestamp,
        },
        { status: 409 }
      );
    }

    // Not found errors
    if (error.message.includes("tidak ditemukan") || error.message.includes("not found")) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          timestamp,
        },
        { status: 404 }
      );
    }

    // Authentication errors
    if (
      error.message.includes("tidak valid") ||
      error.message.includes("salah") ||
      error.message.includes("unauthorized")
    ) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
          timestamp,
        },
        { status: 401 }
      );
    }

    // Generic error with message
    return NextResponse.json(
      {
        success: false,
        error: error.message,
        timestamp,
      },
      { status: 500 }
    );
  }

  // Unknown errors
  return NextResponse.json(
    {
      success: false,
      error: "Terjadi kesalahan pada server",
      timestamp,
    },
    { status: 500 }
  );
}

/**
 * Create a success response
 */
export function createSuccessResponse<T>(
  data: T,
  message?: string,
  status: number = 200
): NextResponse<SuccessResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
    },
    { status }
  );
}
