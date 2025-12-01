import fs from 'fs';
import path from 'path';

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

async function test() {
    console.log('Testing Backend Services...');

    // Dynamic import to ensure env vars are loaded first
    const { anonymizeResume } = await import('@/lib/gemini');
    const { extractTextFromPdf } = await import('@/lib/textExtractor');

    // 1. Test Gemini
    try {
        console.log('1. Testing Gemini Anonymization...');
        const dummyResume = "My name is John Doe. I live in New York. I know React and Node.js.";
        const result = await anonymizeResume(dummyResume);
        console.log('   Gemini Result:', JSON.stringify(result, null, 2));
        if (result.extractedSkills && result.extractedSkills.includes('React')) {
            console.log('   ✅ Gemini Test Passed');
        } else {
            console.error('   ❌ Gemini Test Failed: Skills not found');
        }
    } catch (error) {
        console.error('   ❌ Gemini Test Failed:', error);
    }

    // 2. Test PDF Extraction (Minimal PDF)
    try {
        console.log('\n2. Testing PDF Extraction...');
        // Minimal PDF 1.7
        const pdfContent = `%PDF-1.7
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length 44 >>
stream
BT
/F1 24 Tf
100 700 Td
(Hello World) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f
0000000010 00000 n
0000000060 00000 n
0000000117 00000 n
0000000258 00000 n
0000000345 00000 n
trailer
<< /Size 6 /Root 1 0 R >>
startxref
439
%%EOF`;

        const buffer = Buffer.from(pdfContent);
        const text = await extractTextFromPdf(buffer);
        console.log('   Extracted Text:', text.trim());

        if (text.includes('Hello World')) {
            console.log('   ✅ PDF Extraction Passed');
        } else {
            console.error('   ❌ PDF Extraction Failed: Text not found');
        }
    } catch (error) {
        console.error('   ❌ PDF Extraction Failed:', error);
    }
}

test();
