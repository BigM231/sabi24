"use client";

import { useEffect, useState } from "react";
import { 
  User, CheckCircle2, AlertCircle, Loader2, Meh
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FeedbackItem {
  id: string;
  user_id: string;
  message: string;
  page_path: string;
  status: 'new' | 'reviewed' | 'action_needed' | 'resolved';
  created_at: string;
  profiles: { full_name: string; business_name: string; city: string } | null;
}

export default function FeedbackReview() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function fetchFeedback() {
      try {
        const res = await fetch('/api/admin/feedback');
        const data = await res.json();
        setFeedback(data);
      } catch (err) {
        console.error("Failed to fetch feedback", err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeedback();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch('/api/admin/feedback', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        setFeedback(prev => prev.map(f => f.id === id ? { ...f, status: newStatus as FeedbackItem['status'] } : f));
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const filteredItems = feedback.filter(f => filter === 'all' || f.status === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-1">User Feedback</h1>
          <p className="text-text-secondary">Listen to what your users are saying.</p>
        </div>
        <div className="flex items-center gap-2 p-1.5 bg-bg-card border border-border-primary rounded-2xl overflow-x-auto max-w-full">
          {['all', 'new', 'action_needed', 'reviewed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filter === f ? 'bg-sabi-green text-white shadow-lg' : 'text-text-muted hover:text-text-primary hover:bg-bg-secondary'
              }`}
            >
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm flex flex-col justify-between group hover:border-sabi-green transition-all h-full ${
                item.status === 'new' ? 'ring-2 ring-sabi-green/20' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                     <span className={`w-2 h-2 rounded-full ${
                       item.status === 'new' ? 'bg-sabi-green' : 
                       item.status === 'action_needed' ? 'bg-amber-500' : 
                       'bg-text-muted'
                     }`} />
                     <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{item.status}</span>
                  </div>
                  <span className="text-[10px] font-bold text-text-muted">
                    {new Date(item.created_at).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                
                <p className="text-sm italic leading-relaxed text-text-primary mb-6 line-clamp-4 group-hover:line-clamp-none transition-all">
                  &quot;{item.message}&quot;
                </p>

                <div className="flex items-center gap-3 py-4 border-y border-border-primary/50 mb-6 bg-bg-secondary/20 p-4 rounded-2xl">
                  <div className="w-8 h-8 rounded-full bg-bg-card border border-border-primary flex items-center justify-center text-text-muted flex-shrink-0">
                    <User size={16} />
                  </div>
                  <div className="min-w-0">
                     <p className="text-xs font-bold text-text-primary truncate">{item.profiles?.full_name || 'Anonymous'}</p>
                     <p className="text-[10px] text-text-muted truncate">
                       {item.profiles?.business_name || 'Sabi User'} • {item.profiles?.city || 'Region unavailable'}
                     </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                 <div className="text-[10px] font-mono text-sabi-green truncate max-w-[120px]">
                   {item.page_path}
                 </div>
                 <div className="flex gap-2">
                    {item.status !== 'reviewed' && (
                      <button 
                        onClick={() => updateStatus(item.id, 'reviewed')}
                        className="p-2 bg-sabi-green/10 text-sabi-green hover:bg-sabi-green hover:text-white rounded-lg transition-all"
                        title="Mark Reviewed"
                      >
                        <CheckCircle2 size={16} />
                      </button>
                    )}
                    {item.status !== 'action_needed' && (
                      <button 
                        onClick={() => updateStatus(item.id, 'action_needed')}
                        className="p-2 bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white rounded-lg transition-all"
                        title="Action Needed"
                      >
                        <AlertCircle size={16} />
                      </button>
                    )}
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <div className="py-20 text-center">
          <Meh className="mx-auto text-text-muted opacity-20 mb-4" size={48} />
          <p className="text-text-muted">No feedback currently in this category</p>
        </div>
      )}
    </div>
  );
}
