import { generateContent, generateMultiPlatformContent } from '@/lib/ai/gemini';
import { createClient } from '@/lib/supabase/server';
import { buildContentPrompt, type BusinessDNA } from '@/lib/ai/prompts/content-engine';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Load the AFRIMIND system prompt once at module level
let afrimindPrompt: string = '';
try {
  const promptPath = path.join(process.cwd(), 'src', 'lib', 'ai', 'prompts', 'AFRIMIND_SYSTEM_PROMPT.md');
  afrimindPrompt = fs.readFileSync(promptPath, 'utf-8');
} catch {
  console.warn('AFRIMIND_SYSTEM_PROMPT.md not found, using fallback prompt');
}

export async function POST(req: Request) {
  // Verify user is authenticated
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const {
    prompt,
    language = 'en',
    platform = 'linkedin',
    platforms,
    hookType,
    businessDescription,
    calendarDay,
    calendarMonth,
    multiPlatform = false,
  } = await req.json();

  // Build the system prompt using existing content-engine builder
  const businessDNA: BusinessDNA = {
    description: businessDescription || 'A growing African business',
    industry: 'general',
    targetAudience: 'African professionals and entrepreneurs',
  };

  const systemPrompt = buildContentPrompt({
    month: calendarMonth || 1,
    day: calendarDay || 1,
    businessDNA,
    language,
    platform,
    hookOverride: hookType,
    systemPromptBase: afrimindPrompt || undefined,
  });

  const userMessage = prompt || `Generate a ${platform} post for today's calendar theme. Language: ${language}.`;

  try {
    if (multiPlatform && platforms && platforms.length > 1) {
      const content = await generateMultiPlatformContent({
        systemPrompt,
        userMessage,
        platforms,
      });
      return NextResponse.json({ content, multiPlatform: true });
    }

    const content = await generateContent({
      systemPrompt,
      userMessage,
      language,
    });

    return NextResponse.json({ content });
  } catch (error) {
    console.error('AI generation error:', error);
    return NextResponse.json(
      { error: 'Generation failed. Please try again.' },
      { status: 500 }
    );
  }
}
