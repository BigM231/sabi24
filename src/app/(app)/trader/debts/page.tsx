"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, MessageCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCurrency } from "@/hooks/useCurrency";

interface Debt {
  id: string;
  customer_name: string;
  customer_phone?: string;
  amount_owed: number;
  amount_paid: number;
  due_date: string;
  created_at: string;
}

export default function DebtsPage() {
  const [activeTab, setActiveTab] = useState<'owes_me' | 'paid_me'>('owes_me');
  const [selectedDebt, setSelectedDebt] = useState<Debt | null>(null);
  const [paymentType, setPaymentType] = useState<'full' | 'partial'>('full');
  const [partialAmount, setPartialAmount] = useState("");
  const [method, setMethod] = useState("cash");

  const supabase = createClient();
  const { format, symbol } = useCurrency();
  const [debts, setDebts] = useState<Debt[]>([]);
  const [paidDebts, setPaidDebts] = useState<any[]>([]);

  useEffect(() => {
    const fetchDebts = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      const { data, error } = await supabase
        .from('credit_records')
        .select('*')
        .eq('user_id', user.id)
        .order('due_date', { ascending: true });
        
      if (!error && data) {
        setDebts(data.filter(d => d.status !== 'paid'));
        setPaidDebts(data.filter(d => d.status === 'paid' || d.amount_paid > 0).map(d => ({
          ...d,
          method: 'cash',
          paid_at: d.updated_at,
          type: d.status === 'paid' ? 'full' : 'partial',
          remaining: d.amount_owed - d.amount_paid
        })).sort((a, b) => new Date(b.paid_at).getTime() - new Date(a.paid_at).getTime()));
      }
    };
    fetchDebts();
  }, [supabase]);

  const totalOwed = debts.reduce((sum, d) => sum + (d.amount_owed - d.amount_paid), 0);

  const getStatus = (dueDate: string, nowVal: number) => {
    const days = Math.ceil((new Date(dueDate).getTime() - nowVal) / 86400000);
    if (days < 0) return { category: 'overdue', label: `${Math.abs(days)} days overdue!`, color: 'danger', icon: '🔴' };
    if (days <= 7) return { category: 'week', label: `Due in ${days} days`, color: 'warning', icon: '🟡' };
    return { category: 'future', label: `Due in ${days} days`, color: 'sabi-green', icon: '🟢' };
  };

  const formatAmount = (val: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);

  const handleWhatsApp = (debt: Debt) => {
    const amt = format(debt.amount_owed - debt.amount_paid);
    const dateStr = new Date(debt.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    const msg = `Hi ${debt.customer_name}, this is a friendly reminder about your balance of ${amt} from ${dateStr}. Please let me know when you can settle. Thank you! — Sent with Sabi24`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleRecordPayment = async () => {
    if (!selectedDebt) return;
    
    const paidAmt = paymentType === 'full' ? (selectedDebt.amount_owed - selectedDebt.amount_paid) : parseFloat(partialAmount || "0");
    if (paidAmt <= 0) return;

    if (navigator.vibrate) navigator.vibrate([20, 50, 20]);

    const newAmountPaid = selectedDebt.amount_paid + paidAmt;
    const remaining = selectedDebt.amount_owed - newAmountPaid;
    const newStatus = remaining <= 0 ? 'paid' : 'partial';

    const newPaid = {
      id: crypto.randomUUID(),
      customer_name: selectedDebt.customer_name,
      amount_paid: paidAmt,
      method,
      paid_at: new Date().toISOString(),
      type: paymentType,
      remaining
    };

    setPaidDebts([newPaid, ...paidDebts]);

    if (paymentType === 'full' || remaining <= 0) {
      setDebts(debts.filter(d => d.id !== selectedDebt.id));
    } else {
      setDebts(debts.map(d => d.id === selectedDebt.id ? { ...d, amount_paid: newAmountPaid, status: newStatus } : d));
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      await supabase.from('credit_records').update({
        amount_paid: newAmountPaid,
        status: newStatus,
        updated_at: new Date().toISOString()
      }).eq('id', selectedDebt.id);
    }

    setSelectedDebt(null);
    setPaymentType('full');
    setPartialAmount("");
  };

  // Use state to avoid impure Date.now() call in render body
  const [now] = useState(() => Date.now());
  const overdue = debts.filter(d => getStatus(d.due_date, now).category === 'overdue');
  const thisWeek = debts.filter(d => getStatus(d.due_date, now).category === 'week');
  const future = debts.filter(d => getStatus(d.due_date, now).category === 'future');

  return (
    <div className="flex flex-col min-h-[100dvh] bg-bg-primary max-w-lg mx-auto relative pb-20">
      <div className="flex items-center justify-between p-4 pb-0 z-10 sticky top-0 bg-bg-primary/95 backdrop-blur-md">
        <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">DEBTS</h1>
        <div className="w-8"></div>
      </div>

      <div className="px-4 mt-4">
        <div className="flex p-1 bg-bg-secondary rounded-2xl mb-6 border border-border-primary">
          <button 
            onClick={() => setActiveTab('owes_me')}
            className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'owes_me' ? 'bg-bg-card text-text-primary shadow-sm' : 'text-text-muted'}`}
          >
            Who Owes Me
          </button>
          <button 
            onClick={() => setActiveTab('paid_me')}
            className={`flex-1 py-3 text-sm font-bold uppercase tracking-wider rounded-xl transition-all ${activeTab === 'paid_me' ? 'bg-bg-card text-text-primary shadow-sm' : 'text-text-muted'}`}
          >
            Who Paid Me
          </button>
        </div>
      </div>

      {activeTab === 'owes_me' ? (
        <div className="px-4">
          <div className="bg-danger/10 border-2 border-danger/20 rounded-3xl p-6 mb-8 text-center">
            <h2 className="text-sm font-bold text-danger uppercase tracking-wider mb-1">Total Owed To You</h2>
            <div className="text-4xl font-bold text-danger mb-2 tabular-nums tracking-tight">
               {format(totalOwed)}
            </div>
            <p className="text-sm font-bold text-danger/80">
               {debts.length} customers • {overdue.length} overdue
            </p>
          </div>

          <div className="space-y-6">
            {/* Overdue */}
            {overdue.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-danger uppercase mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-danger animate-pulse"></span>
                  Overdue ({overdue.length})
                </h3>
                <div className="space-y-3">
                  {overdue.map(debt => (
                    <DebtCard key={debt.id} debt={debt} onRemind={() => handleWhatsApp(debt)} onPay={() => setSelectedDebt(debt)} getStatus={(d: string) => getStatus(d, now)} format={format} />
                  ))}
                </div>
              </div>
            )}
            
            {/* This Week */}
            {thisWeek.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-warning uppercase mb-3 flex items-center gap-2 mt-6">
                  <span className="w-2 h-2 rounded-full bg-warning"></span>
                  Due This Week ({thisWeek.length})
                </h3>
                <div className="space-y-3">
                  {thisWeek.map(debt => (
                    <DebtCard key={debt.id} debt={debt} onRemind={() => handleWhatsApp(debt)} onPay={() => setSelectedDebt(debt)} getStatus={(d: string) => getStatus(d, now)} format={format} />
                  ))}
                </div>
              </div>
            )}

            {/* Future */}
            {future.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-sabi-green uppercase mb-3 flex items-center gap-2 mt-6">
                  <span className="w-2 h-2 rounded-full bg-sabi-green"></span>
                  Not Yet Due ({future.length})
                </h3>
                <div className="space-y-3">
                  {future.map(debt => (
                    <DebtCard key={debt.id} debt={debt} onRemind={() => handleWhatsApp(debt)} onPay={() => setSelectedDebt(debt)} getStatus={(d: string) => getStatus(d, now)} format={format} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="px-4">
          <h3 className="text-xs font-bold text-text-muted uppercase mb-4">Recent Payments</h3>
          <div className="space-y-3">
            {paidDebts.map(pd => (
              <div key={pd.id} className="bg-bg-card border-2 border-border-primary rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold text-text-primary mb-1">{pd.customer_name}</div>
                  <div className="text-xs text-text-muted flex items-center gap-1.5">
                    {pd.type === 'full' ? 'Full payment' : `Partial (${format(pd.remaining)} left)`}
                    <span className="w-1 h-1 rounded-full bg-border-secondary"></span>
                    {new Date(pd.paid_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-lg font-bold text-sabi-green tabular-nums">{format(pd.amount_paid)}</div>
                  <div className="text-xl">{pd.method === 'cash' ? '💰' : pbMethodIcon(pd.method)}</div>
                </div>
              </div>
            ))}
            {paidDebts.length === 0 && (
              <div className="text-center py-10 text-text-muted text-sm font-medium border border-dashed border-border-primary rounded-2xl bg-bg-card">
                No payments collected yet.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Payment Bottom Sheet */}
      <AnimatePresence>
        {selectedDebt && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-bg-primary/80 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setSelectedDebt(null)}
          >
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
              className="w-full max-w-lg bg-bg-card border-t border-border-primary rounded-t-[2.5rem] p-6 pb-safe shadow-[0_-10px_40px_rgba(0,0,0,0.1)]"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-center mb-6 text-text-primary">Payment from {selectedDebt.customer_name}</h2>
              
              <div className="bg-bg-secondary rounded-2xl p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-text-muted">Total Owed:</span>
                  <span className="font-bold text-text-primary">{format(selectedDebt.amount_owed)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-text-muted">Already Paid:</span>
                  <span className="font-bold text-text-primary">{format(selectedDebt.amount_paid)}</span>
                </div>
                <div className="h-px bg-border-primary my-2"></div>
                <div className="flex justify-between">
                  <span className="font-bold text-text-primary">Remaining:</span>
                  <span className="font-bold text-danger text-lg">{format(selectedDebt.amount_owed - selectedDebt.amount_paid)}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <label className="flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors bg-bg-card hover:bg-bg-secondary border-border-primary" onClick={() => setPaymentType('full')}>
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentType === 'full' ? 'border-sabi-green text-sabi-green' : 'border-border-secondary'}`}>
                      {paymentType === 'full' && <div className="w-2.5 h-2.5 rounded-full bg-sabi-green" />}
                    </div>
                    <span className="font-bold text-text-primary text-base">Full amount</span>
                  </div>
                  <span className="font-bold text-text-muted">{format(selectedDebt.amount_owed - selectedDebt.amount_paid)}</span>
                </label>

                <label className="flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-colors bg-bg-card hover:bg-bg-secondary border-border-primary" onClick={() => setPaymentType('partial')}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentType === 'partial' ? 'border-sabi-green text-sabi-green' : 'border-border-secondary'}`}>
                      {paymentType === 'partial' && <div className="w-2.5 h-2.5 rounded-full bg-sabi-green" />}
                    </div>
                    <span className="font-bold text-text-primary text-base">Partial payment</span>
                  </div>
                  {paymentType === 'partial' && (
                    <div className="relative mt-2 ml-8">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold">{symbol}</span>
                      <input 
                        type="number" autoFocus
                        value={partialAmount} onChange={e => setPartialAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="w-full h-12 pl-10 pr-4 rounded-lg bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-sabi-green outline-none"
                      />
                    </div>
                  )}
                </label>
              </div>

              <div className="flex gap-2 mb-8">
                 {['cash','transfer','pos'].map(m => (
                   <button key={m} onClick={() => setMethod(m)} className={`flex-1 py-3 font-bold text-xs uppercase tracking-wider rounded-xl transition-all border-2 ${method === m ? 'border-sabi-green bg-sabi-green/10 text-sabi-green' : 'border-border-primary bg-bg-secondary text-text-muted hover:bg-bg-tertiary'}`}>
                      {m === 'cash' ? '💰 ' : m === 'transfer' ? '📱 ' : '💳 '}{m}
                   </button>
                 ))}
              </div>

              <button
                onClick={handleRecordPayment}
                disabled={paymentType === 'partial' && (!partialAmount || parseFloat(partialAmount) <= 0)}
                className="w-full h-16 rounded-2xl bg-text-primary text-bg-primary text-lg font-bold shadow-lg shadow-black/10 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 /> RECORD PAYMENT
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function pbMethodIcon(m: string) { return m === 'transfer' ? '📱' : m === 'pos' ? '💳' : '💰'; }

function DebtCard({ debt, onRemind, onPay, getStatus, format }: { debt: Debt, onRemind: () => void, onPay: () => void, getStatus: (d: string) => { category: string; label: string; color: string; icon: string }, format: (val: number) => string }) {
  const status = getStatus(debt.due_date);
  const remaining = debt.amount_owed - debt.amount_paid;
  
  return (
    <div className="bg-bg-card border-2 border-border-primary rounded-3xl p-5 hover:border-text-muted transition-colors">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-text-primary text-lg flex items-center gap-2">
          {status.icon} {debt.customer_name}
        </h3>
        <span className="text-xl font-bold text-text-primary tabular-nums tracking-tight">
          {format(remaining)}
        </span>
      </div>
      
      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-medium text-text-muted">Due: {new Date(debt.due_date).toLocaleDateString([], {month:'short', day:'numeric'})}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded bg-${status.color}/10 text-${status.color}`}>
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={onRemind} className="h-12 rounded-xl bg-sabi-green/10 text-sabi-green font-bold text-sm flex items-center justify-center gap-2 hover:bg-sabi-green/20 transition-all">
          <MessageCircle size={18} /> Remind
        </button>
        <button onClick={onPay} className="h-12 rounded-xl bg-text-primary text-bg-primary font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-md">
          <CheckCircle2 size={18} /> Mark as Paid
        </button>
      </div>
    </div>
  );
}
