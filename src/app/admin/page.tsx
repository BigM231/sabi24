"use client";

import { useEffect, useState } from "react";
import { 
  Users, UserPlus, Brain, Activity, 
  ChevronRight, Loader2, Sparkles,
  Wallet
} from "lucide-react";
import { 
  XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from "recharts";
import { motion } from "framer-motion";

interface Stats {
  totalUsers: number;
  todaySignups: number;
  aiQueriesToday: number;
  activeNow: number;
}

interface LiveSession {
  user_id: string;
  created_at: string;
  event_data: { path: string; timestamp: string };
  profiles: { full_name: string; business_name: string } | null;
}

export default function AdminOverview() {
  const [data, setData] = useState<{
    stats: Stats;
    liveSessions: LiveSession[];
    growthData: any[]; // Consider more specific type if possible
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/stats');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Failed to fetch admin stats", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    // Poll for live updates every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-sabi-green" size={32} />
      </div>
    );
  }

  if (!data) return null;

  const statsCards = [
    { label: 'Total Users', value: data?.stats.totalUsers || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Today\'s Signups', value: data?.stats.todaySignups || 0, icon: UserPlus, color: 'text-sabi-green', bg: 'bg-sabi-green/10' },
    { label: 'AI Queries (24h)', value: data?.stats.aiQueriesToday || 0, icon: Brain, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Active Now', value: data?.stats.activeNow || 0, icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Overview</h1>
        <p className="text-text-secondary">Welcome back, Mordecai. Here&apos;s what&apos;s happening across Sabi24.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-card border border-border-primary rounded-2xl p-6 shadow-sm group hover:border-sabi-green transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                <card.icon size={24} />
              </div>
              <Activity size={16} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="text-2xl font-bold text-text-primary mb-1">{card.value.toLocaleString()}</div>
            <div className="text-sm font-medium text-text-secondary truncate">{card.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Growth Chart */}
        <div className="lg:col-span-2 bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-text-primary">User Growth</h2>
            <div className="text-xs font-bold text-sabi-green bg-sabi-green/10 px-3 py-1 rounded-full uppercase tracking-wider">Last 30 Days</div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.growthData.map(d => ({ date: new Date(d.created_at).toLocaleDateString(), count: 1 })) || []}>
                <defs>
                  <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--sabi-green)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--sabi-green)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-primary)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                  minTickGap={30}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)', borderRadius: '12px' }}
                  itemStyle={{ color: 'var(--sabi-green)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="var(--sabi-green)" 
                  fillOpacity={1} 
                  fill="url(#colorGrowth)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Sessions */}
        <div className="bg-bg-card border border-border-primary rounded-3xl overflow-hidden shadow-sm flex flex-col">
          <div className="p-6 border-b border-border-primary flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-primary">Live Sessions</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sabi-green animate-pulse" />
              <span className="text-xs font-bold text-sabi-green uppercase tracking-wider">Live</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[400px] p-4 space-y-4 custom-scrollbar">
            {data?.liveSessions && data.liveSessions.length > 0 ? (
              data.liveSessions.map((session, i) => (
                <div key={i} className="flex gap-4 p-3 rounded-2xl bg-bg-secondary/50 border border-border-primary/50">
                  <div className="w-10 h-10 rounded-full bg-bg-card border border-border-primary flex items-center justify-center flex-shrink-0">
                    {session.event_data.path.startsWith('/trader') ? <Wallet className="text-sabi-green" size={20} /> :
                     session.event_data.path.startsWith('/content') ? <Sparkles className="text-purple-500" size={20} /> :
                     <Activity className="text-blue-500" size={20} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-bold text-sm text-text-primary truncate">
                        {session.profiles?.full_name || 'Guest User'}
                      </span>
                      <span className="text-[10px] font-medium text-text-muted flex-shrink-0">
                        {new Date(session.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="text-[11px] text-text-secondary truncate flex items-center gap-1">
                      <span className="text-text-muted">{session.profiles?.business_name || 'Sabi User'}</span>
                      <span>•</span>
                      <span className="font-mono text-sabi-green">{session.event_data.path}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10">
                <Activity className="mx-auto text-text-muted mb-3 opacity-20" size={40} />
                <p className="text-sm text-text-muted">No active sessions right now</p>
              </div>
            )}
          </div>
          <div className="p-4 bg-bg-secondary/30 mt-auto border-t border-border-primary">
            <button className="w-full text-xs font-bold text-text-muted hover:text-sabi-green transition-colors uppercase tracking-widest flex items-center justify-center gap-2">
              View All Activity <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
