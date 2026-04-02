"use client";

import { useState } from "react";
import { useContentStore } from "@/stores/content";
import { getDayData, getWeekTheme, getMonthTitle } from "@/lib/ai/training-data-loader";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, X, Sparkles, CheckCircle2 } from "lucide-react";

const WEEK_COLORS = [
  { bg: "bg-emerald-500/10", border: "border-emerald-500/20", text: "text-emerald-600 dark:text-emerald-400", dot: "bg-emerald-500" },
  { bg: "bg-blue-500/10", border: "border-blue-500/20", text: "text-blue-600 dark:text-blue-400", dot: "bg-blue-500" },
  { bg: "bg-amber-500/10", border: "border-amber-500/20", text: "text-amber-600 dark:text-amber-400", dot: "bg-amber-500" },
];

const STATUS_ICONS: Record<string, string> = {
  posted: "✅",
  draft: "📝",
  skipped: "⏭",
};

export default function ContentCalendar() {
  const { posts, currentMonth, setCurrentMonth } = useContentStore();
  const [selectedDay, setSelectedDay] = useState<number | null>(null);

  const monthTitle = getMonthTitle(currentMonth);

  // Calculate completed days for current month
  const getDayStatus = (day: number): string | null => {
    const dayPosts = posts.filter(
      p => p.calendarMonth === currentMonth && p.calendarDay === day
    );
    if (dayPosts.some(p => p.status === "posted")) return "posted";
    if (dayPosts.some(p => p.status === "draft")) return "draft";
    if (dayPosts.some(p => p.status === "skipped")) return "skipped";
    return null;
  };

  const completedCount = Array.from({ length: 21 }, (_, i) => i + 1)
    .filter(d => getDayStatus(d) === "posted").length;

  const progressPercent = Math.round((completedCount / 21) * 100);

  const weeks = [
    { num: 1, days: [1, 2, 3, 4, 5, 6, 7] },
    { num: 2, days: [8, 9, 10, 11, 12, 13, 14] },
    { num: 3, days: [15, 16, 17, 18, 19, 20, 21] },
  ];

  const dayData = selectedDay ? getDayData(currentMonth, selectedDay) : null;

  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/content/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary transition-colors">
          <ArrowLeft size={22} />
        </Link>
        <h1 className="text-xl font-bold text-text-primary">Content Calendar</h1>
      </div>

      {/* Month Selector */}
      <div className="flex items-center justify-between bg-bg-card border border-border-primary rounded-2xl p-4 mb-6">
        <button
          onClick={() => setCurrentMonth(Math.max(1, currentMonth - 1))}
          disabled={currentMonth <= 1}
          className="p-2 rounded-xl hover:bg-bg-secondary transition-colors disabled:opacity-30 text-text-primary"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <p className="text-lg font-bold text-text-primary">Month {currentMonth}: {monthTitle}</p>
          <p className="text-xs text-text-secondary">
            {currentMonth === 1 && "For New Users"}
            {currentMonth === 2 && "For Returning Users"}
            {currentMonth === 3 && "Thought Leadership"}
            {currentMonth === 4 && "Become Unavoidable"}
          </p>
        </div>
        <button
          onClick={() => setCurrentMonth(Math.min(4, currentMonth + 1))}
          disabled={currentMonth >= 4}
          className="p-2 rounded-xl hover:bg-bg-secondary transition-colors disabled:opacity-30 text-text-primary"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-text-primary">Progress</span>
          <span className="text-sm font-bold text-sabi-green">{completedCount}/21 days</span>
        </div>
        <div className="h-3 bg-bg-secondary rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
          />
        </div>
      </div>

      {/* Weeks */}
      {weeks.map((week, wIdx) => {
        const weekTheme = getWeekTheme(currentMonth, week.num);
        const colors = WEEK_COLORS[wIdx];

        return (
          <motion.div
            key={week.num}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: wIdx * 0.1 }}
            className="mb-6"
          >
            {/* Week Header */}
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
              <span className={`text-sm font-bold ${colors.text}`}>
                Week {week.num}: {weekTheme}
              </span>
            </div>

            {/* Day Grid */}
            <div className="grid grid-cols-7 gap-2">
              {week.days.map(day => {
                const status = getDayStatus(day);
                const isSelected = selectedDay === day;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center border-2 transition-all active:scale-90 relative ${
                      isSelected
                        ? `${colors.bg} ${colors.border} ring-2 ring-offset-1 ring-offset-bg-primary ring-current ${colors.text}`
                        : status === "posted"
                        ? "bg-emerald-500/10 border-emerald-500/20"
                        : status === "draft"
                        ? "bg-amber-500/10 border-amber-500/20"
                        : "bg-bg-secondary border-border-primary hover:border-border-hover"
                    }`}
                  >
                    <span className={`text-sm font-bold ${status ? "text-text-primary" : "text-text-secondary"}`}>
                      {day}
                    </span>
                    {status && (
                      <span className="text-[10px] mt-0.5">{STATUS_ICONS[status]}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        );
      })}

      {/* After 21 days reminder */}
      {completedCount >= 21 && currentMonth < 4 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 rounded-2xl p-5 text-center"
        >
          <CheckCircle2 size={32} className="text-sabi-green mx-auto mb-3" />
          <h3 className="text-lg font-bold text-text-primary mb-2">
            Month {currentMonth} Complete! 🎉
          </h3>
          <p className="text-sm text-text-secondary mb-4">
            Ready to level up? Start Month {currentMonth + 1}: {getMonthTitle(currentMonth + 1)}
          </p>
          <button
            onClick={() => setCurrentMonth(currentMonth + 1)}
            className="px-6 py-3 rounded-xl bg-sabi-green text-white font-bold hover:bg-sabi-green-hover transition-colors active:scale-95"
          >
            Start Month {currentMonth + 1} →
          </button>
        </motion.div>
      )}

      {/* Day Detail Modal */}
      <AnimatePresence>
        {selectedDay && dayData && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-x-0 bottom-0 z-40 bg-bg-card border-t border-border-primary rounded-t-3xl shadow-2xl p-5 pb-safe max-w-2xl mx-auto"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-bold text-sabi-green">DAY {selectedDay}</p>
                <h3 className="text-lg font-bold text-text-primary">{dayData.theme}</h3>
              </div>
              <button
                onClick={() => setSelectedDay(null)}
                className="p-2 rounded-xl hover:bg-bg-secondary transition-colors text-text-muted"
              >
                <X size={20} />
              </button>
            </div>

            {dayData.instructions && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-text-secondary mb-2">Instructions</h4>
                <ul className="space-y-1.5">
                  {dayData.instructions.map((instr: string, i: number) => (
                    <li key={i} className="text-sm text-text-primary flex gap-2">
                      <span className="text-sabi-green mt-0.5">→</span>
                      <span>{instr}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {dayData.sample_cta && (
              <div className="mb-4 bg-bg-secondary rounded-xl p-3">
                <p className="text-xs font-semibold text-text-muted mb-1">Sample CTA</p>
                <p className="text-sm text-text-primary italic">&ldquo;{dayData.sample_cta}&rdquo;</p>
              </div>
            )}

            <Link
              href={`/content/create?day=${selectedDay}&month=${currentMonth}`}
              className="flex items-center justify-center gap-2 w-full h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold hover:shadow-lg hover:shadow-emerald-500/20 transition-all active:scale-[0.98]"
            >
              <Sparkles size={18} /> Generate for Day {selectedDay}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay behind modal */}
      <AnimatePresence>
        {selectedDay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDay(null)}
            className="fixed inset-0 bg-black/30 z-30"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
