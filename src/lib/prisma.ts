import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

function getDatabaseUrl(): string {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL environment variable is not set');
    // prisma+postgres:// is the local Prisma Postgres dev server format.
    // Extract the underlying postgres:// URL from the base64-encoded api_key.
    if (url.startsWith('prisma+postgres://')) {
        try {
            const apiKey = new URL(url).searchParams.get('api_key') ?? '';
            const decoded = JSON.parse(Buffer.from(apiKey, 'base64').toString());
            if (decoded.databaseUrl) return decoded.databaseUrl;
        } catch { /* fall through to returning the original URL */ }
    }
    return url;
}

function makePrisma() {
    const connectionString = getDatabaseUrl();
    // Neon requires SSL; local postgres does not. Add ssl only when not on localhost.
    const ssl = connectionString.includes('localhost') ? undefined : { rejectUnauthorized: false };
    const pool = new Pool({ connectionString, ssl });
    const adapter = new PrismaPg(pool);
    return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

export const prisma = globalForPrisma.prisma ?? makePrisma();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
