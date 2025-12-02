import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from "@google/genai";
import { createClient } from '@/lib/supabase/server';

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function POST(req: NextRequest) {
    try {
        const { skill, difficulty } = await req.json();
        const supabase = await createClient();

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        if (!apiKey) {
            return NextResponse.json({ error: 'GEMINI_API_KEY not set' }, { status: 500 });
        }

        const prompt = `
            Generate a single technical interview question or coding challenge for the skill: "${skill}".
            Difficulty level: ${difficulty}.
            
            Return ONLY the question text. Do not include "Question:" or any other labels.
            If it's a coding challenge, provide the problem statement and requirements.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        const question = response.text?.trim();

        if (!question) {
            throw new Error('Failed to generate question');
        }

        // Save draft assessment to DB
        const { data, error } = await supabase
            .from('assessments')
            .insert({
                candidate_id: user.id,
                skill_name: skill,
                difficulty: difficulty,
                question: question,
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json(data);

    } catch (error: any) {
        console.error('Error generating assessment:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
