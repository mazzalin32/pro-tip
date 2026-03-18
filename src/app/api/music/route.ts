import { NextResponse } from 'next/server';

// Static track list — add filenames here if you place music files in public/music/
const TRACKS: { title: string; artist: string; src: string }[] = [];

export async function GET() {
    return NextResponse.json({ tracks: TRACKS });
}
