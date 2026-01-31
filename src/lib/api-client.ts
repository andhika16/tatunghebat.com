import type { ApiResponse, ApiSuccessResponse, ApiErrorResponse } from '@/src/types/api';

// ================================================================
// Configuration
// ================================================================

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

// ================================================================
// Custom Error Class
// ================================================================

export class ApiError extends Error {
    constructor(
        message: string,
        public status: number,
        public details?: any
    ) {
        super(message);
        this.name = 'ApiError';
    }
}

// ================================================================
// Helper Functions
// ================================================================

/**
 * Check if response is successful
 */
export function isSuccessResponse<T>(
    response: ApiResponse<T>
): response is ApiSuccessResponse<T> {
    return response.success === true;
}

/**
 * Check if response is error
 */
export function isErrorResponse(
    response: ApiResponse
): response is ApiErrorResponse {
    return response.success === false;
}

/**
 * Handle API response and throw error if needed
 */
async function handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type');

    // Handle non-JSON responses
    if (!contentType || !contentType.includes('application/json')) {
        if (!response.ok) {
            throw new ApiError(
                `HTTP error! status: ${response.status}`,
                response.status
            );
        }
        return response.text() as any;
    }

    try {
        const data: ApiResponse<T> = await response.json();

        // Check if response is successful
        if (isSuccessResponse(data)) {
            return data.data;
        }

        // Handle error response
        if (isErrorResponse(data)) {
            throw new ApiError(data.error, response.status, data.details);
        }

        // Fallback error
        throw new ApiError('Unknown error occurred', response.status);
    } catch (error: any) {
        if (error instanceof ApiError) {
            throw error;
        }
        throw new ApiError(`Failed to parse response: ${error.message}`, response.status);
    }
}

// ================================================================
// API Client Class
// ================================================================

class ApiClient {
    private baseURL: string;
    private defaultHeaders: HeadersInit;

    constructor(baseURL: string = API_BASE_URL) {
        this.baseURL = baseURL;
        this.defaultHeaders = {
            'Accept': 'application/json',
        };
    }

    /**
     * Set authorization token
     */
    setAuthToken(token: string | null) {
        if (token) {
            this.defaultHeaders = {
                ...this.defaultHeaders,
                'Authorization': `Bearer ${token}`,
            };
        } else {
            // Safely remove Authorization header without destructuring errors
            const headers = new Headers(this.defaultHeaders);
            headers.delete('Authorization');
            this.defaultHeaders = Object.fromEntries(headers.entries());
        }
    }

    /**
     * GET request
     */
    async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
        const url = new URL(`${this.baseURL}${endpoint}`);

        // Add query parameters
        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                if (value !== undefined && value !== null) {
                    url.searchParams.append(key, String(value));
                }
            });
        }

        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: this.defaultHeaders,
        });

        return handleResponse<T>(response);
    }

    /**
     * POST request with JSON body
     */
    async post<T>(endpoint: string, body: any): Promise<T> {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'POST',
            headers: {
                ...this.defaultHeaders,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        return handleResponse<T>(response);
    }

    /**
     * POST request with FormData (for file uploads)
     */
    async postFormData<T>(endpoint: string, formData: FormData): Promise<T> {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'POST',
            headers: this.defaultHeaders, // Don't set Content-Type, let browser handle it
            body: formData,
        });

        return handleResponse<T>(response);
    }

    /**
     * PUT request
     */
    async put<T>(endpoint: string, body: any): Promise<T> {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'PUT',
            headers: {
                ...this.defaultHeaders,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        return handleResponse<T>(response);
    }

    /**
     * PATCH request
     */
    async patch<T>(endpoint: string, body: any): Promise<T> {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'PATCH',
            headers: {
                ...this.defaultHeaders,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        });

        return handleResponse<T>(response);
    }

    /**
     * DELETE request
     */
    async delete<T>(endpoint: string): Promise<T> {
        const response = await fetch(`${this.baseURL}${endpoint}`, {
            method: 'DELETE',
            headers: this.defaultHeaders,
        });

        return handleResponse<T>(response);
    }
}

// ================================================================
// Export singleton instance
// ================================================================

export const apiClient = new ApiClient();

// ================================================================
// Utility function to create FormData from object
// ================================================================

export function createFormData(data: Record<string, any>): FormData {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            if (value instanceof File) {
                formData.append(key, value);
            } else if (typeof value === 'boolean') {
                formData.append(key, value.toString());
            } else {
                formData.append(key, String(value));
            }
        }
    });

    return formData;
}
