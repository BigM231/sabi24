"use client";

import { useState, useEffect, useCallback } from "react";
import { NumberPad } from "@/components/trader/NumberPad";
import { useTraderStore, Expense } from "@/stores/trader";
import { offlineStore } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCurrency } from "@/hooks/useCurrency";

const expenseCategories = [
  { id: 'stock', label: 'Stock', icon: '🛒', color: 'bg-info/10 text-info border-info/20' },
  { id: 'transport', label: 'Transport', icon: '🚗', color: 'bg-warning/10 text-warning border-warning/20' },
  { id: 'rent', label: 'Rent', icon: '🏠', color: 'bg-purple-500/10 text-purple-500 border-purple-500/20' },
  { id: 'utilities', label: 'Utilities', icon: '💡', color: 'bg-sabi-gold/10 text-sabi-gold border-sabi-gold/20' },
  { id: 'phone', label: 'Phone/Data', icon: '📱', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
  { id: 'staff', label: 'Staff', icon: '👥', color: 'bg-orange-500/10 text-orange-500 border-orange-500/20' },
  { id: 'packaging', label: 'Packaging', icon: '📦', color: 'bg-pink-500/10 text-pink-500 border-pink-500/20' },
  { id: 'other', label: 'Other', icon: '⚙️', color: 'bg-border-primary text-text-primary border-border-primary' },
];

export default function ExpenseTracker() {
  const [amountStr, setAmountStr] = useState("0");
  const [categoryId, setCategoryId] = useState("stock");
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const { addExpense, todayExpenses, todayExpenseTotal, loadTodayData } = useTraderStore();
  const [monthlyTotal, setMonthlyTotal] = useState(0);
  const supabase = createClient();
  const { format } = useCurrency();

  const fetchData = useCallback(async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const firstDayOfMonth = new Date();
    firstDayOfMonth.setDate(1);
    firstDayOfMonth.setHours(0, 0, 0, 0);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // 1. Fetch Today's Synced Expenses
      const { data: todaySynced } = await supabase
        .from('expenses')
        .select('*')
        .eq('user_id', user.id)
        .gte('expense_date', `${todayStr}T00:00:00`)
        .lte('expense_date', `${todayStr}T23:59:59`)
        .order('expense_date', { ascending: false });

      // 2. Fetch Month's Total
      const { data: monthData } = await supabase
        .from('expenses')
        .select('amount')
        .eq('user_id', user.id)
        .gte('expense_date', firstDayOfMonth.toISOString());

      // 3. Merge Local Unsynced
      const pendingExpenses = await offlineStore.getAll('pending_expenses') as unknown as Expense[];
      const todayPending = pendingExpenses.filter(e => !e.synced && e.expense_date?.startsWith(todayStr));
      const allPending = pendingExpenses.filter(e => !e.synced);

      // Month Calculation (Synced + All Pending)
      const syncedMonthSum = (monthData || []).reduce((sum, e) => sum + Number(e.amount), 0);
      const pendingMonthSum = allPending
        .filter(e => new Date(e.expense_date) >= firstDayOfMonth)
        .reduce((sum, e) => sum + Number(e.amount), 0);
      
      setMonthlyTotal(syncedMonthSum + pendingMonthSum);

      // Update today's view
      const allTodayMap = new Map();
      [...(todaySynced || []), ...todayPending].forEach(e => allTodayMap.set(e.id, e));
      
      // We don't want to overwrite sales if we are just on expenses page, 
      // but loadTodayData takes (sales, expenses). 
      // We should probably just pass the current sales from the store.
      const currentSales = useTraderStore.getState().todaySales;
      loadTodayData(currentSales, Array.from(allTodayMap.values()));
      
    } catch (e) {
      console.error("Error fetching expenses", e);
    }
  }, [supabase, loadTodayData]);

  useEffect(() => {
    // Call async fetchData in a microtask to avoid potential synchronous render issues
    Promise.resolve().then(() => fetchData());
  }, [fetchData]);

  const handleInput = (digit: string) => {
    setAmountStr(prev => {
      if (digit === '.' && prev.includes('.')) return prev;
      if (prev === "0" && digit !== '.') return digit;
      if (prev.length > 10) return prev;
      return prev + digit;
    });
  };

  const handleDelete = () => setAmountStr(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
  const handleClear = () => {
    setAmountStr("0");
    setNote("");
  };

  const formatAmount = (val: string | number) => {
    if (!val) return "0";
    const str = val.toString();
    const parts = str.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
  };

  const amountNumber = parseFloat(amountStr) || 0;

  const handleSaveExpense = async () => {
    if (amountNumber === 0 || isSaving) return;
    setIsSaving(true);
    if (navigator.vibrate) navigator.vibrate([20, 50, 20]);

    const { data: { user } } = await supabase.auth.getUser();
    const selectedCat = expenseCategories.find(c => c.id === categoryId);

    const expenseRecord: Expense = {
      id: crypto.randomUUID(),
      amount: amountNumber,
      category_id: categoryId,
      category_name: selectedCat?.label || "Other",
      note: note.trim(),
      expense_date: new Date().toISOString(),
      synced: false
    };

    // 1. INSTANT OFFLINE
    await offlineStore.add('pending_expenses', expenseRecord as unknown as { [key: string]: unknown; id: string });
    
    // 2. INSTANT STATE
    addExpense(expenseRecord);

    // 3. CELEBRATION
    setIsSaving(false);
    setShowCelebration(true);
    
    // 4. BACKGROUND SYNC
    if (user) {
      supabase.from('expenses').insert({
        ...expenseRecord,
        user_id: user.id
      }).then(({ error }) => {
        if (!error) offlineStore.update('pending_expenses', expenseRecord.id, { synced: true });
      });
    }

    setTimeout(() => {
      setShowCelebration(false);
      setAmountStr("0");
      setNote("");
      // Category remains sticky
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-[100dvh] bg-bg-primary max-w-md mx-auto relative overflow-hidden">
      
      {/* Celebration Overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-bg-primary/95 backdrop-blur-sm"
          >
            <div className="text-center">
              <div className="w-24 h-24 mx-auto rounded-full bg-danger/20 flex items-center justify-center text-danger mb-6">
                <Check strokeWidth={3} size={48} />
              </div>
              <h2 className="text-3xl font-bold text-danger mb-2">Saved!</h2>
              <p className="text-xl font-medium text-text-primary">
                {format(amountNumber)} recorded
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between p-4 pb-0 z-10">
        <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">EXPENSES</h1>
        <div className="w-8"></div>
      </div>

      <div className="px-6 py-4 flex flex-col items-center">
        <div className="text-sm font-bold text-text-muted uppercase tracking-wider mb-1">This Month</div>
        <div className="text-4xl font-bold text-text-primary">{format(monthlyTotal)}</div>
      </div>

      <div className="h-px bg-border-primary mx-4 mb-4"></div>

      <div className="flex-1 overflow-y-auto px-4 pb-32">
        {/* Category Grid */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {expenseCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setCategoryId(cat.id);
                if (navigator.vibrate) navigator.vibrate(10);
              }}
              className={`flex flex-col items-center justify-center py-3 rounded-2xl transition-all border-2 ${
                categoryId === cat.id 
                  ? 'border-text-primary bg-bg-secondary shadow-sm scale-100' 
                  : 'border-transparent hover:bg-bg-secondary scale-95 opacity-80'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl mb-1 ${cat.color} ${categoryId === cat.id ? 'ring-2 ring-border-primary ring-offset-2 ring-offset-bg-primary' : ''}`}>
                {cat.icon}
              </div>
              <span className={`text-[10px] font-bold ${categoryId === cat.id ? 'text-text-primary' : 'text-text-muted'}`}>
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Input Block */}
        <div className="bg-bg-card border-2 border-border-primary rounded-3xl p-4 sm:p-5 shadow-sm mb-6">
          <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Amount</div>
          <div className="text-4xl sm:text-5xl font-bold text-text-primary tabular-nums tracking-tight mb-4">
            {format(amountNumber || 0)}
          </div>
          
          <div className="-mx-4 -mb-4 border-t border-border-primary pt-2">
            <NumberPad onInput={handleInput} onDelete={handleDelete} onClear={handleClear} />
          </div>
        </div>

        {/* Note */}
        <div className="mb-6">
          <input 
            type="text" 
            placeholder="Note (optional) e.g. Transport to Balogun" 
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-bg-secondary border border-border-primary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-text-primary"
          />
        </div>

        {/* Save CTA */}
        <button
          onClick={handleSaveExpense}
          disabled={amountNumber === 0 || isSaving}
          className={`
            w-full h-16 rounded-2xl text-xl font-bold flex items-center justify-center gap-2
            transition-all active:scale-[0.98] focus:outline-none mb-10
            ${amountNumber === 0 
              ? 'bg-bg-secondary text-text-muted cursor-not-allowed border-2 border-border-primary'
              : 'bg-text-primary text-bg-primary shadow-lg'
            }
          `}
        >
          {isSaving ? (
            <Loader2 className="animate-spin" size={28} />
          ) : (
             '✅ SAVE EXPENSE'
          )}
        </button>

        {/* Recent List */}
        {todayExpenses.length > 0 && (
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px bg-border-primary flex-1"></div>
              <h2 className="text-xs font-bold text-text-muted uppercase tracking-wider">Today&apos;s Expenses</h2>
              <div className="h-px bg-border-primary flex-1"></div>
            </div>
            
            <div className="bg-bg-card border border-border-primary rounded-3xl overflow-hidden divide-y divide-border-primary">
              {todayExpenses.map((expense) => {
                const catInfo = expenseCategories.find(c => c.id === expense.category_id);
                return (
                  <div key={expense.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${catInfo?.color || expenseCategories[7].color}`}>
                        {catInfo?.icon || '⚙️'}
                      </div>
                      <div>
                        <div className="font-bold text-text-primary leading-tight">
                          {catInfo?.label || "Other"}
                        </div>
                        <div className="text-xs text-text-muted truncate max-w-[150px]">
                          {expense.note || "No note"}
                        </div>
                      </div>
                    </div>
                    <div className="text-lg font-bold tabular-nums text-text-primary">
                      {format(expense.amount)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
