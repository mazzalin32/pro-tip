import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Admin Login',
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials) {
                // Simple admin check — in production, hash passwords with bcrypt
                const adminEmail = process.env.ADMIN_EMAIL || 'admin@agasaro.com';
                const adminPassword = process.env.ADMIN_PASSWORD || 'agasaro2026';

                if (
                    credentials?.email === adminEmail &&
                    credentials?.password === adminPassword
                ) {
                    return { id: '1', email: adminEmail, name: 'Admin' };
                }
                return null;
            },
        }),
    ],
    session: { strategy: 'jwt' },
    pages: {
        signIn: '/admin/login',
    },
    secret: process.env.NEXTAUTH_SECRET || 'agasaro-birthday-secret-key-2026',
};
