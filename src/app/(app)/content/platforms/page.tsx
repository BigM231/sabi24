"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useContentStore } from "@/stores/content";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Copy, Share2, CheckCircle2, Loader2, RefreshCw } from "lucide-react";

const PLATFORMS = [
  { id: "whatsapp", label: "WhatsApp Status", icon: "📱", color: "from-green-500/10 to-emerald-500/10", border: "border-green-500/20" },
  { id: "instagram", label: "Instagram", icon: "📸", color: "from-pink-500/10 to-purple-500/10", border: "border-pink-500/20" },
  { id: "facebook", label: "Facebook", icon: "📘", color: "from-blue-500/10 to-indigo-500/10", border: "border-blue-500/20" },
  { id: "linkedin", label: "LinkedIn", icon: "💼", color: "from-sky-500/10 to-blue-500/10", border: "border-sky-500/20" },
  { id: "twitter", label: "X / Twitter", icon: "🐦", color: "from-gray-500/10 to-slate-500/10", border: "border-gray-500/20" },
  { id: "tiktok", label: "TikTok", icon: "🎵", color: "from-rose-500/10 to-pink-500/10", border: "border-rose-500/20" },
];

function PlatformsContent() {
  const searchParams = useSearchParams();
  const baseContent = searchParams.get("content") || "";
  const { lastGeneratedContent, businessDNA } = useContentStore();

  const sourceContent = baseContent || lastGeneratedContent;

  const [platformContents, setPlatformContents] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Generate platform-adapted versions
  useEffect(() => {
    if (!sourceContent) return;
    adaptForPlatforms();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceContent]);

  const adaptForPlatforms = async () => {
    if (!sourceContent) return;
    setLoading(true);

    try {
      const res = await fetch("/api/ai/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Adapt the following post for all 6 platforms. Here is the original post:\n\n${sourceContent}`,
          platform: "linkedin",
          platforms: PLATFORMS.map(p => p.id),
          language: "en",
          businessDescription: businessDNA?.description,
          calendarDay: 1,
          calendarMonth: 1,
          multiPlatform: true,
        }),
      });

      const data = await res.json();
      if (data.content) {
        // Parse the multi-platform response
        const parsed = parsePlatformContent(data.content);
        setPlatformContents(parsed);
      }
    } catch (err) {
      console.error("Platform adaptation failed:", err);
      // Fallback: use the same content for all
      const fallback: Record<string, string> = {};
      PLATFORMS.forEach(p => { fallback[p.id] = sourceContent; });
      setPlatformContents(fallback);
    }

    setLoading(false);
  };

  const parsePlatformContent = (content: string): Record<string, string> => {
    const result: Record<string, string> = {};
    const sections = content.split(/---\s*/);

    for (const section of sections) {
      const trimmed = section.trim();
      if (!trimmed) continue;

      const lower = trimmed.toLowerCase();
      let platformId = "";

      if (lower.includes("whatsapp")) platformId = "whatsapp";
      else if (lower.includes("instagram")) platformId = "instagram";
      else if (lower.includes("facebook")) platformId = "facebook";
      else if (lower.includes("linkedin")) platformId = "linkedin";
      else if (lower.includes("twitter") || lower.includes("x/twitter") || lower.includes("x ")) platformId = "twitter";
      else if (lower.includes("tiktok")) platformId = "tiktok";

      if (platformId) {
        // Remove the platform header line
        const lines = trimmed.split("\n");
        const contentLines = lines.slice(1).join("\n").trim();
        result[platformId] = contentLines || trimmed;
      }
    }

    // Fallback: if parsing didn't find all, put full content
    PLATFORMS.forEach(p => {
      if (!result[p.id]) {
        result[p.id] = sourceContent;
      }
    });

    return result;
  };

  const handleCopy = async (platformId: string) => {
    const text = platformContents[platformId] || sourceContent;
    await navigator.clipboard.writeText(text);
    setCopiedId(platformId);
    if (navigator.vibrate) navigator.vibrate(10);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareWhatsApp = () => {
    const text = platformContents.whatsapp || sourceContent;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  if (!sourceContent) {
    return (
      <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/content/create" className="p-2 -ml-2 text-text-muted hover:text-text-primary transition-colors">
            <ArrowLeft size={22} />
          </Link>
          <h1 className="text-xl font-bold text-text-primary">Platform Adapter</h1>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-2xl p-8 text-center">
          <p className="text-text-secondary mb-4">No post to adapt yet.</p>
          <Link
            href="/content/create"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sabi-green text-white font-bold hover:bg-sabi-green-hover transition-colors"
          >
            Create a Post First →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/content/create" className="p-2 -ml-2 text-text-muted hover:text-text-primary transition-colors">
          <ArrowLeft size={22} />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-text-primary">Platform Adapter</h1>
          <p className="text-sm text-text-secondary">One post → Six platforms</p>
        </div>
      </div>

      {/* Regenerate */}
      <button
        onClick={adaptForPlatforms}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary border border-border-primary text-sm font-medium text-text-primary hover:bg-bg-tertiary transition-colors active:scale-95 mb-6 disabled:opacity-50"
      >
        <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        {loading ? "Adapting..." : "Re-adapt for all platforms"}
      </button>

      {/* Platform Cards */}
      <div className="space-y-4">
        {PLATFORMS.map((platform, index) => (
          <motion.div
            key={platform.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className={`bg-gradient-to-br ${platform.color} border ${platform.border} rounded-2xl p-5 relative overflow-hidden`}
          >
            {/* Platform Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{platform.icon}</span>
              <h3 className="font-bold text-text-primary">{platform.label}</h3>
            </div>

            {/* Content */}
            {loading && !platformContents[platform.id] ? (
              <div className="space-y-2 py-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-3 rounded-full animate-shimmer"
                    style={{ width: `${90 - i * 15}%`, animationDelay: `${i * 100}ms` }}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-text-primary leading-relaxed whitespace-pre-wrap mb-4">
                {platformContents[platform.id] || sourceContent}
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => handleCopy(platform.id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-bg-card/60 border border-border-primary text-xs font-medium text-text-primary hover:bg-bg-card transition-colors active:scale-95"
              >
                {copiedId === platform.id ? (
                  <><CheckCircle2 size={14} className="text-sabi-green" /> Copied!</>
                ) : (
                  <><Copy size={14} /> Copy</>
                )}
              </button>
              {platform.id === "whatsapp" && (
                <button
                  onClick={handleShareWhatsApp}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors active:scale-95"
                >
                  <Share2 size={14} /> Share
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function PlatformAdapterPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    }>
      <PlatformsContent />
    </Suspense>
  );
}
