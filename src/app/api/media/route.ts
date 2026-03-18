import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { readdirSync } from 'fs';
import { join } from 'path';

// Scan public/images/ folder for local image/video files
function getLocalImages() {
    try {
        const imagesDir = join(process.cwd(), 'public', 'images');
        const files = readdirSync(imagesDir);
        const supportedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.webm'];

        return files
            .filter(f => {
                const ext = f.toLowerCase().slice(f.lastIndexOf('.'));
                return supportedExts.includes(ext);
            })
            .map((file, index) => {
                const ext = file.toLowerCase().slice(file.lastIndexOf('.'));
                const isVideo = ['.mp4', '.webm'].includes(ext);
                // Create a readable caption from filename
                const caption = file
                    .replace(/\.[^.]+$/, '')
                    .replace(/IMG[-_]\d+[-_]WA\d+/gi, '')
                    .replace(/IMG_\d+/gi, '')
                    .replace(/WhatsApp (Image|Video) /gi, '')
                    .replace(/\d{4}-\d{2}-\d{2} at \d{2}\.\d{2}\.\d{2}/g, '')
                    .replace(/[_-]+/g, ' ')
                    .replace(/\(\d+\)/g, '')
                    .replace(/\s*(copy)\s*/gi, '')
                    .trim();

                return {
                    id: `local-${index}`,
                    url: `/images/${encodeURIComponent(file)}`,
                    type: isVideo ? 'video' : 'image',
                    caption: caption || null,
                    order: index,
                    sectionId: null,
                    createdAt: new Date().toISOString(),
                    _isLocal: true,
                };
            });
    } catch {
        return [];
    }
}

export async function GET() {
    try {
        const dbMedia = await prisma.media.findMany({ orderBy: { order: 'asc' } });

        // If database has media entries, return only those (admin has curated content)
        if (dbMedia.length > 0) {
            return NextResponse.json(dbMedia);
        }

        // Otherwise, auto-load from public/images/ folder as fallback
        const localImages = getLocalImages();
        return NextResponse.json(localImages);
    } catch {
        // Even if DB fails, try to serve local images
        try {
            const localImages = getLocalImages();
            if (localImages.length > 0) {
                return NextResponse.json(localImages);
            }
        } catch { /* ignore */ }
        return NextResponse.json({ error: 'Failed to fetch media' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { url, type, caption, order } = body;
        const item = await prisma.media.create({
            data: { url, type: type || 'image', caption: caption || '', order: order || 0 },
        });
        return NextResponse.json(item, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to create media' }, { status: 500 });
    }
}
