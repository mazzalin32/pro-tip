import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const favorites = await prisma.favorite.findMany({ orderBy: { createdAt: 'asc' } });
        return NextResponse.json(favorites);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch favorites' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const favorite = await prisma.favorite.create({ data: body });
        return NextResponse.json(favorite, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create favorite' }, { status: 500 });
    }
}
