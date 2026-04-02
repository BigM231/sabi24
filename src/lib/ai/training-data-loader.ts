import trainingData from './data/training-data.json';

interface DayData {
  day: number;
  weekday: string;
  theme: string;
  instructions: string[];
  sample_cta: string;
  hook_type_suggested?: string;
  content_pillar?: string;
  goal?: string;
}

export function getDayData(month: number, day: number): DayData | null {
  try {
    const monthData = trainingData.months[month - 1];
    if (!monthData) return null;
    
    for (const week of monthData.weeks) {
      for (const d of week.days) {
        if (d.day === day) return d as DayData;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function getWeekTheme(month: number, weekNumber: number): string {
  try {
    const monthData = trainingData.months[month - 1];
    return monthData?.weeks[weekNumber - 1]?.theme || 'Foundation & Authority';
  } catch {
    return 'Foundation & Authority';
  }
}

export function getMonthTitle(month: number): string {
  try {
    return trainingData.months[month - 1]?.title || 'Foundation';
  } catch {
    return 'Foundation';
  }
}

export function getHookTemplate(hookType: string) {
  // @ts-expect-error JSON object indexing might complain without strict typing, but it's safe here
  return trainingData.hook_templates?.[hookType] || null;
}

export function getAllHookTemplates() {
  return trainingData.hook_templates || {};
}
