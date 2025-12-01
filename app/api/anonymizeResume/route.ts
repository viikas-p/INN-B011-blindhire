import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromFile } from '@/lib/textExtractor';
import { anonymizeResume } from '@/lib/gemini';

export async function POST(req: NextRequest) {
    try {
        const { fileUrl, mimeType } = await req.json();

        if (!fileUrl || !mimeType) {
            return NextResponse.json({ error: 'Missing fileUrl or mimeType' }, { status: 400 });
        }

        // Download the file
        const response = await fetch(fileUrl);
        if (!response.ok) {
            return NextResponse.json({ error: 'Failed to download file' }, { status: 500 });
        }

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Extract text
        const text = await extractTextFromFile(buffer, mimeType);

        // Anonymize
        const result = await anonymizeResume(text);

        return NextResponse.json(result);
    } catch (error: any) {
        console.error('Error processing resume:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
