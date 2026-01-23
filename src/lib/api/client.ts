import { ApiResponse } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api'; // Default to Next.js API routes or proxy

export class ApiClient {
    private static async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
        const url = `${BASE_URL}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        try {
            // Simulate network delay for "mock" feel during dev if needed, 
            // but in production this is direct.
            // await new Promise(resolve => setTimeout(resolve, 800));

            const response = await fetch(url, { ...options, headers });

            // Handle HTTP errors
            if (!response.ok) {
                return {
                    data: null as T,
                    error: `HTTP Error: ${response.status} ${response.statusText}`,
                    status: response.status
                };
            }

            const data = await response.json();
            return {
                data,
                status: response.status
            };

        } catch (error: unknown) {
            console.error('API Request Failed:', error);
            const errorMessage = error instanceof Error ? error.message : 'Network request failed';
            return {
                data: null as T,
                error: errorMessage,
                status: 500
            };
        }
    }

    static async get<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { method: 'GET' });
    }

    static async post<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(body)
        });
    }

    static async put<T>(endpoint: string, body: unknown): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body)
        });
    }

    static async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
        return this.request<T>(endpoint, { method: 'DELETE' });
    }
}
