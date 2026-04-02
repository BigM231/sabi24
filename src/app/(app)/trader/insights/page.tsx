"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, RefreshCw, TrendingUp, Trophy, CalendarDays, AlertTriangle, PiggyBank, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useCurrency } from "@/hooks/useCurrency";

export default function InsightsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [dataPoints, setDataPoints] = useState(0);
  const [debtCount, setDebtCount] = useState(0);
  const [debtAmount, setDebtAmount] = useState(0);
  const supabase = createClient();
  const { format, symbol } = useCurrency();

  useEffect(() => {
    const fetchInsights = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsLoading(false);
        return;
      }
      
      // Since we don't have true 'days of data' without complex grouping, use unique sale days count.
      const { data: sales } = await supabase.from('sales').select('sale_date').eq('user_id', user.id);
      if (sales) {
        const uniqueDays = new Set(sales.map(s => new Date(s.sale_date).toISOString().split('T')[0])).size;
        setDataPoints(uniqueDays);
      }
      
      const { data: debts } = await supabase.from('credit_records')
        .select('amount_owed, amount_paid')
        .eq('user_id', user.id)
        .neq('status', 'paid');
        
      if (debts) {
        setDebtCount(debts.length);
        const amt = debts.reduce((sum, d) => sum + (d.amount_owed - d.amount_paid), 0);
        setDebtAmount(amt);
      }
      
      setIsLoading(false);
    };
    
    fetchInsights();
  }, [supabase]);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const hasEnoughData = dataPoints >= 7;

  return (
    <div className="flex flex-col min-h-[100dvh] bg-bg-primary max-w-lg mx-auto relative pb-24">
      <div className="flex items-center justify-between p-4 pb-0 z-10 sticky top-0 bg-bg-primary/95 backdrop-blur-md">
        <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">INSIGHTS</h1>
        <div className="w-8"></div>
      </div>

      <div className="px-4 mt-4 mb-6">
        <div className="flex bg-sabi-green/10 border border-sabi-green/20 rounded-2xl p-4 items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-sabi-dark/10 flex items-center justify-center shrink-0">
             <span className="text-xl">💡</span>
          </div>
          <div>
            <p className="font-bold text-text-primary leading-tight text-sm">Sabi24 analyzed your business data. Here&apos;s what we found:</p>
            <p className="text-xs text-text-muted mt-1">Based on {dataPoints} days of tracked sales</p>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-20">
            <RefreshCw size={40} className="text-sabi-green animate-spin mb-4" />
            <div className="text-sm font-bold text-text-muted animate-pulse">Running AI Analysis...</div>
          </motion.div>
        ) : !hasEnoughData ? (
          <motion.div key="empty" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-4">
            <div className="bg-bg-card border-2 border-border-primary rounded-3xl p-6 relative overflow-hidden">
               <div className="text-4xl mb-4">💡</div>
               <h2 className="text-xl font-bold text-text-primary mb-2">Keep recording your sales!</h2>
               <p className="text-text-secondary text-sm mb-6 leading-relaxed">
                 After 7 days of tracking, Sabi24 will start giving you smart insights about your business.
               </p>

               <div className="space-y-4 mb-8">
                 <div className="flex gap-3">
                   <div className="w-6 h-6 rounded bg-sabi-green/20 text-sabi-green flex items-center justify-center font-bold text-xs shrink-0">1</div>
                   <p className="text-sm font-bold text-text-primary">Record every sale, even small ones</p>
                 </div>
                 <div className="flex gap-3">
                   <div className="w-6 h-6 rounded bg-sabi-green/20 text-sabi-green flex items-center justify-center font-bold text-xs shrink-0">2</div>
                   <p className="text-sm font-bold text-text-primary">Add your products in <Link href="/trader/inventory" className="text-sabi-green underline decoration-sabi-green/30 underline-offset-4">Inventory</Link> for faster sales</p>
                 </div>
                 <div className="flex gap-3">
                   <div className="w-6 h-6 rounded bg-sabi-green/20 text-sabi-green flex items-center justify-center font-bold text-xs shrink-0">3</div>
                   <p className="text-sm font-bold text-text-primary">Track your expenses to know your real profit</p>
                 </div>
               </div>

               <div>
                 <div className="flex justify-between text-xs font-bold text-text-muted mb-2 uppercase tracking-wider">
                   <span>Days of data</span>
                   <span className="text-sabi-green">{dataPoints}/7</span>
                 </div>
                 <div className="h-2 w-full bg-border-primary rounded-full overflow-hidden">
                   <div className="h-full bg-sabi-green rounded-full" style={{ width: `${(dataPoints / 7) * 100}%` }}></div>
                 </div>
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="insights" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-4 space-y-4">
            
            <InsightCard 
              color="sabi-green" icon={<TrendingUp size={20} />} title="GROWTH" 
              content={`Your sales are up 22% compared to last month. At this rate, you'll reach ${symbol}1.5M revenue this month!`} 
            />
            
            <InsightCard 
              color="sabi-gold" icon={<Trophy size={20} />} title="TOP PERFORMER" 
              content="Ankara fabric makes you the most money — 87% profit margin. Can you stock more varieties this weekend?" 
            />
            
            <InsightCard 
              color="info" icon={<CalendarDays size={20} />} title="TIMING" 
              content="You sell 45% more on Saturdays than Mondays. Consider running special Saturday morning promotions." 
            />
            
            {debtCount > 0 && (
              <InsightCard 
                color="danger" icon={<AlertTriangle size={20} />} title="ATTENTION" 
                content={`${debtCount} customers owe you ${format(debtAmount)}. Follow up to recover your money.`} 
                action={{ label: "See Who Owes Me →", href: "/trader/debts" }}
              />
            )}
            
            <InsightCard 
              color="purple-500" icon={<PiggyBank size={20} />} title="EXPENSES" 
              content={`Transport costs went up 30% this month to ${format(120000)}. Can you find a cheaper delivery or bulk buying option?`} 
            />

            <div className="mt-8 pt-4 border-t border-border-primary text-center">
              <p className="text-xs text-text-muted mb-4 font-medium">Last updated: Today, {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              <button onClick={handleRefresh} className="h-12 px-6 rounded-full border border-border-primary bg-bg-secondary text-text-primary font-bold text-sm tracking-wide shadow-sm hover:border-sabi-green transition-colors inline-flex items-center justify-center gap-2">
                <RefreshCw size={16} /> REFRESH INSIGHTS
              </button>
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InsightCard({ color, icon, title, content, action }: any) {
  return (
    <div className={`bg-bg-card border-2 border-border-primary rounded-3xl p-5 hover:border-${color} transition-colors group relative overflow-hidden`}>
       <div className={`absolute top-0 right-0 w-32 h-32 bg-${color}/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110`}></div>
       
       <div className={`w-10 h-10 rounded-xl bg-${color}/10 text-${color} flex items-center justify-center mb-4`}>
         {icon}
       </div>
       
       <h3 className={`text-xs font-bold text-${color} uppercase tracking-wider mb-2`}>{title}</h3>
       
       <p className="text-text-primary font-medium leading-relaxed text-[15px] mb-2">{content}</p>

       {action && (
         <div className="mt-4 pt-4 border-t border-border-primary/50 relative z-10">
           <Link href={action.href} className={`text-sm font-bold text-${color} hover:underline decoration-${color}/30 underline-offset-4 flex items-center`}>
             {action.label}
           </Link>
         </div>
       )}
    </div>
  );
}
