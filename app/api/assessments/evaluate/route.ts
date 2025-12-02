import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from "@google/genai";
import { createClient } from '@/lib/supabase/server';

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function POST(req: NextRequest) {
    try {
        const { assessmentId, answer } = await req.json();
        const supabase = await createClient();

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Fetch the original question
        const { data: assessment, error: fetchError } = await supabase
            .from('assessments')
            .select('*')
            .eq('id', assessmentId)
            .single();

        if (fetchError || !assessment) {
            return NextResponse.json({ error: 'Assessment not found' }, { status: 404 });
        }

        if (!apiKey) {
            return NextResponse.json({ error: 'GEMINI_API_KEY not set' }, { status: 500 });
        }

        const prompt = `
            You are a technical interviewer.
            Question: "${assessment.question}"
            Candidate's Answer: "${answer}"

            Evaluate the answer.
            1. Assign a score from 0 to 100.
            2. Provide brief, constructive feedback.

            Return the result in JSON format:
            {
                "score": number,
                "feedback": "string"
            }
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        const text = response.text?.replace(/```json/g, "").replace(/```/g, "").trim();

        let result;
        try {
            result = JSON.parse(text || '{}');
        } catch (e) {
            throw new Error('Failed to parse AI response');
        }

        // Update DB
        const { error: updateError } = await supabase
            .from('assessments')
            .update({
                user_answer: answer,
                score: result.score,
                feedback: result.feedback
            })
            .eq('id', assessmentId);

        if (updateError) throw updateError;

        return NextResponse.json(result);

    } catch (error: any) {
        console.error('Error evaluating assessment:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
