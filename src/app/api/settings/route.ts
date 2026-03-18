import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const DEFAULT_SETTINGS = {
    id: 'global',
    countdownDate: new Date('2026-03-06T00:00:00'),
    activeTheme: 'beige',
    siteTitle: 'Agasaro',
    herName: 'Agasaro',
    heroSubtext: 'This little universe was built just for you.',
    giftMessage: 'You are the most beautiful chapter in a story I never want to end.',
    isBirthdayMode: true,
    showMemories: true,
    showFavorites: true,
    showNotes: true,
    showGift: true,
};

export async function GET() {
    try {
        let settings = await prisma.siteSetting.findUnique({ where: { id: 'global' } });
        if (!settings) {
            settings = await prisma.siteSetting.create({ data: DEFAULT_SETTINGS });
        }
        return NextResponse.json(settings);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const body = await req.json();
        if (body.countdownDate) body.countdownDate = new Date(body.countdownDate);
        const settings = await prisma.siteSetting.upsert({
            where: { id: 'global' },
            update: body,
            create: { ...DEFAULT_SETTINGS, ...body },
        });
        return NextResponse.json(settings);
    } catch {
        return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
    }
}
