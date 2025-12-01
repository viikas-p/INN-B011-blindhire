import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { fileUrl } = await request.json();

        if (!fileUrl) {
            return NextResponse.json({ error: 'No file URL provided' }, { status: 400 });
        }

        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Mock AI response based on filename or random
        // In a real app, this would call Gemini/OpenAI
        const mockSkills = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'];
        const mockExperience = '3+ Years';
        const mockBlindResume = `
# Candidate Profile

## Professional Summary
Experienced Full Stack Developer with a strong background in building scalable web applications. Proven track record of delivering high-quality code and collaborating effectively in cross-functional teams.

## Skills
- **Frontend:** React, Next.js, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, PostgreSQL, Supabase
- **Tools:** Git, Docker, AWS

## Experience
**Senior Software Engineer** | Tech Corp | 2021 - Present
- Led the development of a core product feature, increasing user engagement by 20%.
- Mentored junior developers and established code quality standards.

**Software Developer** | Startup Inc | 2019 - 2021
- Developed and maintained multiple client-facing applications.
- Collaborated with design and product teams to implement new features.

## Education
**Bachelor of Science in Computer Science**
[University Name Redacted]
`;

        return NextResponse.json({
            skills: mockSkills,
            experience_level: mockExperience,
            blind_resume_md: mockBlindResume
        });

    } catch (error) {
        console.error('Error parsing resume:', error);
        return NextResponse.json({ error: 'Failed to parse resume' }, { status: 500 });
    }
}
