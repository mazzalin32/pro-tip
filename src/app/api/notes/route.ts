import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const notes = await prisma.note.findMany({ orderBy: { date: 'desc' } });
        return NextResponse.json(notes);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { from, content } = body;
        const note = await prisma.note.create({ data: { from, content } });
        return NextResponse.json(note, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
    }
}
