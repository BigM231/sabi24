import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateContent(params: {
  systemPrompt: string;
  userMessage: string;
  language?: string;
}) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const result = await model.generateContent({
    contents: [
      {
        role: 'user',
        parts: [{ text: `${params.systemPrompt}\n\n---\n\nUser request: ${params.userMessage}` }],
      },
    ],
    generationConfig: {
      temperature: 0.8,
      maxOutputTokens: 1024,
    },
  });

  return result.response.text();
}

export async function generateMultiPlatformContent(params: {
  systemPrompt: string;
  userMessage: string;
  platforms: string[];
}) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const platformInstructions = params.platforms.map(p => {
    switch (p) {
      case 'whatsapp': return '📱 WhatsApp Status: Short, punchy, emoji-heavy, max 200 words';
      case 'instagram': return '📸 Instagram: Caption with line breaks + 5-10 relevant hashtags + CTA';
      case 'facebook': return '📘 Facebook: Medium length, conversational community tone, end with question';
      case 'linkedin': return '💼 LinkedIn: Professional but warm, longer form, insight-driven, one sentence per line, CTA question';
      case 'twitter': return '🐦 X/Twitter: Bold statement, max 280 chars, punch hard';
      case 'tiktok': return '🎵 TikTok: 30-60 second video script with hook in first 3 seconds, body, CTA';
      default: return '';
    }
  }).filter(Boolean).join('\n');

  const prompt = `${params.systemPrompt}\n\n---\n\nUser request: ${params.userMessage}\n\nGenerate SEPARATE versions of this post adapted for EACH of the following platforms. Label each section clearly with the platform name:\n\n${platformInstructions}\n\nReturn each platform version with a clear "--- PLATFORM_NAME ---" separator.`;

  const result = await model.generateContent({
    contents: [
      { role: 'user', parts: [{ text: prompt }] },
    ],
    generationConfig: {
      temperature: 0.8,
      maxOutputTokens: 2048,
    },
  });

  return result.response.text();
}
