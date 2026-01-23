import { useState, useEffect, useCallback } from 'react';
import { ApiClient } from '@/lib/api/client';

interface UseFetchOptions<T> {
    immediate?: boolean;
    mockData?: T; // For transitioning from hardcoded data
    mockDelay?: number;
}

interface UseFetchResult<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
    setData: (data: T) => void;
}

export function useFetch<T>(endpoint: string, options: UseFetchOptions<T> = {}): UseFetchResult<T> {
    const { immediate = true, mockData, mockDelay = 800 } = options;

    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(!!immediate);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);

        // PRODUCTIONIZATION STEP:
        // If mockData is provided, we simulate an API call returning that data.
        // This allows us to "API-ify" components even before the real backend endpoint exists.
        if (mockData) {
            setTimeout(() => {
                setData(mockData);
                setLoading(false);
            }, mockDelay);
            return;
        }

        try {
            const response = await ApiClient.get<T>(endpoint);
            if (response.error) {
                setError(response.error);
            } else {
                setData(response.data);
            }
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
            setError(errorMessage);
        } finally {
            if (!mockData) setLoading(false);
        }
    }, [endpoint, mockData, mockDelay]);

    useEffect(() => {
        if (immediate) {
            fetchData();
        }
    }, [fetchData, immediate]);

    return { data, loading, error, refetch: fetchData, setData };
}
