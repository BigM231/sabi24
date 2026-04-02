"use client";

import { useEffect, useState } from "react";
import { 
  AlertTriangle, Bug, Loader2,
  ShieldAlert, Monitor, Info
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";

interface ErrorEvent {
  created_at: string;
  event_data: {
    message: string;
    stack: string;
    page: string;
    userAgent: string;
    timestamp: string;
  };
}

interface ErrorsData {
  hotspots: { page: string; count: number }[];
  recentErrors: ErrorEvent[];
}

export default function ErrorTracking() {
  const [data, setData] = useState<ErrorsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedError, setSelectedError] = useState<ErrorEvent | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/errors');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error logs fetch failed", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-1">Error Tracking</h1>
          <p className="text-text-secondary">Identify and squash bugs affecting users.</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="p-3 bg-red-500/10 text-red-500 rounded-2xl flex items-center gap-2">
             <AlertTriangle size={20} />
             <span className="text-sm font-bold">{data.recentErrors.length} Recent Errors</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hotspots Chart */}
        <div className="lg:col-span-2 bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
           <h2 className="text-xl font-bold text-text-primary mb-8">Error Hotspots by Page</h2>
           <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={data.hotspots} layout="vertical" margin={{ left: 20, right: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-primary)" />
                    <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
                    <YAxis 
                      dataKey="page" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} 
                      width={140}
                    />
                    <Tooltip 
                      cursor={{ fill: 'var(--bg-secondary)', opacity: 0.5 }}
                      contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)', borderRadius: '12px' }}
                    />
                    <Bar dataKey="count" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={24} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Error Breakdown Card */}
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
           <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-4 animate-pulse">
              <ShieldAlert size={32} />
           </div>
           <h2 className="text-lg font-bold text-text-primary mb-2">System Stability</h2>
           <p className="text-3xl font-black text-text-primary mb-2">98.2%</p>
           <p className="text-xs font-bold text-text-muted uppercase tracking-widest">Uptime / No-Crash Ratio</p>
        </div>
      </div>

      {/* Recent Errors Log */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-text-primary">Recent Error Log</h2>
        <div className="space-y-3">
          {data.recentErrors.map((error: ErrorEvent, i: number) => (
            <div 
              key={i} 
              onClick={() => setSelectedError(selectedError === error ? null : error)}
              className="group bg-bg-card border border-border-primary rounded-2xl p-5 hover:border-red-500/50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center">
                       <Bug size={18} />
                    </span>
                    <p className="text-sm font-bold text-text-primary truncate max-w-lg">{error.event_data.message}</p>
                 </div>
                 <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest">
                   {new Date(error.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                 </span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                 <span className="text-red-500 font-mono bg-red-500/10 px-2 py-0.5 rounded uppercase text-[10px]">{error.event_data.page}</span>
                 <span className="text-text-muted flex items-center gap-1">
                   <Monitor size={12} /> {error.event_data.userAgent.split(' ')[0]}
                 </span>
              </div>

              {/* Stack Detail */}
              <AnimatePresence>
                {selectedError === error && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 mt-4 border-t border-border-primary">
                      <p className="text-[10px] font-bold text-text-muted uppercase mb-2">Stack Trace Sample</p>
                      <pre className="bg-bg-secondary p-4 rounded-xl text-[11px] font-mono text-red-400 overflow-x-auto whitespace-pre-wrap leading-relaxed border border-red-500/10 max-h-40 overflow-y-auto custom-scrollbar">
                        {error.event_data.stack || 'No stack trace available.'}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {data.recentErrors.length === 0 && (
            <div className="py-20 text-center bg-bg-card border border-border-primary border-dashed rounded-3xl opacity-50">
               <Info className="mx-auto mb-3" size={40} />
               <p className="text-text-muted font-bold">No errors reported in this period. Great job!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
