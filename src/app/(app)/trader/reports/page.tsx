"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Share2, TrendingUp, Trophy, Calendar, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useTheme } from 'next-themes';
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useCurrency } from "@/hooks/useCurrency";

type Period = 'This Week' | 'This Month' | 'Last Month';
type Mode = 'simple' | 'standard';

export default function ReportsPage() {
  const [period, setPeriod] = useState<Period>('This Month');
  const [mode, setMode] = useState<Mode>('simple');
  const { theme } = useTheme();
  
  const isDark = theme === 'dark';
  const colors = {
    grid: isDark ? 'rgba(255,255,255,0.08)' : '#E2E8F0',
    text: isDark ? '#94A3B8' : '#64748B',
    tooltipBg: isDark ? '#1E293B' : '#FFFFFF',
    tooltipBorder: isDark ? 'rgba(255,255,255,0.1)' : '#E2E8F0',
    green: '#22C55E'
  };

  const [totalSales, setTotalSales] = useState(0);
  const [totalCosts, setTotalCosts] = useState(0);
  const [profit, setProfit] = useState(0);
  const [bestProduct, setBestProduct] = useState("N/A");
  const [bestProductAmt, setBestProductAmt] = useState(0);
  const [busiestDay, setBusiestDay] = useState("N/A");
  const [busiestDayPct, setBusiestDayPct] = useState(0);
  const [chartData, setChartData] = useState<{day:string, amount:number}[]>([]);
  const [expensesBreakdown, setExpensesBreakdown] = useState<{cat:string, icon:string, amt:number, pct:number}[]>([]);
  
  const supabase = createClient();
  const { format, formatCompact } = useCurrency();
  
  useEffect(() => {
    const fetchReportData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      const startDate = new Date();
      if (period === 'This Week') {
        const day = startDate.getDay() || 7;
        startDate.setDate(startDate.getDate() - day + 1);
        startDate.setHours(0,0,0,0);
      } else if (period === 'This Month') {
        startDate.setDate(1);
        startDate.setHours(0,0,0,0);
      } else if (period === 'Last Month') {
        startDate.setMonth(startDate.getMonth() - 1);
        startDate.setDate(1);
        startDate.setHours(0,0,0,0);
      }
      
      let endDate = new Date();
      if (period === 'Last Month') {
        endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0, 23, 59, 59);
      }
      
      const { data: sales } = await supabase
        .from('sales')
        .select('amount, product_name, sale_date')
        .eq('user_id', user.id)
        .gte('sale_date', startDate.toISOString())
        .lte('sale_date', endDate.toISOString());
        
      const { data: expenses } = await supabase
        .from('expenses')
        .select('amount, category_name, expense_date')
        .eq('user_id', user.id)
        .gte('expense_date', startDate.toISOString())
        .lte('expense_date', endDate.toISOString());
        
      if (!sales || !expenses) return;

      const tSales = sales.reduce((sum, s) => sum + Number(s.amount), 0);
      const tCosts = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
      
      setTotalSales(tSales);
      setTotalCosts(tCosts);
      setProfit(tSales - tCosts);
      
      const prodMap: Record<string, number> = {};
      sales.forEach(s => {
        const name = s.product_name || 'Quick sale';
        prodMap[name] = (prodMap[name] || 0) + Number(s.amount);
      });
      let bp = "N/A", bpa = 0;
      for (const [k, v] of Object.entries(prodMap)) {
        if (v > bpa) { bp = k; bpa = v; }
      }
      setBestProduct(bp);
      setBestProductAmt(bpa);
      
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      // Shift so Mon is first if we wanted, but let's stick to standard JS for simplicity
      const dayMap: Record<string, number> = { Sun:0, Mon:0, Tue:0, Wed:0, Thu:0, Fri:0, Sat:0 };
      sales.forEach(s => {
        const d = new Date(s.sale_date).getDay();
        dayMap[days[d]] += Number(s.amount);
      });
      
      let bd = "N/A", bda = 0;
      for (const [k, v] of Object.entries(dayMap)) {
        if (v > bda) { bd = k; bda = v; }
      }
      setBusiestDay(bd);
      setBusiestDayPct(tSales > 0 ? Math.round((bda / tSales) * 100) : 0);
      setChartData(Object.entries(dayMap).map(([day, amount]) => ({ day, amount })));
      
      const catMap: Record<string, number> = {};
      expenses.forEach(e => {
        const cat = e.category_name || 'Other';
        catMap[cat] = (catMap[cat] || 0) + Number(e.amount);
      });
      const cats = Object.entries(catMap).map(([cat, amt]) => {
        const iconMatch = [['Stock','🛒'], ['Transport','🚗'], ['Rent','🏠'], ['Phone','📱']].find(x => cat.includes(x[0]));
        return { cat, icon: iconMatch ? iconMatch[1] : '💸', amt, pct: tCosts > 0 ? Math.round((amt / tCosts) * 100) : 0 };
      }).sort((a,b) => b.amt - a.amt);
      
      setExpensesBreakdown(cats);
    };
    fetchReportData();
  }, [period, supabase]);

  const handleShare = () => {
    const msg = encodeURIComponent(`📊 My Business Report — ${period}\n\nTotal Sales: ${format(totalSales)}\nTotal Expenses: ${format(totalCosts)}\nProfit: ${format(profit)} ${profit >= 0 ? '✅' : '🔴'}\n\nBest Product: ${bestProduct}\nBusiest Day: ${busiestDay}\n\n— Tracked with Sabi24 💚`);
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-bg-primary max-w-lg mx-auto relative pb-safe">
      <div className="flex items-center justify-between p-4 pb-0 z-10 sticky top-0 bg-bg-primary/95 backdrop-blur-md">
        <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">REPORTS</h1>
        <button onClick={handleShare} className="w-10 h-10 rounded-full flex items-center justify-center text-sabi-green bg-sabi-green/10 hover:bg-sabi-green/20">
          <Share2 size={18} />
        </button>
      </div>

      <div className="px-4 mt-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-none pb-2 fade-edges">
          {['This Week', 'This Month', 'Last Month', 'Custom'].map((p) => (
            <button
              key={p} onClick={() => setPeriod(p as Period)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-colors ${period === p ? 'bg-sabi-green text-white shadow-md' : 'bg-bg-secondary text-text-secondary border border-border-primary hover:border-sabi-green'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-6">
        <div className="bg-bg-card border-2 border-border-primary rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-sabi-green/5 rounded-full -mr-20 -mt-20"></div>
          
          <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-6">
            Period: {period}
          </div>

          <div className="space-y-4 relative z-10 text-lg sm:text-xl font-medium">
            <div className="flex justify-between items-center text-text-primary">
              <span className="text-text-muted">Total Sales:</span>
              <span className="font-bold tabular-nums">{format(totalSales)}</span>
            </div>
            <div className="flex justify-between items-center text-text-primary pb-4 border-b border-border-primary">
              <span className="text-text-muted">Total Costs:</span>
              <span className="font-bold text-danger tabular-nums">{format(totalCosts)}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-bold text-text-primary uppercase tracking-wider text-sm">Your Profit:</span>
              <span className={`font-bold text-3xl sm:text-4xl tabular-nums tracking-tight ${profit >= 0 ? 'text-sabi-green' : 'text-danger'}`}>
                {profit >= 0 ? `${format(profit)} ✅` : `-${format(Math.abs(profit))} 🔴`}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="bg-bg-secondary border border-border-primary rounded-2xl p-4">
            <Trophy size={20} className="text-sabi-gold mb-2" />
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Best Product</div>
            <div className="font-bold text-text-primary leading-tight">{bestProduct}</div>
            <div className="text-xs font-medium text-sabi-green mt-1">{format(bestProductAmt)}</div>
          </div>
          <div className="bg-bg-secondary border border-border-primary rounded-2xl p-4">
            <Calendar size={20} className="text-info mb-2" />
            <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Busiest Day</div>
            <div className="font-bold text-text-primary leading-tight">{busiestDay}</div>
            <div className="text-xs font-medium text-text-muted mt-1">{busiestDayPct}% of sales</div>
          </div>
        </div>
        <div className="bg-sabi-green/10 border border-sabi-green/20 rounded-2xl p-4 flex items-start gap-4">
           <div className="w-10 h-10 rounded-full bg-sabi-green/20 flex items-center justify-center text-sabi-green shrink-0">
             <TrendingUp size={20} />
           </div>
           <div>
             <div className="text-xs font-bold text-sabi-green uppercase tracking-wider mb-1">vs Last Month</div>
             <p className="text-sm font-bold text-text-primary">Up {format(85000)} (+22%) 🎉</p>
             <p className="text-xs text-text-secondary mt-1">You&apos;re making strong progress! Keep recording everyday.</p>
           </div>
        </div>
      </div>

      <div className="mx-4 mt-8 flex justify-center">
        <div className="flex bg-bg-secondary p-1 rounded-2xl border border-border-primary w-full max-w-xs">
           <button onClick={() => setMode('simple')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${mode === 'simple' ? 'bg-bg-card shadow text-text-primary' : 'text-text-muted'}`}>Simple</button>
           <button onClick={() => setMode('standard')} className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${mode === 'standard' ? 'bg-bg-card shadow text-text-primary' : 'text-text-muted'}`}>Detailed</button>
        </div>
      </div>

      <AnimatePresence>
        {mode === 'standard' && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="px-4 mt-8 overflow-hidden space-y-8">
            
            {/* Chart */}
            <div>
              <h3 className="text-xs font-bold text-text-muted uppercase mb-4 tracking-wider flex items-center gap-2">
                <div className="h-px bg-border-primary flex-1"></div> Sales By Day <div className="h-px bg-border-primary flex-1"></div>
              </h3>
              <div className="h-[220px] w-full bg-bg-card border border-border-primary rounded-3xl p-4 pt-6 pb-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid stroke={colors.grid} vertical={false} />
                    <XAxis dataKey="day" axisLine={{ stroke: colors.grid }} tickLine={false} tick={{ fill: colors.text, fontSize: 11, fontWeight: 600 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.text, fontSize: 11 }} tickFormatter={(v) => formatCompact(v)} dx={-10} />
                    <Tooltip cursor={{ fill: colors.grid }} contentStyle={{ backgroundColor: colors.tooltipBg, border: `1px solid ${colors.tooltipBorder}`, borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }} itemStyle={{ color: colors.green }} formatter={(val: any) => format(Number(val))} />
                    <Bar dataKey="amount" fill={colors.green} radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expenses Breakdown */}
            <div>
               <h3 className="text-xs font-bold text-text-muted uppercase mb-4 tracking-wider flex items-center gap-2">
                <div className="h-px bg-border-primary flex-1"></div> Expenses Breakdown <div className="h-px bg-border-primary flex-1"></div>
               </h3>
               <div className="bg-bg-card border border-border-primary rounded-3xl p-5 space-y-4">
                  {expensesBreakdown.length > 0 ? (
                    expensesBreakdown.map(e => (
                      <div key={e.cat}>
                        <div className="flex justify-between items-center mb-1 text-sm">
                           <span className="font-bold text-text-primary flex items-center gap-2">{e.icon} {e.cat}</span>
                           <span className="font-bold text-text-secondary tabular-nums">{format(e.amt)} <span className="text-text-muted text-xs font-normal">({e.pct}%)</span></span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-bg-secondary overflow-hidden">
                           <div className="h-full bg-text-primary" style={{ width: `${e.pct}%` }}></div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-sm font-medium text-text-muted text-center py-4">No expenses recorded</div>
                  )}
               </div>
            </div>

            <div className="pb-10">
               <button onClick={handleShare} className="w-full h-14 rounded-2xl bg-sabi-green/10 text-sabi-green font-bold text-lg flex items-center justify-center gap-2 hover:bg-sabi-green/20 transition-all border border-sabi-green/20">
                 <Download size={20} /> Export Full Report
               </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
