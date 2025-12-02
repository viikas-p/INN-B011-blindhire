import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

export async function anonymizeResume(resumeText: string) {
    if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not set");
    }

    const prompt = `
    You are an expert resume anonymizer. Your task is to take the following resume text and create a "Blind Resume".
    
    1. **Remove Personal Identifiers**: Remove name, gender, college name (replace with "Top Tier University" or just "University"), location (keep only country/major city if relevant for visa, otherwise remove), contact info (email, phone, linkedin), religion, caste, and any other direct PII.
    2. **Extract Skills**: Identify all technical and soft skills.
    3. **Determine Experience**: Estimate the experience level (e.g., "Junior", "Mid-Level", "Senior", "5+ Years") based on the work history.
    4. **Format**: Return the result in a JSON format with three fields:
       - \`blindResumeMarkdown\`: The anonymized resume formatted in clean, professional Markdown. Use headers, bullet points, and bold text for readability.
       - \`extractedSkills\`: An array of strings listing the extracted skills.
       - \`experienceLevel\`: A string representing the estimated experience level.

    Resume Text:
    ${resumeText}
    
    Return ONLY the JSON.
  `;

    const response = await ai.models.generateContent({
        model: "gemini-1.5-flash-002",
        contents: prompt,
    });

    const text = response.text;

    if (!text) {
        throw new Error("Empty response from AI");
    }

    // Clean up potential markdown code blocks in the response
    const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
        return JSON.parse(cleanText);
    } catch (e) {
        console.error("Failed to parse Gemini response", e);
        throw new Error("Failed to parse AI response");
    }
}
