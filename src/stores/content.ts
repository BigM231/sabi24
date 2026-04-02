import { create } from 'zustand';

export interface BusinessDNA {
  id?: string;
  businessName: string;
  description: string;
  contentPillars: string[];
  targetAudience: string;
  tone: string;
  platforms: string[];
}

export interface Post {
  id: string;
  calendarDay: number;
  calendarMonth: number;
  hookType: string;
  platform: string;
  language: string;
  content: string;
  status: 'draft' | 'posted' | 'skipped';
  userRating?: number;
  createdAt: string;
}

export interface GenerateParams {
  prompt?: string;
  platform: string;
  language: string;
  hookType?: string;
  calendarDay?: number;
  calendarMonth?: number;
}

interface ContentState {
  // Business DNA
  businessDNA: BusinessDNA | null;
  hasLoadedDNA: boolean;

  // Generated posts
  posts: Post[];
  currentDayPost: Post | null;

  // Calendar progress
  currentMonth: number;
  currentDay: number;
  completedDays: number[];

  // Generation state
  isGenerating: boolean;
  lastGeneratedContent: string;
  lastGeneratedPlatform: string;

  // Actions
  setBusinessDNA: (dna: BusinessDNA) => void;
  setPosts: (posts: Post[]) => void;
  setCurrentDay: (day: number) => void;
  setCurrentMonth: (month: number) => void;
  addPost: (post: Post) => void;
  updatePost: (id: string, data: Partial<Post>) => void;
  markDayComplete: (day: number, month: number) => void;
  setGenerating: (isGenerating: boolean) => void;
  setLastGenerated: (content: string, platform: string) => void;
  getPostsForDay: (day: number, month: number) => Post[];
  getCompletedDaysForMonth: (month: number) => number[];
  getPostingStreak: () => number;
}

export const useContentStore = create<ContentState>((set, get) => ({
  businessDNA: null,
  hasLoadedDNA: false,
  posts: [],
  currentDayPost: null,
  currentMonth: 1,
  currentDay: 1,
  completedDays: [],
  isGenerating: false,
  lastGeneratedContent: '',
  lastGeneratedPlatform: '',

  setBusinessDNA: (dna) => set({ businessDNA: dna, hasLoadedDNA: true }),

  setPosts: (posts) => set({ posts }),

  setCurrentDay: (day) => set({ currentDay: day }),
  setCurrentMonth: (month) => set({ currentMonth: month }),

  addPost: (post) => {
    const posts = [post, ...get().posts];
    set({ posts, currentDayPost: post });
  },

  updatePost: (id, data) => {
    const posts = get().posts.map(p =>
      p.id === id ? { ...p, ...data } : p
    );
    set({ posts });
  },

  markDayComplete: (day, month) => {
    const existingPosts = get().posts.filter(p => p.calendarDay === day && p.calendarMonth === month);
    if (existingPosts.length > 0) {
      const updated = get().posts.map(p =>
        p.calendarDay === day && p.calendarMonth === month && p.status === 'draft'
          ? { ...p, status: 'posted' as const }
          : p
      );
      set({ posts: updated });
    }
  },

  setGenerating: (isGenerating) => set({ isGenerating }),

  setLastGenerated: (content, platform) =>
    set({ lastGeneratedContent: content, lastGeneratedPlatform: platform }),

  getPostsForDay: (day, month) => {
    return get().posts.filter(p => p.calendarDay === day && p.calendarMonth === month);
  },

  getCompletedDaysForMonth: (month) => {
    const posts = get().posts.filter(
      p => p.calendarMonth === month && p.status === 'posted'
    );
    return [...new Set(posts.map(p => p.calendarDay))];
  },

  getPostingStreak: () => {
    const posts = get().posts.filter(p => p.status === 'posted');
    if (posts.length === 0) return 0;

    // Sort by creation date descending
    const sorted = [...posts].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    let streak = 1;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastPostDate = new Date(sorted[0].createdAt);
    lastPostDate.setHours(0, 0, 0, 0);

    // If last post wasn't today or yesterday, streak is 0
    const diffFromToday = Math.floor((today.getTime() - lastPostDate.getTime()) / 86400000);
    if (diffFromToday > 1) return 0;

    for (let i = 1; i < sorted.length; i++) {
      const curr = new Date(sorted[i].createdAt);
      curr.setHours(0, 0, 0, 0);
      const prev = new Date(sorted[i - 1].createdAt);
      prev.setHours(0, 0, 0, 0);

      const diff = Math.floor((prev.getTime() - curr.getTime()) / 86400000);
      if (diff === 1) {
        streak++;
      } else if (diff > 1) {
        break;
      }
      // diff === 0 means same day, continue
    }

    return streak;
  },
}));
