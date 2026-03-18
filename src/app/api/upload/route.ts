import { NextResponse } from 'next/server';

export async function POST() {
    // File system uploads are not supported in this deployment.
    // To enable uploads, integrate a cloud storage provider such as Cloudinary or AWS S3.
    return NextResponse.json(
        { error: 'File uploads are not available in this deployment. Use the image import feature instead.' },
        { status: 501 }
    );
}
