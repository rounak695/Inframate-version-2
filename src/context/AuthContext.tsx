'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { User as SupabaseUser, AuthChangeEvent, Session, AuthError } from '@supabase/supabase-js';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    loginWithOtp: (email: string) => Promise<{ error: AuthError | null }>;
    loginWithGoogle: () => Promise<{ error: AuthError | null }>;
    logout: () => Promise<void>;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const supabase = createClient();

    useEffect(() => {
        const fetchProfile = async (sessionUser: SupabaseUser) => {
            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', sessionUser.id)
                    .single();

                if (data) {
                    const appUser: User = {
                        id: data.id,
                        name: data.name,
                        email: data.email,
                        role: data.role as UserRole,
                        campusId: data.campus_id,
                        avatar: data.avatar
                    };
                    setUser(appUser);
                } else {
                    console.warn('No profile found for user', sessionUser.id);
                }
            } catch (error) {
                console.error('Error fetching profile:', error);
            }
        };

        const initializeAuth = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session?.user) {
                await fetchProfile(session.user);
            }
            setIsLoading(false);

            const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: AuthChangeEvent, session: Session | null) => {
                if (session?.user) {
                    await fetchProfile(session.user);
                } else {
                    setUser(null);
                }
                setIsLoading(false);
            });

            return () => {
                subscription.unsubscribe();
            };
        };

        initializeAuth();
    }, []); // supabase is stable, router is stable

    const loginWithOtp = async (email: string) => {
        setIsLoading(true);
        const { error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        setIsLoading(false);
        return { error };
    };

    const loginWithGoogle = async () => {
        setIsLoading(true);
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
        // User will be redirected, so loading state might persist until unmount
        // setIsLoading(false); // Optional, depending on UX pref
        return { error };
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            loginWithOtp,
            loginWithGoogle,
            logout,
            isAuthenticated: !!user
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
