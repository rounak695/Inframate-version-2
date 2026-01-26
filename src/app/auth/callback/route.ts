import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { type NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getURL } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    // if "next" is in param, use it as the redirect URL
    const next = searchParams.get('next') ?? '/';

    // Resolve the clean base URL using our helper
    const baseUrl = getURL();

    if (code) {
        const cookieStore = await cookies();
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    get(name: string) {
                        return cookieStore.get(name)?.value;
                    },
                    set(name: string, value: string, options: CookieOptions) {
                        cookieStore.set({ name, value, ...options });
                    },
                    remove(name: string, options: CookieOptions) {
                        cookieStore.delete({ name, ...options });
                    },
                },
            }
        );

        try {
            const { error } = await supabase.auth.exchangeCodeForSession(code);
            if (!error) {
                // Fetch user role to determine redirection
                const { data: { user } } = await supabase.auth.getUser();

                if (user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', user.id)
                        .single();

                    const role = profile?.role;

                    // Verified Directory-based Redirects
                    if (role === 'admin') {
                        return NextResponse.redirect(`${baseUrl}dashboard`);
                    } else if (role === 'staff') {
                        return NextResponse.redirect(`${baseUrl}staff-mobile-task-management-interface`);
                    } else if (role === 'student') {
                        // Mobile-First Student Portal
                        return NextResponse.redirect(`${baseUrl}student-issue-tracking-dashboard`);
                    } else if (role === 'super-admin') {
                        return NextResponse.redirect(`${baseUrl}command-center`);
                    }
                }

                // Handle the 'next' param safely (remove leading slash if present to avoid double slash)
                const targetPath = next.startsWith('/') ? next.slice(1) : next;
                return NextResponse.redirect(`${baseUrl}${targetPath}`);
            }
        } catch (err) {
            console.error('Auth Callback Error:', err);
            // Fall through to error page
        }
    }

    // return the user to an error page with instructions
    return NextResponse.redirect(`${baseUrl}auth/auth-code-error`);
}
