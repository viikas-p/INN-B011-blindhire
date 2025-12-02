import { NextResponse } from 'next/server';
import { extractTextFromFile } from '@/lib/textExtractor';
import { anonymizeResume } from '@/lib/gemini';

export async function POST(request: Request) {
    try {
        const { fileUrl, mimeType } = await request.json();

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

        // Anonymize using Gemini
        const result = await anonymizeResume(text);

        return NextResponse.json({
            skills: result.extractedSkills,
            experience_level: result.experienceLevel || 'Not specified',
            blind_resume_md: result.blindResumeMarkdown
        });

    } catch (error: any) {
        console.error('Error parsing resume:', error);
        return NextResponse.json({ error: error.message || 'Failed to parse resume' }, { status: 500 });
    }
}
