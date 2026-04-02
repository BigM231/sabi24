"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useContentStore, type Post } from "@/stores/content";
import { createClient } from "@/lib/supabase/client";
import { offlineStore } from "@/lib/offline/store";
import { getDayData } from "@/lib/ai/training-data-loader";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Sparkles, Copy, Share2, RefreshCw, Star,
  Save, Loader2, CheckCircle2, ExternalLink, MessageSquare, Camera,
  WifiOff,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics/track";

const PLATFORMS = [
  { id: "whatsapp", label: "WhatsApp", icon: "📱" },
  { id: "instagram", label: "Instagram", icon: "📸" },
  { id: "facebook", label: "Facebook", icon: "📘" },
  { id: "linkedin", label: "LinkedIn", icon: "💼" },
  { id: "twitter", label: "X", icon: "🐦" },
  { id: "tiktok", label: "TikTok", icon: "🎵" },
];

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "yo", name: "Yoruba" },
  { code: "ha", name: "Hausa" },
  { code: "ig", name: "Igbo" },
  { code: "pcm", name: "Pidgin" },
  { code: "sw", name: "Kiswahili" },
  { code: "zu", name: "isiZulu" },
];

const HOOKS = [
  { id: "auto", name: "Auto (AI picks best)", rate: "", icon: "🤖" },
  { id: "contrarian", name: "The Contrarian", rate: "16.7%", icon: "💥" },
  { id: "vulnerable", name: "The Vulnerable Opener", rate: "21.8%", icon: "💔" },
  { id: "in_the_moment", name: "The In-The-Moment", rate: "7.7%", icon: "⚡" },
  { id: "milestone", name: "The Milestone", rate: "9.3%", icon: "🏆" },
  { id: "hard_lesson", name: "The Hard Lesson", rate: "14.2%", icon: "📚" },
];

const POST_TYPES = [
  { id: "social", label: "Social Post", icon: <MessageSquare size={20} /> },
  { id: "caption", label: "Photo Caption", icon: <Camera size={20} /> },
];

function CreatePostInner() {
  const searchParams = useSearchParams();
  const preselectedHook = searchParams.get("hook") || "auto";
  const preselectedDay = searchParams.get("day");
  const preselectedMonth = searchParams.get("month");

  const { businessDNA, currentMonth, currentDay, isGenerating, setGenerating, addPost, setLastGenerated } = useContentStore();

  const [postType, setPostType] = useState("social");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    businessDNA?.platforms?.slice(0, 1) || ["whatsapp"]
  );
  const [language, setLanguage] = useState("en");
  const [topic, setTopic] = useState("");
  const [hookStyle, setHookStyle] = useState(preselectedHook);
  const [generatedContent, setGeneratedContent] = useState("");
  const [editedContent, setEditedContent] = useState("");
  const [copied, setCopied] = useState(false);
  const [rating, setRating] = useState(0);
  const [savedDraft, setSavedDraft] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [savingDraft, setSavingDraft] = useState(false);

  const calDay = preselectedDay ? parseInt(preselectedDay) : currentDay;
  const calMonth = preselectedMonth ? parseInt(preselectedMonth) : currentMonth;
  const dayData = getDayData(calMonth, calDay);

  useEffect(() => {
    // Set initial state asynchronously to avoid synchronous setState in effect
    Promise.resolve().then(() => {
      setIsOnline(navigator.onLine);
    });

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter(p => p !== id) : prev) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (!isOnline) return;
    setGenerating(true);
    setGeneratedContent("");
    setEditedContent("");
    setCopied(false);
    setSavedDraft(false);
    setRating(0);

    try {
      const res = await fetch("/api/ai/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: topic || (postType === "caption" ? `Generate a photo caption for: ${dayData?.theme}` : undefined),
          platform: selectedPlatforms[0],
          platforms: selectedPlatforms,
          language,
          hookType: hookStyle === "auto" ? undefined : hookStyle,
          businessDescription: businessDNA?.description,
          calendarDay: calDay,
          calendarMonth: calMonth,
          multiPlatform: selectedPlatforms.length > 1,
        }),
      });
      const data = await res.json();
      if (data.content) {
        setGeneratedContent(data.content);
        setEditedContent(data.content);
        setLastGenerated(data.content, selectedPlatforms[0]);
        
        // Track AI usage
        trackEvent('post_generated', { 
          platform: selectedPlatforms[0], 
          language, 
          hook_type: hookStyle 
        });
      }
    } catch (err) {
      console.error("Generation failed:", err);
    }
    setGenerating(false);
  };

  const handleCopy = async () => {
    const text = editedContent || generatedContent;
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    if (navigator.vibrate) navigator.vibrate(10);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = editedContent || generatedContent;
    if (!text) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  const handleSaveDraft = async () => {
    const content = editedContent || generatedContent;
    if (!content) return;
    setSavingDraft(true);

    const post: Post = {
      id: crypto.randomUUID(),
      calendarDay: calDay,
      calendarMonth: calMonth,
      hookType: hookStyle,
      platform: selectedPlatforms[0],
      language,
      content,
      status: "draft",
      userRating: rating || undefined,
      createdAt: new Date().toISOString(),
    };

    // Save to store
    addPost(post);

    // Save offline
    await offlineStore.add("content_posts", { ...post, synced: false });

    // Save to Supabase
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("posts").insert({
        id: post.id,
        user_id: user.id,
        calendar_day: post.calendarDay,
        calendar_month: post.calendarMonth,
        hook_type: post.hookType,
        platform: post.platform,
        language: post.language,
        content: post.content,
        status: post.status,
        user_rating: post.userRating,
      });
      await offlineStore.update("content_posts", post.id, { synced: true });
    }

    setSavingDraft(false);
    setSavedDraft(true);
    if (navigator.vibrate) navigator.vibrate([20, 50, 20]);
    setTimeout(() => setSavedDraft(false), 2000);
  };

  const handleRate = async (r: number) => {
    setRating(r);
    if (navigator.vibrate) navigator.vibrate(10);
  };

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/content/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary transition-colors">
          <ArrowLeft size={22} />
        </Link>
        <h1 className="text-xl font-bold text-text-primary">Create Post</h1>
      </div>

      {/* Offline Warning */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-5 flex items-center gap-3"
          >
            <WifiOff size={20} className="text-amber-500 flex-shrink-0" />
            <p className="text-sm text-text-primary">
              Connect to internet to generate new content. Your saved drafts are available below.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post Type */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-text-primary mb-2">What kind of post?</label>
        <div className="flex gap-2">
          {POST_TYPES.map(pt => (
            <button
              key={pt.id}
              onClick={() => setPostType(pt.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 font-semibold text-sm transition-all active:scale-95 ${
                postType === pt.id
                  ? "border-sabi-green bg-sabi-green/10 text-sabi-green"
                  : "border-border-primary bg-bg-secondary text-text-secondary hover:border-border-hover"
              }`}
            >
              {pt.icon} {pt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Platform */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-text-primary mb-2">Platform</label>
        <div className="flex gap-2 flex-wrap">
          {PLATFORMS.map(p => (
            <button
              key={p.id}
              onClick={() => togglePlatform(p.id)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all active:scale-95 ${
                selectedPlatforms.includes(p.id)
                  ? "border-sabi-green bg-sabi-green/10 text-sabi-green"
                  : "border-border-primary bg-bg-secondary text-text-secondary hover:border-border-hover"
              }`}
            >
              <span>{p.icon}</span> {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-text-primary mb-2">Language</label>
        <select
          value={language}
          onChange={e => setLanguage(e.target.value)}
          className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
        >
          {LANGUAGES.map(l => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Topic */}
      <div className="mb-5">
        <label className="block text-sm font-semibold text-text-primary mb-2">
          Topic <span className="text-text-muted font-normal">(optional)</span>
        </label>
        <textarea
          value={topic}
          onChange={e => setTopic(e.target.value)}
          placeholder={dayData ? `Today's theme: "${dayData.theme}" — or write your own topic` : "What do you want to post about today?"}
          rows={3}
          className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors resize-none"
        />
      </div>

      {/* Hook Style */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-text-primary mb-2">
          Hook style <span className="text-text-muted font-normal">(optional)</span>
        </label>
        <select
          value={hookStyle}
          onChange={e => setHookStyle(e.target.value)}
          className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
        >
          {HOOKS.map(h => (
            <option key={h.id} value={h.id}>
              {h.icon} {h.name}{h.rate ? ` (${h.rate})` : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating || !isOnline}
        className="w-full h-14 rounded-2xl font-bold text-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6"
      >
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={22} />
            <span>Generating{selectedPlatforms.length > 1 ? ` for ${selectedPlatforms.length} platforms` : ""}...</span>
          </>
        ) : (
          <>
            <Sparkles size={20} />
            GENERATE POST
          </>
        )}
      </button>

      {/* Shimmer Loading */}
      <AnimatePresence>
        {isGenerating && !generatedContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-bg-card border border-border-primary rounded-2xl p-5 mb-6"
          >
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 rounded-full animate-shimmer"
                  style={{ width: `${85 - i * 10}%`, animationDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generated Content */}
      <AnimatePresence>
        {generatedContent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <label className="block text-sm font-semibold text-text-primary mb-2">Generated Post</label>
            <textarea
              value={editedContent}
              onChange={e => setEditedContent(e.target.value)}
              rows={12}
              className="w-full px-4 py-4 rounded-xl bg-bg-card border border-border-primary text-text-primary focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors resize-y text-sm leading-relaxed"
            />

            {/* Action Buttons */}
            <div className="flex gap-2 flex-wrap mt-4">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95"
              >
                {copied ? <CheckCircle2 size={16} className="text-sabi-green" /> : <Copy size={16} />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleShareWhatsApp}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors active:scale-95"
              >
                <Share2 size={16} /> Share WhatsApp
              </button>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95 disabled:opacity-50"
              >
                <RefreshCw size={16} className={isGenerating ? "animate-spin" : ""} /> Try Again
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-sm text-text-secondary">Rate:</span>
              {[1, 2, 3, 4, 5].map(r => (
                <button
                  key={r}
                  onClick={() => handleRate(r)}
                  className={`p-1 transition-colors ${r <= rating ? "text-amber-400" : "text-text-muted hover:text-amber-300"}`}
                >
                  <Star size={20} fill={r <= rating ? "currentColor" : "none"} />
                </button>
              ))}
            </div>

            {/* Save & Navigate */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleSaveDraft}
                disabled={savingDraft}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-bg-secondary border border-border-primary text-sm font-bold text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95 disabled:opacity-50"
              >
                {savingDraft ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : savedDraft ? (
                  <CheckCircle2 size={16} className="text-sabi-green" />
                ) : (
                  <Save size={16} />
                )}
                {savedDraft ? "Saved!" : "Save Draft"}
              </button>
              {selectedPlatforms.length > 1 && (
                <Link
                  href={`/content/platforms?content=${encodeURIComponent(editedContent || generatedContent)}`}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors active:scale-95"
                >
                  <ExternalLink size={16} /> All Platforms →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CreatePostPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    }>
      <CreatePostInner />
    </Suspense>
  );
}
