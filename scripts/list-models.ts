import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from "@google/genai";

// Load .env.local
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
    const envConfig = fs.readFileSync(envPath, 'utf8');
    envConfig.split('\n').forEach(line => {
        const [key, value] = line.split('=');
        if (key && value) {
            process.env[key.trim()] = value.trim();
        }
    });
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function list() {
    try {
        console.log('Listing models...');
        const response = await ai.models.list();
        console.log('Available models:', JSON.stringify(response, null, 2));
    } catch (error) {
        console.error('Failed to list models:', error);
    }
}

list();
