import { useState } from 'react';

interface UseSubmitOptions<T, R> {
    onSuccess?: (response: R) => void;
    onError?: (error: string) => void;
}

export function useSubmit<T, R>(
    submitFn: (data: T) => Promise<{ data: R; error?: string }>,
    options: UseSubmitOptions<T, R> = {}
) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const submit = async (data: T) => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const result = await submitFn(data);

            if (result.error) {
                setError(result.error);
                if (options.onError) options.onError(result.error);
            } else {
                setSuccess(true);
                if (options.onSuccess) options.onSuccess(result.data);
            }
        } catch (err: any) {
            const msg = err.message || 'An unexpected error occurred';
            setError(msg);
            if (options.onError) options.onError(msg);
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setLoading(false);
        setError(null);
        setSuccess(false);
    };

    return { submit, loading, error, success, reset };
}
