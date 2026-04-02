"use client";

import { useEffect, useState } from "react";
import { 
  Sparkles, Languages, Share2, 
  TrendingUp, Star, Loader2, MessageSquare,
  Activity
} from "lucide-react";
import { 
  XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
  LineChart, Line
} from "recharts";

const COLORS = ['#1B9E4E', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#10B981', '#6366F1'];

interface AIUsageData {
  totalPosts: number;
  avgRating: number;
  languages: { name: string; value: number }[];
  platforms: { name: string; value: number }[];
  trend: { date: string; count: number }[];
}

export default function AIUsageDashboard() {
  const [data, setData] = useState<AIUsageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/ai');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("AI usage fetch failed", err);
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

  const langNames: Record<string, string> = {
    en: 'English', ha: 'Hausa', yo: 'Yoruba', ig: 'Igbo', 
    pcm: 'Pidgin', sw: 'Kiswahili', zu: 'isiZulu'
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-1">AI Engine Usage</h1>
          <p className="text-text-secondary">Monitoring content generation and quality.</p>
        </div>
      </div>

      {/* High Level Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
           <div className="bg-purple-500/10 text-purple-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Sparkles size={24} />
           </div>
           <p className="text-sm font-bold text-text-secondary">Posts Generated</p>
           <p className="text-3xl font-black text-text-primary">{data.totalPosts.toLocaleString()}</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
           <div className="bg-amber-500/10 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Star size={24} />
           </div>
           <p className="text-sm font-bold text-text-secondary">Avg. Satisfaction</p>
           <p className="text-3xl font-black text-text-primary">{data.avgRating} / 5</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
           <div className="bg-blue-500/10 text-blue-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Languages size={24} />
           </div>
           <p className="text-sm font-bold text-text-secondary">Top Language</p>
           <p className="text-3xl font-black text-text-primary uppercase">{data.languages[0]?.name || 'EN'}</p>
        </div>
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
           <div className="bg-sabi-green/10 text-sabi-green w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Share2 size={24} />
           </div>
           <p className="text-sm font-bold text-text-secondary">Top Platform</p>
           <p className="text-3xl font-black text-text-primary uppercase tracking-tight">{data.platforms[0]?.name || 'W/A'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-xl font-bold text-text-primary">Generation Trend</h2>
             <TrendingUp size={20} className="text-text-muted" />
          </div>
          <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.trend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-primary)" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} 
                    minTickGap={40}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)', borderRadius: '12px' }}
                    itemStyle={{ color: 'var(--sabi-green)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="var(--sabi-green)" 
                    strokeWidth={4} 
                    dot={{ fill: 'var(--sabi-green)', strokeWidth: 2, r: 4, stroke: 'var(--bg-card)' }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Language Split */}
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-text-primary mb-8">Language Split</h2>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.languages}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.languages.map((_, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-primary)', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <p className="text-xs font-bold text-text-muted uppercase">Primary</p>
               <p className="text-xl font-black text-text-primary uppercase">{data.languages[0]?.name || 'N/A'}</p>
            </div>
          </div>
          <div className="mt-8 space-y-3">
             {data.languages.slice(0, 4).map((lang, i: number) => (
               <div key={lang.name} className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-xs font-bold text-text-primary">{langNames[lang.name] || lang.name}</span>
                 </div>
                 <span className="text-xs font-mono text-text-muted">
                    {Math.round((lang.value / data.totalPosts) * 100)}%
                 </span>
               </div>
             ))}
          </div>
        </div>

        {/* Platform Adaptivity */}
        <div className="lg:col-span-3 bg-bg-card border border-border-primary rounded-3xl p-8 shadow-sm">
           <h2 className="text-xl font-bold text-text-primary mb-8">Platform Popularity</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {data.platforms.map((plat) => (
                <div key={plat.name} className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-bg-secondary border border-border-primary/50 group hover:border-sabi-green transition-all">
                  <div className="w-12 h-12 rounded-xl bg-bg-card border border-border-primary flex items-center justify-center text-text-muted group-hover:text-sabi-green transition-colors">
                    {plat.name === 'whatsapp' ? <MessageSquare size={24} /> : 
                     plat.name === 'instagram' ? <Activity size={24} /> :
                     <Share2 size={24} />}
                  </div>
                  <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{plat.name}</p>
                  <p className="text-xl font-black text-text-primary">{plat.value}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
