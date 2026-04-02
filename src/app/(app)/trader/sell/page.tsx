"use client";

import { useState, useEffect } from "react";
import { NumberPad } from "@/components/trader/NumberPad";
import { QuickProducts } from "@/components/trader/QuickProducts";
import { useTraderStore, Product, Sale } from "@/stores/trader";
import { offlineStore } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
import { Mic, ArrowLeft, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics/track";
import { useCurrency } from "@/hooks/useCurrency";

const paymentMethods = [
  { id: 'cash', label: 'Cash', icon: '💰' },
  { id: 'transfer', label: 'Transfer', icon: '📱' },
  { id: 'pos', label: 'POS', icon: '💳' },
  { id: 'credit', label: 'Credit', icon: '⏳' },
];

export default function QuickSalePage() {
  const [amountStr, setAmountStr] = useState("0");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  
  const [customerName, setCustomerName] = useState("");
  const { format, symbol } = useCurrency();

  const { addSale, recentProducts, setProducts, refreshPendingCount } = useTraderStore();
  const supabase = createClient();

  useEffect(() => {
    const fetchProducts = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false })
          .limit(10);
          
        if (!error && data) {
          setProducts(data);
          for (const p of data) {
            await offlineStore.add('cached_products', p);
          }
        } else {
          throw new Error('Fallback to cache');
        }
      } catch {
        const cached = await offlineStore.getAll('cached_products') as unknown as Product[];
        setProducts(cached.slice(0, 10));
      }
    };
    fetchProducts();
  }, [setProducts, supabase]);

  const handleInput = (digit: string) => {
    setAmountStr(prev => {
      if (digit === '.' && prev.includes('.')) return prev;
      if (prev === "0" && digit !== '.') return digit;
      // Prevent crazy long numbers
      if (prev.length > 10) return prev;
      return prev + digit;
    });
  };

  const handleDelete = () => {
    setAmountStr(prev => prev.length > 1 ? prev.slice(0, -1) : "0");
  };

  const handleClear = () => {
    setAmountStr("0");
    setSelectedProduct(null);
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    if (product.selling_price) {
      setAmountStr(product.selling_price.toString());
    }
    // Haptic
    if (navigator.vibrate) navigator.vibrate(10);
  };

  const formatAmount = (val: string) => {
    if (!val) return "0";
    const parts = val.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join('.');
  };

  const amountNumber = parseFloat(amountStr) || 0;

  const handleSaveSale = async () => {
    if (amountNumber === 0 || isSaving) return;
    setIsSaving(true);
    if (navigator.vibrate) navigator.vibrate([20, 50, 20]); // Success pattern

    const { data: { user } } = await supabase.auth.getUser();

    const saleRecord: Sale = {
      id: crypto.randomUUID(),
      amount: amountNumber,
      product_id: selectedProduct?.id,
      product_name: selectedProduct?.name || "Quick sale",
      payment_method: paymentMethod,
      sale_date: new Date().toISOString(),
      synced: false
    };

    // 1. INSTANT OFFLINE SAVE
    await offlineStore.add('pending_sales', saleRecord as unknown as { [key: string]: unknown; id: string });
    
    // 2. INSTANT STATE UPDATE
    addSale(saleRecord);

    // 3. TRACK ANALYTICS
    trackEvent('sale_recorded', { amount: amountNumber, payment_method: paymentMethod });

    // 4. CELEBRATION
    setIsSaving(false);
    setShowCelebration(true);
    
    // 5. BACKGROUND SYNC ATTEMPT
    refreshPendingCount();
    
    if (user) {
      supabase.from('sales').insert({
        ...saleRecord,
        user_id: user.id
      }).then(({ error }) => {
        if (!error) {
          offlineStore.update('pending_sales', saleRecord.id, { synced: true });
          refreshPendingCount();
        }
      });
      
      if (paymentMethod === 'credit' && customerName) {
        const debtRecord = {
          id: crypto.randomUUID(),
          user_id: user.id,
          sale_id: saleRecord.id,
          customer_name: customerName,
          amount_owed: amountNumber,
          amount_paid: 0,
          due_date: new Date(Date.now() + 7 * 86400000).toISOString(),
          status: 'outstanding'
        };
        supabase.from('credit_records').insert(debtRecord).then();
      }
    }

    // Reset loop after celebration
    setTimeout(() => {
      setShowCelebration(false);
      setAmountStr("0");
      setSelectedProduct(null);
      setCustomerName("");
      // Keep payment method as is for sticky-velocity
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
              <div className="w-24 h-24 mx-auto rounded-full bg-sabi-green flex items-center justify-center text-white mb-6 shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                <Check strokeWidth={3} size={48} />
              </div>
              <h2 className="text-3xl font-bold text-sabi-green mb-2">Saved!</h2>
              <p className="text-xl font-medium text-text-primary">
                {format(amountNumber)} recorded
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Minimal Header */}
      <div className="flex items-center justify-between p-4 pb-2 z-10">
        <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">SELL</h1>
        <div className="w-8"></div> {/* Spacer */}
      </div>

      {/* Quick Products Strip */}
      <QuickProducts 
        products={recentProducts} 
        onSelect={handleProductSelect}
        onAddNew={() => {}}
        currencySymbol={symbol} 
      />
      
      {/* Amount Display */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 px-6 relative">
        <div className={`transition-all duration-200 ease-out text-center w-full ${amountNumber === 0 ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
          <div className="text-lg text-text-muted font-semibold mb-1">
            {selectedProduct ? selectedProduct.name : 'Amount'}
          </div>
          <div className="text-5xl sm:text-6xl font-bold text-text-primary tabular-nums tracking-tight flex items-start justify-center">
            <span className="truncate">{format(amountNumber || 0)}</span>
          </div>
        </div>
      </div>

      <div className="bg-bg-card rounded-t-[2.5rem] border-t border-border-primary pt-6 pb-safe relative shadow-lg">
        {/* Number Pad */}
        <NumberPad 
          onInput={handleInput} 
          onDelete={handleDelete} 
          onClear={handleClear} 
        />

        {/* Payment Methods */}
        <div className="px-4 py-4 w-full max-w-md mx-auto">
          <div className="flex gap-2">
            {paymentMethods.map(pm => (
              <button
                key={pm.id}
                onClick={() => {
                  setPaymentMethod(pm.id);
                  if (navigator.vibrate) navigator.vibrate(10);
                }}
                className={`flex-1 flex flex-col items-center justify-center py-3 rounded-2xl transition-all active:scale-95 border-2 ${
                  paymentMethod === pm.id 
                    ? 'border-sabi-green bg-sabi-green-bg text-sabi-green shadow-sm' 
                    : 'border-border-primary bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
                }`}
              >
                <span className="text-xl mb-1">{pm.icon}</span>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${paymentMethod === pm.id ? 'text-sabi-green' : 'text-text-muted'}`}>
                  {pm.label}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence>
            {paymentMethod === 'credit' && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3"
              >
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Customer Name (waits to pay)" 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-14 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary focus:border-sabi-green focus:ring-1 focus:ring-sabi-green outline-none"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Done Button */}
        <div className="px-4 pb-4 w-full max-w-md mx-auto">
          <button
            onClick={handleSaveSale}
            disabled={amountNumber === 0 || isSaving || (paymentMethod === 'credit' && !customerName)}
            className={`
              w-full h-16 rounded-2xl text-xl font-bold flex items-center justify-center gap-2
              transition-all active:scale-[0.98] focus:outline-none
              ${amountNumber === 0 
                ? 'bg-bg-secondary text-text-muted cursor-not-allowed border-2 border-border-primary'
                : 'sabi-gradient-green text-white shadow-lg shadow-sabi-green/20'
              }
            `}
          >
            {isSaving ? (
              <Loader2 className="animate-spin" size={28} />
            ) : (
              amountNumber === 0 ? 'ENTER AMOUNT' : '✅ SAVE SALE'
            )}
          </button>

          <button className="w-full flex justify-center mt-4">
             <div className="flex items-center gap-2 text-sm text-text-muted hover:text-sabi-green transition-colors font-medium bg-bg-secondary py-2 px-4 rounded-full border border-border-primary">
                <Mic size={16} /> Say it: &quot;15,000 naira transfer&quot;
             </div>
          </button>
        </div>
      </div>
    </div>
  );
}
