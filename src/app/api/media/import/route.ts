import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Static list of images bundled in public/images/
const BUNDLED_IMAGES = [
    '1.PNG', '2.jpeg', '2 - Copy.jpeg', '3.jpeg', '4 - Copy.PNG',
    '5.webp', '6.jpg', '7.jpg', '9.jpg', 'WhatsApp Image 2026-03-01 at 14.18.31.jpeg',
];

// POST /api/media/import — Import all bundled images into the database
export async function POST() {
    try {
        const supportedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.webm'];

        const imageFiles = BUNDLED_IMAGES.filter(f => {
            const ext = f.toLowerCase().slice(f.lastIndexOf('.'));
            return supportedExts.includes(ext);
        });

        if (imageFiles.length === 0) {
            return NextResponse.json({ message: 'No supported images found', imported: 0 });
        }

        // Check which images are already in the DB to avoid duplicates
        const existingMedia = await prisma.media.findMany({
            select: { url: true },
        });
        const existingUrls = new Set(existingMedia.map(m => m.url));

        const newItems = [];
        let order = existingMedia.length;

        for (const file of imageFiles) {
            const url = `/images/${encodeURIComponent(file)}`;
            if (existingUrls.has(url)) continue; // Skip duplicates

            const ext = file.toLowerCase().slice(file.lastIndexOf('.'));
            const isVideo = ['.mp4', '.webm'].includes(ext);

            newItems.push({
                url,
                type: isVideo ? 'video' : 'image',
                caption: '',
                order: order++,
            });
        }

        if (newItems.length === 0) {
            return NextResponse.json({ message: 'All images already imported', imported: 0 });
        }

        // Batch create all new media entries
        const result = await prisma.media.createMany({ data: newItems });

        return NextResponse.json({
            message: `Successfully imported ${result.count} items`,
            imported: result.count,
        });
    } catch (error) {
        console.error('Import error:', error);
        return NextResponse.json({ error: 'Failed to import images' }, { status: 500 });
    }
}
