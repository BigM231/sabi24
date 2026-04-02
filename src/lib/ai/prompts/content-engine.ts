import { getDayData, getHookTemplate } from '../training-data-loader';

// Import raw markdown as a string (requires raw-loader or similar if using webpack, 
// but in Next.js we can just use fs if server-side, or we export it as a string).
// Since we copied the MD file, we could read it with fs.readFileSync or we could just
// use a ts wrapper. Let's assume we can fetch it or it's a server component.
// For now, let's keep it simple by making a function that accepts the system prompt as a string.

export interface BusinessDNA {
  description: string;
  industry: string;
  contentPillars?: string[];
  targetAudience: string;
}

export function buildContentPrompt(params: {
  month: number;
  day: number;
  businessDNA: BusinessDNA;
  language: string;
  platform: string;
  hookOverride?: string;
  systemPromptBase?: string; // We can pass the full Afrimind MD content here
}) {
  const dayData = getDayData(params.month, params.day);
  const hook = getHookTemplate(params.hookOverride || dayData?.hook_type_suggested || 'vulnerable');
  
  return `
${params.systemPromptBase || 'You are Sabi24s content engine. Generate a social media post for this business.'}

---

TODAY'S CALENDAR (Day ${params.day} of 21, Month ${params.month}):
Theme: ${dayData?.theme || 'Share your expertise'}
Instructions: ${JSON.stringify(dayData?.instructions || [])}
Goal: ${dayData?.goal || 'engagement'}

HOOK TO USE:
Type: ${hook?.name || 'The Vulnerable Opener'}
Formula: ${hook?.formula || 'Share a personal challenge and the lesson learned.'}

BUSINESS CONTEXT:
${params.businessDNA.description}
Industry: ${params.businessDNA.industry}
Pillars: ${params.businessDNA.contentPillars?.join(', ')}
Audience: ${params.businessDNA.targetAudience}

GENERATE IN: ${params.language}
PLATFORM: ${params.platform}

RULES:
- Conversational tone, NOT authoritative
- One sentence per line for LinkedIn
- Clear CTA at the end (sample: "${dayData?.sample_cta || 'What do you think?'}")
- Cut the fluff
- Sound like the business owner, not a robot
- Culturally localized for the language (use local idioms, references, currency)
  `.trim();
}
