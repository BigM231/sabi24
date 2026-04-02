"use client";

import { useEffect, useState, useCallback } from "react";
import { useTraderStore, Sale, Expense } from "@/stores/trader";
import { offlineStore } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
import { Plus, BarChart3, Receipt, Box, Users, Lightbulb, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useCurrency } from "@/hooks/useCurrency";

export default function TraderDashboard() {
  const { todaySales, todayTotal, todayExpenseTotal, todayProfit, loadTodayData, debtCount, setDebtCount } = useTraderStore();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const supabase = createClient();
  const { format, symbol } = useCurrency();

  const fetchData = useCallback(async () => {
    setIsRefreshing(true);
    const todayStr = new Date().toISOString().split('T')[0];
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. Fetch Synced Sales
      const { data: syncedSales } = await supabase
        .from('sales')
        .select('*')
        .eq('user_id', user.id)
        .gte('sale_date', `${todayStr}T00:00:00`)
        .lte('sale_date', `${todayStr}T23:59:59`)
        .order('sale_date', { ascending: false });

      // 2. Fetch Synced Expenses
      const { data: syncedExpenses } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .gte('expense_date', `${todayStr}T00:00:00`)
        .lte('expense_date', `${todayStr}T23:59:59`);

      // 3. Merge Local Unsynced Data
      const pendingSales = await offlineStore.getAll('pending_sales') as unknown as any[] as Sale[];
      const todayPendingSales = pendingSales.filter(s => !s.synced && s.sale_date?.startsWith(todayStr));
      
      const pendingExpenses = await offlineStore.getAll('pending_expenses') as unknown as any[] as Expense[];
      const todayPendingExpenses = pendingExpenses.filter(e => !e.synced && e.expense_date?.startsWith(todayStr));

      // 4. Fetch Debt Count
      const { data: debts } = await supabase
        .from('credit_records')
        .select('id')
        .eq('user_id', user.id)
        .neq('status', 'paid');
      
      if (debts) setDebtCount(debts.length);

      // Dedup
      const allSalesMap = new Map();
      [...(syncedSales || []), ...todayPendingSales].forEach(s => allSalesMap.set(s.id, s));
      
      const allExpensesMap = new Map();
      [...(syncedExpenses || []), ...todayPendingExpenses].forEach(e => allExpensesMap.set(e.id, e));

      loadTodayData(
        Array.from(allSalesMap.values()).sort((a, b) => new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime()),
        Array.from(allExpensesMap.values())
      );
    } catch (e) {
      console.error("Offline or error fetching", e);
      // Even if offline, the local Zustand state persists or we just load from IDB
      const pendingSales = await offlineStore.getAll('pending_sales') as unknown as any[] as Sale[];
      const todayPendingSales = pendingSales.filter(s => s.sale_date?.startsWith(todayStr));
      loadTodayData(
        todayPendingSales.sort((a, b) => new Date(b.sale_date).getTime() - new Date(a.sale_date).getTime()),
        []
      );
    } finally {
      setIsRefreshing(false);
    }
  }, [supabase, loadTodayData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const formatAmount = (val: number) => {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);
  };

  const getPaymentIcon = (method: string) => {
    switch (method) {
      case 'cash': return '💰';
      case 'transfer': return '📱';
      case 'pos': return '💳';
      case 'credit': return '⏳';
      default: return '💰';
    }
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="min-h-[100dvh] pb-24 max-w-lg mx-auto bg-bg-primary">
      {/* Pull to Refresh trigger simulation */}
      <div className="flex justify-center -mt-2 mb-2">
        <button 
          onClick={fetchData}
          disabled={isRefreshing}
          className="bg-bg-secondary border border-border-primary text-text-muted hover:text-text-primary p-2 rounded-full shadow-sm"
        >
          <RefreshCw size={16} className={isRefreshing ? "animate-spin text-sabi-green" : ""} />
        </button>
      </div>

      {/* Summary Card */}
      <div className="mx-4 p-6 sm:p-8 rounded-3xl bg-bg-card border-2 border-border-primary shadow-sm relative overflow-hidden transition-all">
        <div className="absolute top-0 right-0 w-40 h-40 bg-sabi-green/5 rounded-full -mr-20 -mt-20"></div>
        <div className="text-xs sm:text-sm font-bold text-text-muted mb-2 uppercase tracking-wider relative z-10 flex items-center gap-2">
          TODAY <div className="w-1 h-1 rounded-full bg-border-primary"></div> {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </div>
        
        <div className="text-4xl sm:text-5xl font-bold text-text-primary mb-1 tracking-tight relative z-10 tabular-nums">
          {format(todayTotal)}
        </div>
        
        <div className="text-sm font-medium text-text-secondary mb-8 relative z-10">
          {todaySales.length} sale{todaySales.length !== 1 ? 's' : ''} today
        </div>
        
        <div className="grid grid-cols-2 gap-3 sm:gap-4 relative z-10 text-sm">
           <Link href="/trader/expenses" className="p-4 rounded-2xl bg-bg-secondary border border-border-primary hover:border-text-muted transition-colors group">
             <div className="text-xs font-bold text-text-muted uppercase tracking-wide mb-1 flex justify-between items-center">
               Expenses <span className="group-hover:translate-x-1 transition-transform">→</span>
             </div>
             <div className="text-xl font-bold text-danger tabular-nums">
               {format(todayExpenseTotal)}
             </div>
           </Link>
           <div className={`p-4 rounded-2xl border ${todayProfit >= 0 ? 'bg-sabi-green/10 border-sabi-green/20' : 'bg-danger/10 border-danger/20'}`}>
             <div className="text-xs font-bold text-text-muted uppercase tracking-wide mb-1 flex items-center justify-between">
               Profit
             </div>
             <div className={`text-xl font-bold tabular-nums flex items-center gap-1 ${todayProfit >= 0 ? 'text-sabi-green' : 'text-danger'}`}>
               {format(todayProfit)} {todayProfit >= 0 && <span className="text-base">✅</span>}
             </div>
           </div>
        </div>
      </div>

      {/* Primary CTA */}
      <div className="mx-4 mt-6">
        <Link 
          href="/trader/sell"
          className="w-full h-16 rounded-2xl sabi-gradient-green text-white text-xl font-bold shadow-lg shadow-sabi-green/20 hover:shadow-sabi-green/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Plus size={20} />
          </div>
          RECORD SALE
        </Link>
      </div>

      {/* Insight */}
      <div className="mx-4 mt-8 mb-4">
        <div className="bg-sabi-gold/10 border border-sabi-gold/20 rounded-2xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-sabi-gold/20 flex items-center justify-center text-sabi-gold shrink-0">
            <Lightbulb size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-sabi-gold-text mb-1">Insight of the Day</h3>
            <p className="text-sm text-text-primary leading-relaxed">
              {todaySales.length > 0 
                ? `You've made ${todaySales.length} sales today worth ${format(todayTotal)}. ${todayProfit > 0 ? "Great job on the profit!" : "Keep recording your expenses to see real profit."}`
                : "Record your first sale of the day to get smart business insights!"}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="mx-4 mt-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px bg-border-primary flex-1"></div>
          <h2 className="text-sm font-bold text-text-muted uppercase tracking-wider">Quick Links</h2>
          <div className="h-px bg-border-primary flex-1"></div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[
             { icon: BarChart3, label: 'Reports', color: 'text-info', bg: 'bg-info/10', href: '/trader/reports' },
             { icon: Receipt, label: 'Expenses', color: 'text-danger', bg: 'bg-danger/10', href: '/trader/expenses' },
             { icon: Box, label: 'Inventory', color: 'text-sabi-gold', bg: 'bg-sabi-gold/10', href: '/trader/inventory' },
             { icon: Users, label: 'Who Owes Me', color: 'text-warning', bg: 'bg-warning/10', href: '/trader/debts', badge: debtCount },
          ].map(link => (
            <Link key={link.label} href={link.href || "#"} className="bg-bg-card border border-border-primary rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:border-sabi-green hover:shadow-sm transition-all group">
              <div className={`relative w-12 h-12 rounded-full ${link.bg} ${link.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <link.icon size={24} />
                {link.badge && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-danger text-white text-xs font-bold flex items-center justify-center border-2 border-bg-card">
                    {link.badge}
                  </div>
                )}
              </div>
              <span className="text-sm font-bold text-text-primary">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Today's Sales */}
      <div className="mx-4 mt-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px bg-border-primary flex-1"></div>
          <h2 className="text-sm font-bold text-text-muted uppercase tracking-wider">Today&apos;s Sales</h2>
          <div className="h-px bg-border-primary flex-1"></div>
        </div>

        {todaySales.length === 0 ? (
          <div className="text-center py-10 bg-bg-card border border-border-primary border-dashed rounded-3xl">
            <p className="text-text-muted font-medium">No sales recorded today yet.</p>
          </div>
        ) : (
          <div className="bg-bg-card border border-border-primary rounded-3xl overflow-hidden divide-y divide-border-primary">
            {todaySales.map((sale) => (
              <div key={sale.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-bg-secondary transition-colors cursor-pointer group">
                <div>
                  <div className="font-bold text-text-primary text-base mb-0.5 group-hover:text-sabi-green transition-colors flex items-center gap-2">
                    {sale.product_name || "Quick sale"}
                    {sale.payment_method === 'credit' && (
                       <span className="px-2 py-0.5 bg-warning/10 text-warning text-[10px] uppercase rounded-sm">Credit</span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-text-muted flex items-center gap-2">
                    {formatTime(sale.sale_date)}
                    {!sale.synced && <span className="w-1.5 h-1.5 rounded-full bg-info" title="Offline pending"></span>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xl sm:text-2xl font-bold tabular-nums text-text-primary">
                    {format(sale.amount)}
                  </div>
                  <div className="text-2xl opacity-80" aria-label={sale.payment_method}>
                    {getPaymentIcon(sale.payment_method)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
