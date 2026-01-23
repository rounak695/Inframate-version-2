import type { Metadata } from 'next';
import LoginForm from './components/LoginForm';

export const metadata: Metadata = {
    title: 'Login - Inframate',
    description: 'Sign in to Inframate.',
};

export default function LoginPage() {
    return <LoginForm />;
}
