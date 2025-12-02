const { GoogleGenerativeAI } = require("@google/generative-ai");

// Polyfill for fetch if needed (Node 18+ has it native)
// const fetch = require('node-fetch'); 

async function listModels() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("GEMINI_API_KEY is not set");
        return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        // There isn't a direct "listModels" in the high-level SDK easily accessible without looking up docs, 
        // but we can try to generate content to see if the model works.

        console.log("Testing gemini-1.5-flash...");
        const result = await model.generateContent("Hello");
        console.log("Success! Response:", result.response.text());

        console.log("\nTesting gemini-1.5-flash-002...");
        const model2 = genAI.getGenerativeModel({ model: "gemini-1.5-flash-002" });
        const result2 = await model2.generateContent("Hello");
        console.log("Success! Response:", result2.response.text());

    } catch (error) {
        console.error("Error:", error.message);
    }
}

listModels();
