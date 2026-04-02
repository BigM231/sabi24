"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAllHookTemplates } from "@/lib/ai/training-data-loader";

interface HookTemplate {
  name: string;
  formula: string;
  proven_engagement_rate: string;
  best_for: string;
  platform_fit: string[];
}

const HOOK_STYLES: Record<string, { icon: string; gradient: string; accent: string }> = {
  contrarian: {
    icon: "💥",
    gradient: "from-red-500/10 to-orange-500/10",
    accent: "text-red-500 dark:text-red-400",
  },
  vulnerable: {
    icon: "💔",
    gradient: "from-pink-500/10 to-rose-500/10",
    accent: "text-pink-500 dark:text-pink-400",
  },
  in_the_moment: {
    icon: "⚡",
    gradient: "from-yellow-500/10 to-amber-500/10",
    accent: "text-amber-500 dark:text-amber-400",
  },
  milestone: {
    icon: "🏆",
    gradient: "from-emerald-500/10 to-teal-500/10",
    accent: "text-emerald-500 dark:text-emerald-400",
  },
  hard_lesson: {
    icon: "📚",
    gradient: "from-blue-500/10 to-indigo-500/10",
    accent: "text-blue-500 dark:text-blue-400",
  },
};

const PLATFORM_LABELS: Record<string, string> = {
  linkedin: "LinkedIn",
  twitter: "X/Twitter",
  tiktok: "TikTok",
  instagram: "Instagram",
  facebook: "Facebook",
  whatsapp: "WhatsApp",
};

export default function HookTemplatesPage() {
  const allHooks = getAllHookTemplates();
  const hookEntries = Object.entries(allHooks) as [string, HookTemplate][];

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/content/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary transition-colors">
          <ArrowLeft size={22} />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-text-primary">Hook Templates</h1>
          <p className="text-sm text-text-secondary">5 proven formulas to grab attention</p>
        </div>
      </div>

      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-violet-500/20 rounded-2xl p-5 mb-6"
      >
        <p className="text-sm text-text-primary leading-relaxed">
          Your opening line determines whether people stop scrolling or keep going.
          These 5 hook formulas have been tested with real engagement data.
          Choose the one that fits your message, or let the AI pick for you.
        </p>
      </motion.div>

      {/* Hook Cards */}
      <div className="space-y-4">
        {hookEntries.map(([key, hook], index) => {
          const style = HOOK_STYLES[key] || HOOK_STYLES.contrarian;

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`bg-gradient-to-br ${style.gradient} border border-border-primary rounded-2xl p-5 relative overflow-hidden`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{style.icon}</span>
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">{hook.name}</h3>
                    <div className={`flex items-center gap-1.5 text-sm font-bold ${style.accent}`}>
                      <span>Engagement: {hook.proven_engagement_rate}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formula */}
              <div className="bg-bg-card/60 backdrop-blur-sm rounded-xl p-4 mb-3 border border-border-primary">
                <p className="text-sm font-mono text-text-primary italic leading-relaxed">
                  &ldquo;{hook.formula}&rdquo;
                </p>
              </div>

              {/* Best For */}
              <p className="text-sm text-text-secondary mb-3">
                <span className="font-semibold text-text-primary">Best for:</span>{" "}
                {hook.best_for}
              </p>

              {/* Platform Fit */}
              <div className="flex gap-1.5 flex-wrap mb-4">
                {hook.platform_fit.map((p: string) => (
                  <span
                    key={p}
                    className="px-2.5 py-1 rounded-lg bg-bg-secondary text-xs font-medium text-text-secondary border border-border-primary"
                  >
                    {PLATFORM_LABELS[p] || p}
                  </span>
                ))}
              </div>

              {/* Use This Hook */}
              <Link
                href={`/content/create?hook=${key}`}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-all active:scale-[0.98] border-2 ${style.accent} border-current/20 hover:bg-bg-card/50`}
              >
                Use This Hook <ArrowRight size={16} />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
