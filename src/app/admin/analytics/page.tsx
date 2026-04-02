"use client";

import { useEffect, useState } from "react";
import { 
  BarChart2, TrendingUp, Users,
  Calendar, Loader2,
  Trophy, UserCheck, Smartphone
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell
} from "recharts";
import { motion } from "framer-motion";

interface AnalyticsData {
  funnel: {
    signups: number;
    onboarding: number;
    sales: number;
    retention: number;
  };
  mostVisited: { path: string; count: number }[];
}

export default function PageAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/admin/analytics');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Analytics fetch failed", err);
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

  const funnelItems = [
    { label: 'Signups', value: data.funnel.signups, color: 'bg-blue-500', icon: UserPlus },
    { label: 'Onboarded', value: data.funnel.onboarding, color: 'bg-sabi-green', icon: UserCheck },
    { label: 'First Sale', value: data.funnel.sales, color: 'bg-purple-500', icon: Trophy },
    { label: '7d Retained', value: data.funnel.retention, color: 'bg-amber-500', icon: Activity },
  ].map((item, idx, arr) => ({
    ...item,
    percent: idx === 0 ? 100 : Math.round((item.value / arr[0].value) * 100) || 0
  }));

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-1">Page Analytics</h1>
          <p className="text-text-secondary">Understand how users move through Sabi24.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="h-10 px-4 bg-bg-card border border-border-primary rounded-xl text-xs font-bold text-text-secondary flex items-center gap-2">
             <Calendar size={14} /> Last 7 Days
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Most Visited Chart */}
        <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-text-primary">Most Visited Pages</h2>
            <BarChart2 className="text-text-muted" size={20} />
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={data.mostVisited} margin={{ left: 20, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border-primary)" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 10 }} />
                <YAxis 
                  dataKey="path" 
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
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                  {data.mostVisited.map((_, index: number) => (
                    <Cell key={index} fill='var(--sabi-green)' fillOpacity={1 - (index * 0.08)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Funnel */}
        <div className="space-y-6">
          <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-text-primary mb-8">User Conversion Funnel</h2>
            <div className="space-y-5">
              {funnelItems.map((item, i) => (
                <div key={item.label} className="relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${item.color} flex items-center justify-center text-white`}>
                        <item.icon size={16} />
                      </div>
                      <span className="text-sm font-bold text-text-primary">{item.label}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-text-primary">{item.value}</div>
                      <div className="text-[10px] font-bold text-text-muted">{item.percent}%</div>
                    </div>
                  </div>
                  <div className="h-3 w-full bg-bg-secondary rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`h-full ${item.color}`}
                    />
                  </div>
                  {i < funnelItems.length - 1 && (
                    <div className="absolute left-4 -bottom-4 w-0.5 h-3 bg-border-primary" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-10 p-4 rounded-2xl bg-sabi-green/10 border border-sabi-green/20">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-sabi-green" size={20} />
                <div>
                  <p className="text-xs font-bold text-text-primary">Overall Conversion</p>
                  <p className="text-xl font-black text-sabi-green">{funnelItems[3].percent}%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-bg-card border border-border-primary rounded-3xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-text-primary mb-4">Device Usage</h2>
            <div className="flex items-center gap-6">
               <div className="flex-1 flex items-center gap-3 p-4 rounded-2xl bg-bg-secondary border border-border-primary">
                 <Smartphone className="text-blue-500" size={24} />
                 <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase">Mobile</p>
                    <p className="text-lg font-bold text-text-primary">94%</p>
                 </div>
               </div>
               <div className="flex-1 flex items-center gap-3 p-4 rounded-2xl bg-bg-secondary border border-border-primary opacity-50">
                 <Loader2 size={24} className="text-text-muted" />
                 <div>
                    <p className="text-[10px] font-bold text-text-muted uppercase">Desktop</p>
                    <p className="text-lg font-bold text-text-primary">6%</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserPlus(props: React.SVGProps<SVGSVGElement>) {
  return <Users {...props} />;
}

function Activity(props: React.SVGProps<SVGSVGElement>) {
  return <BarChart2 {...props} />;
}
