"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, MessageSquare, Send, Smile, Meh, Frown, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { trackEvent } from "@/lib/analytics/track";

export default function FeedbackPage() {
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleFeedback = async () => {
    if (!message.trim() && !rating) return;
    setIsSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const feedbackData = {
        user_id: user?.id,
        message: message.trim(),
        page_path: pathname,
        rating: rating,
        status: 'new'
      };

      const { error } = await supabase.from('feedback').insert(feedbackData);
      
      if (!error) {
        // Track analytics event
        trackEvent('feedback_submitted', { rating, page: pathname });
        setIsSuccess(true);
        setTimeout(() => {
          router.back();
        }, 3000);
      }
    } catch (err) {
      console.error("Feedback error", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto pb-24">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => router.back()} className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-xl font-bold text-text-primary text-center flex-1 pr-8">Share Feedback</h1>
      </div>

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <div className="bg-sabi-green/10 w-16 h-16 rounded-3xl flex items-center justify-center text-sabi-green mx-auto mb-4">
                 <MessageSquare size={32} />
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">How are we doing?</h2>
              <p className="text-text-secondary text-sm">Your feedback helps us build the best version of Sabi24 for you.</p>
            </div>

            <div className="grid grid-cols-3 gap-3">
               {[
                { icon: Frown, score: 1, label: 'Bad' },
                { icon: Meh, score: 2, label: 'Average' },
                { icon: Smile, score: 3, label: 'Great' }
               ].map((item) => (
                 <button
                   key={item.score}
                   onClick={() => setRating(item.score)}
                   className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all active:scale-95 ${
                     rating === item.score 
                       ? 'border-sabi-green bg-sabi-green/10 text-sabi-green' 
                       : 'border-border-primary bg-bg-secondary text-text-muted hover:border-border-hover'
                   }`}
                 >
                   <item.icon size={28} />
                   <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                 </button>
               ))}
            </div>

            <div>
               <label className="block text-sm font-semibold text-text-primary mb-2">Tell us more (Optional)</label>
               <textarea
                 value={message}
                 onChange={(e) => setMessage(e.target.value)}
                 placeholder="What can we improve? What do you like about Sabi24?"
                 rows={5}
                 className="w-full px-4 py-4 rounded-2xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none transition-colors resize-none"
               />
            </div>

            <button
              onClick={handleFeedback}
              disabled={isSubmitting || (!message.trim() && !rating)}
              className="w-full h-14 rounded-2xl font-bold text-lg bg-sabi-green text-white shadow-lg shadow-sabi-green/20 hover:shadow-sabi-green/30 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                <>
                  <Send size={18} />
                  Submit Feedback
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 text-center"
          >
             <div className="w-20 h-20 bg-sabi-green rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-sabi-green/20">
                <CheckCircle2 size={40} />
             </div>
             <h2 className="text-2xl font-bold text-text-primary mb-2">Thank You!</h2>
             <p className="text-text-secondary">We&apos;ve received your feedback. Redirecting you back...</p>
             <Link href="/home" className="inline-block mt-8 text-sabi-green font-bold hover:underline">
               Take me home
             </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
