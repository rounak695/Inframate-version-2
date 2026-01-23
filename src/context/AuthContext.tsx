'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (role: UserRole) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Hydrate from localStorage on mount
        const storedUser = localStorage.getItem('inframate_user');
        if (storedUser) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (role: UserRole) => {
        setIsLoading(true);
        // MOCK LOGIN LOGIC (Simulating real backend response)
        // In real app, this would call ApiClient.post('/auth/login', credentials)
        await new Promise(resolve => setTimeout(resolve, 600));

        const mockUser: User = {
            id: 'demo-user-123',
            name: role === 'student' ? 'Demo Student' :
                role === 'staff' ? 'Demo Staff' :
                    role === 'admin' ? 'Demo Admin' : 'Super Admin',
            email: `demo.${role}@inframate.com`,
            role: role,
            campusId: 'campus-mns'
        };

        setUser(mockUser);
        localStorage.setItem('inframate_user', JSON.stringify(mockUser));
        setIsLoading(false);

        // Redirect based on role
        if (role === 'super-admin') router.push('/command-center');
        else if (role === 'admin') router.push('/admin/dashboard');
        else if (role === 'student') router.push('/student-issue-tracking-dashboard');
        else if (role === 'staff') router.push('/staff-mobile-task-management-interface');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('inframate_user');
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            login,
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
