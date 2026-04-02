"use client";

import { useState, useEffect } from "react";
import { useContentStore, type BusinessDNA, type Post } from "@/stores/content";
import { createClient } from "@/lib/supabase/client";
import { offlineStore } from "@/lib/offline/store";
import { getDayData, getWeekTheme, getMonthTitle } from "@/lib/ai/training-data-loader";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Calendar, BookOpen, BarChart3, Copy, Edit3,
  RefreshCw, ArrowRight, Flame, CheckCircle2, Loader2
} from "lucide-react";

/* ──────────────────── BUSINESS DNA SETUP ──────────────────── */
function BusinessSetup({ onComplete }: { onComplete: (dna: BusinessDNA) => void }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [audience, setAudience] = useState("");
  const [pillarsText, setPillarsText] = useState("");
  const [tone, setTone] = useState("conversational");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["whatsapp", "instagram"]);
  const [saving, setSaving] = useState(false);

  const platforms = [
    { id: "whatsapp", label: "WhatsApp", icon: "📱" },
    { id: "instagram", label: "Instagram", icon: "📸" },
    { id: "facebook", label: "Facebook", icon: "📘" },
    { id: "linkedin", label: "LinkedIn", icon: "💼" },
    { id: "twitter", label: "X/Twitter", icon: "🐦" },
    { id: "tiktok", label: "TikTok", icon: "🎵" },
  ];

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    if (!name.trim() || !desc.trim()) return;
    setSaving(true);

    const dna: BusinessDNA = {
      id: crypto.randomUUID(),
      businessName: name.trim(),
      description: desc.trim(),
      contentPillars: pillarsText.split(",").map(p => p.trim()).filter(Boolean),
      targetAudience: audience.trim() || "General audience",
      tone,
      platforms: selectedPlatforms,
    };

    // Save to Supabase
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from("business_dna").upsert({
        id: dna.id,
        user_id: user.id,
        business_name: dna.businessName,
        description: dna.description,
        content_pillars: dna.contentPillars,
        target_audience: dna.targetAudience,
        tone: dna.tone,
        platforms: dna.platforms,
      });
    }

    // Cache offline
    await offlineStore.add("business_dna", { ...dna, synced: true } as unknown as { [key: string]: unknown; id: string });

    onComplete(dna);
    setSaving(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 sm:p-6 max-w-lg mx-auto"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4 shadow-lg">
          <Sparkles size={28} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">Set Up Your Content Studio</h1>
        <p className="text-text-secondary">Tell us about your business so we can create content that sounds like you.</p>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">Business Name *</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="e.g. Mama's Kitchen, TechVibe Solutions"
            className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">What does your business do? *</label>
          <textarea
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="I sell handmade ankara bags to young professionals in Lagos..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">Who is your target audience?</label>
          <input
            value={audience}
            onChange={e => setAudience(e.target.value)}
            placeholder="e.g. Young professionals aged 25-40 in Lagos"
            className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">Content pillars (comma-separated)</label>
          <input
            value={pillarsText}
            onChange={e => setPillarsText(e.target.value)}
            placeholder="e.g. Fashion tips, Behind the scenes, Customer stories"
            className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-2">Tone</label>
          <select
            value={tone}
            onChange={e => setTone(e.target.value)}
            className="w-full h-12 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors"
          >
            <option value="conversational">Conversational</option>
            <option value="professional">Professional</option>
            <option value="inspiring">Inspiring</option>
            <option value="educational">Educational</option>
            <option value="playful">Playful</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-text-primary mb-3">Your Platforms</label>
          <div className="grid grid-cols-3 gap-2">
            {platforms.map(p => (
              <button
                key={p.id}
                onClick={() => togglePlatform(p.id)}
                className={`flex flex-col items-center py-3 px-2 rounded-xl border-2 transition-all active:scale-95 ${
                  selectedPlatforms.includes(p.id)
                    ? "border-sabi-green bg-sabi-green/10 text-sabi-green"
                    : "border-border-primary bg-bg-secondary text-text-secondary hover:border-border-hover"
                }`}
              >
                <span className="text-xl mb-1">{p.icon}</span>
                <span className="text-xs font-semibold">{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={!name.trim() || !desc.trim() || saving}
          className="w-full h-14 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {saving ? <Loader2 className="animate-spin" size={22} /> : <Sparkles size={20} />}
          {saving ? "Setting up..." : "Launch Content Studio"}
        </button>
      </div>
    </motion.div>
  );
}

/* ──────────────────── MAIN DASHBOARD ──────────────────── */
export default function ContentDashboard() {
  const {
    businessDNA, hasLoadedDNA, setBusinessDNA,
    posts, setPosts, isGenerating, setGenerating,
    currentMonth, currentDay, setCurrentDay,
    addPost, getPostingStreak
  } = useContentStore();

  const [loading, setLoading] = useState(true);
  const [todayPost, setTodayPost] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const supabase = createClient();

  // Load business DNA and posts on mount
  useEffect(() => {
    const loadData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setLoading(false); return; }

      // Load Business DNA
      try {
        const { data: dna } = await supabase
          .from("business_dna")
          .select("*")
          .eq("user_id", user.id)
          .single();

        if (dna) {
          setBusinessDNA({
            id: dna.id,
            businessName: dna.business_name,
            description: dna.description,
            contentPillars: dna.content_pillars || [],
            targetAudience: dna.target_audience || "",
            tone: dna.tone || "conversational",
            platforms: dna.platforms || ["whatsapp", "instagram"],
          });
          await offlineStore.add("business_dna", dna as unknown as { [key: string]: unknown; id: string });
        } else {
          // Try offline cache
          const cached = await offlineStore.getAll("business_dna") as any[];
          if (cached.length > 0) {
            const c = cached[0];
            setBusinessDNA({
              id: c.id,
              businessName: c.business_name || c.businessName,
              description: c.description,
              contentPillars: c.content_pillars || c.contentPillars || [],
              targetAudience: c.target_audience || c.targetAudience || "",
              tone: c.tone || "conversational",
              platforms: c.platforms || ["whatsapp"],
            });
          } else {
            setBusinessDNA(null as unknown as BusinessDNA);
          }
        }
      } catch {
        const cached = await offlineStore.getAll("business_dna") as any[];
        if (cached.length > 0) {
          const c = cached[0];
          setBusinessDNA({
            id: c.id,
            businessName: c.business_name || c.businessName,
            description: c.description,
            contentPillars: c.content_pillars || c.contentPillars || [],
            targetAudience: c.target_audience || c.targetAudience || "",
            tone: c.tone || "conversational",
            platforms: c.platforms || ["whatsapp"],
          });
        }
      }

      // Load posts
      try {
        const { data: postsData } = await supabase
          .from("posts")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (postsData) {
          const mapped: Post[] = (postsData as any[]).map((p) => ({
            id: p.id,
            calendarDay: p.calendar_day,
            calendarMonth: p.calendar_month,
            hookType: p.hook_type || "",
            platform: p.platform || "whatsapp",
            language: p.language || "en",
            content: p.content,
            status: p.status || "draft",
            userRating: p.user_rating,
            createdAt: p.created_at,
          }));
          setPosts(mapped);

          // Find today's post
          const todayPosts = mapped.filter(
            (p) => p.calendarMonth === currentMonth && p.calendarDay === currentDay
          );
          if (todayPosts.length > 0) {
            setTodayPost(todayPosts[0].content);
          }
        }
      } catch {
        const cached = await offlineStore.getAll("content_posts") as any[];
        if (cached.length > 0) setPosts(cached);
      }

      setLoading(false);
    };

    loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine current calendar day from posts
  useEffect(() => {
    const completedCount = posts.filter(
      p => p.calendarMonth === currentMonth && p.status === "posted"
    ).length;
    const nextDay = Math.min(completedCount + 1, 21);
    setCurrentDay(nextDay);
  }, [posts, currentMonth, setCurrentDay]);

  const dayData = getDayData(currentMonth, currentDay);
  const weekNumber = Math.ceil(currentDay / 7);
  const weekTheme = getWeekTheme(currentMonth, weekNumber);
  const monthTitle = getMonthTitle(currentMonth);
  const streak = getPostingStreak();

  const handleGenerate = async () => {
    if (!navigator.onLine) return;
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          platform: businessDNA?.platforms?.[0] || "whatsapp",
          language: "en",
          calendarDay: currentDay,
          calendarMonth: currentMonth,
          businessDescription: businessDNA?.description,
        }),
      });
      const data = await res.json();
      if (data.content) {
        setTodayPost(data.content);
        const post = {
          id: crypto.randomUUID(),
          calendarDay: currentDay,
          calendarMonth: currentMonth,
          hookType: dayData?.hook_type_suggested || "auto",
          platform: businessDNA?.platforms?.[0] || "whatsapp",
          language: "en",
          content: data.content,
          status: "draft" as const,
          createdAt: new Date().toISOString(),
        };
        addPost(post);
        await offlineStore.add("content_posts", { ...post, synced: false } as unknown as { [key: string]: unknown; id: string });
      }
    } catch (err) {
      console.error("Failed to generate:", err);
    }
    setGenerating(false);
  };

  const handleCopy = async () => {
    if (!todayPost) return;
    await navigator.clipboard.writeText(todayPost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    );
  }

  if (!businessDNA || !hasLoadedDNA) {
    return <BusinessSetup onComplete={(dna) => setBusinessDNA(dna)} />;
  }

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-1">Content Studio</h1>
        <p className="text-text-secondary">{businessDNA.businessName}</p>
      </motion.div>

      {/* Today's Calendar Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl p-6 mb-6"
      >
        <div className="flex items-center gap-2 text-sabi-green font-bold text-sm mb-2">
          <Calendar size={16} />
          DAY {currentDay} OF 21
        </div>
        <p className="text-xs text-text-secondary mb-1">
          Month {currentMonth}: {monthTitle} · Week {weekNumber}: {weekTheme}
        </p>
        <h2 className="text-xl font-bold text-text-primary mt-2">
          {dayData?.theme || "Today's Theme"}
        </h2>
        {dayData?.instructions && (
          <p className="text-sm text-text-secondary mt-2 leading-relaxed">
            {dayData.instructions[0]}
          </p>
        )}
      </motion.div>

      {/* Generated Post Area */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        {todayPost ? (
          <div className="bg-bg-card border border-border-primary rounded-2xl p-5 shadow-sm">
            <p className="text-text-primary text-sm leading-relaxed whitespace-pre-wrap mb-4">
              {todayPost}
            </p>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95"
              >
                {copied ? <CheckCircle2 size={16} className="text-sabi-green" /> : <Copy size={16} />}
                {copied ? "Copied!" : "Copy"}
              </button>
              <Link
                href="/content/create"
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95"
              >
                <Edit3 size={16} /> Edit
              </Link>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95 disabled:opacity-50"
              >
                <RefreshCw size={16} className={isGenerating ? "animate-spin" : ""} />
                New
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !navigator.onLine}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-2xl p-5 font-bold text-lg shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <><Loader2 className="animate-spin" size={22} /> Generating...</>
            ) : !navigator.onLine ? (
              "Connect to internet to generate"
            ) : (
              <><Sparkles size={20} /> Generate Today&apos;s Post</>
            )}
          </button>
        )}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3 mb-6"
      >
        <h3 className="text-sm font-bold text-text-muted uppercase tracking-wider">Quick Actions</h3>
        {[
          { icon: Sparkles, label: "Create New Post", href: "/content/create", color: "text-emerald-500" },
          { icon: Calendar, label: "View Calendar", href: "/content/calendar", color: "text-blue-500" },
          { icon: BookOpen, label: "Hook Templates", href: "/content/templates", color: "text-amber-500" },
          { icon: BarChart3, label: "My Analytics", href: "/content/analytics", color: "text-purple-500" },
        ].map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between bg-bg-card border border-border-primary rounded-xl p-4 hover:bg-bg-card-hover transition-colors group active:scale-[0.99]"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="font-semibold text-text-primary">{item.label}</span>
            </div>
            <ArrowRight size={18} className="text-text-muted group-hover:text-text-primary transition-colors" />
          </Link>
        ))}
      </motion.div>

      {/* Streak */}
      <AnimatePresence>
        {streak > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-3 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-4"
          >
            <Flame size={24} className="text-orange-500" />
            <div>
              <p className="font-bold text-text-primary">{streak}-day posting streak!</p>
              <p className="text-xs text-text-secondary">Keep the momentum going 💪</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
