"use client";

import { useState, useEffect } from "react";
import { useTraderStore, Product } from "@/stores/trader";
import { offlineStore } from "@/lib/offline/store";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, Plus, Image as ImageIcon, Search, ChevronDown, Check, Loader2, PackageOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useCurrency } from "@/hooks/useCurrency";

type SortOption = 'recent' | 'margin' | 'stock' | 'alpha';

export default function InventoryPage() {
  const { recentProducts, setProducts } = useTraderStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>('recent');
  const [isAddingMode, setIsAddingMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form State
  const [name, setName] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [buyingPrice, setBuyingPrice] = useState("");
  const [currentStock, setCurrentStock] = useState("");
  const [reorderLevel, setReorderLevel] = useState("5");
  const [isSaving, setIsSaving] = useState(false);
  const { format, symbol } = useCurrency();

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
          .order('updated_at', { ascending: false });
          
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
        setProducts(cached);
      }
    };
    if (recentProducts.length === 0) {
      fetchProducts();
    }
  }, [recentProducts.length, setProducts, supabase]);

  const openAddMode = () => {
    setEditingProduct(null);
    setName("");
    setSellingPrice("");
    setBuyingPrice("");
    setCurrentStock("");
    setReorderLevel("5");
    setIsAddingMode(true);
  };

  const openEditMode = (product: Product) => {
    setEditingProduct(product);
    setName(product.name);
    setSellingPrice(product.selling_price?.toString() || "");
    setBuyingPrice(product.buying_price?.toString() || "");
    setCurrentStock(product.current_stock?.toString() || "");
    setReorderLevel(product.reorder_level?.toString() || "5");
    setIsAddingMode(true);
  };

  const closeForm = () => {
    setIsAddingMode(false);
    setEditingProduct(null);
  };

  const formatAmount = (val: number) => {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(val);
  };

  const handleSaveProduct = async () => {
    if (!name || !sellingPrice || isSaving) return;
    setIsSaving(true);
    
    const { data: { user } } = await supabase.auth.getUser();

    const newProd: Product = {
      id: editingProduct?.id || crypto.randomUUID(),
      name,
      selling_price: parseFloat(sellingPrice),
      buying_price: buyingPrice ? parseFloat(buyingPrice) : null,
      current_stock: currentStock ? parseInt(currentStock) : null,
      reorder_level: reorderLevel ? parseInt(reorderLevel) : null,
    };

    if (editingProduct) {
      setProducts(recentProducts.map(p => p.id === newProd.id ? newProd : p));
    } else {
      setProducts([newProd, ...recentProducts]);
    }
    
    await offlineStore.add('cached_products', newProd as unknown as { [key: string]: unknown; id: string });

    if (user) {
      supabase.from('products').upsert({
        ...newProd,
        user_id: user.id,
        updated_at: new Date().toISOString()
      }).then();
    }

    setIsSaving(false);
    closeForm();
  };

  const handleDeleteProduct = async () => {
    if (!editingProduct || isSaving) return;
    setIsSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    
    setProducts(recentProducts.filter(p => p.id !== editingProduct.id));
    await offlineStore.delete('cached_products', editingProduct.id);
    
    if (user) {
      supabase.from('products')
        .delete()
        .eq('id', editingProduct.id)
        .eq('user_id', user.id)
        .then();
    }
    
    setIsSaving(false);
    closeForm();
  };

  const filteredProducts = recentProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a: Product, b: Product) => {
    if (sortOption === 'alpha') return a.name.localeCompare(b.name);
    if (sortOption === 'stock') {
      const stockA = a.current_stock ?? 9999;
      const stockB = b.current_stock ?? 9999;
      return stockA - stockB;
    }
    if (sortOption === 'margin') {
      const marginA = (a.buying_price && a.selling_price) ? ((a.selling_price - a.buying_price) / a.buying_price) : 0;
      const marginB = (b.buying_price && b.selling_price) ? ((b.selling_price - b.buying_price) / b.buying_price) : 0;
      return marginB - marginA;
    }
    return 0; // recent default
  });

  return (
    <div className="flex flex-col min-h-[100dvh] bg-bg-primary max-w-lg mx-auto relative overflow-hidden pb-safe">
      
      {/* List View */}
      <AnimatePresence>
        {!isAddingMode && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full"
          >
            <div className="flex items-center justify-between p-4 pb-2 z-10 sticky top-0 bg-bg-primary/95 backdrop-blur-md">
              <Link href="/trader/dashboard" className="p-2 -ml-2 text-text-muted hover:text-text-primary">
                <ArrowLeft size={24} />
              </Link>
              <h1 className="text-lg font-bold tracking-tight text-text-muted uppercase">MY PRODUCTS</h1>
              <div className="w-8"></div>
            </div>

            <div className="px-4 mt-2 mb-4">
              <button
                onClick={openAddMode}
                className="w-full h-14 rounded-2xl sabi-gradient-green text-white text-lg font-bold shadow-md shadow-sabi-green/20 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <Plus size={24} /> ADD NEW PRODUCT
              </button>
            </div>

            <div className="px-4 mb-4 flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary text-sm focus:outline-none focus:border-sabi-green"
                />
              </div>
              <div className="relative w-32 border border-border-primary rounded-xl bg-bg-secondary flex items-center shrink-0">
                <select 
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as SortOption)}
                  className="w-full h-full appearance-none bg-transparent pl-3 pr-8 text-xs font-bold text-text-secondary focus:outline-none"
                >
                  <option value="recent">Most Sold</option>
                  <option value="margin">Highest Margin</option>
                  <option value="stock">Low Stock</option>
                  <option value="alpha">A - Z</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 text-text-muted pointer-events-none" />
              </div>
            </div>

            <div className="px-4 flex items-center gap-4 mb-4">
              <div className="h-px bg-border-primary flex-1"></div>
              <h2 className="text-xs font-bold text-text-muted uppercase tracking-wider">
                My Products ({filteredProducts.length})
              </h2>
              <div className="h-px bg-border-primary flex-1"></div>
            </div>

            <div className="px-4 pb-20 space-y-3">
              {sortedProducts.map((product) => {
                const margin = (product.buying_price && product.selling_price) 
                  ? ((product.selling_price - product.buying_price) / product.buying_price * 100)
                  : null;
                const profit = (product.buying_price && product.selling_price)
                  ? product.selling_price - product.buying_price
                  : null;
                const isLowStock = (product.reorder_level !== undefined && product.reorder_level !== null) && 
                                   (product.current_stock !== undefined && product.current_stock !== null) && 
                                   (product.current_stock <= product.reorder_level);

                return (
                  <div 
                    key={product.id}
                    onClick={() => openEditMode(product)}
                    className="flex gap-4 p-4 rounded-2xl bg-bg-card border-2 border-border-primary cursor-pointer hover:border-sabi-green transition-colors"
                  >
                    <div className="w-16 h-16 rounded-xl bg-bg-secondary flex-shrink-0 flex items-center justify-center border border-border-secondary">
                      {product.photo_url ? (
                        <Image src={product.photo_url} alt={product.name} width={64} height={64} className="object-cover w-full h-full rounded-xl" />
                      ) : (
                        <PackageOpen size={28} className="text-text-muted opacity-50" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-text-primary truncate text-base mb-1">{product.name}</h3>
                      
                      <div className="flex gap-4 text-xs">
                        {product.buying_price && (
                          <span className="text-text-muted">
                            Buy: {format(product.buying_price)}
                          </span>
                        )}
                        <span className="text-text-primary font-bold">
                          Sell: {format(product.selling_price || 0)}
                        </span>
                      </div>

                      {profit !== null && (
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-sabi-green font-bold">
                            Profit: {format(profit)}
                          </span>
                          {margin !== null && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-2">
                              ━━━━ <span className="text-sabi-green">{Math.round(margin)}%</span>
                            </span>
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2 mt-1.5">
                        {product.current_stock !== null && (
                          <span className="text-xs text-text-muted font-medium bg-bg-secondary px-2 py-0.5 rounded-full">
                            Stock: {product.current_stock}
                          </span>
                        )}
                        {isLowStock && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/20">
                            ⚠️ Low stock
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add / Edit Sheet */}
      <AnimatePresence>
        {isAddingMode && (
          <motion.div 
            initial={{ opacity: 0, y: 300 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="absolute inset-0 z-50 bg-bg-primary flex flex-col h-full overflow-y-auto"
          >
            <div className="flex items-center justify-between p-4 pb-2 sticky top-0 bg-bg-primary/95 backdrop-blur-md z-10 border-b border-border-primary">
              <button onClick={closeForm} className="font-bold text-text-muted uppercase text-sm px-2 py-1">Cancel</button>
              <h1 className="text-base font-bold text-text-primary">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h1>
              <div className="w-14"></div>
            </div>

            <div className="p-6 pb-32 flex-1 flex flex-col gap-6">
              
              <button className="h-32 rounded-2xl border-2 border-dashed border-border-secondary bg-bg-secondary flex flex-col items-center justify-center text-text-muted hover:border-sabi-green hover:text-sabi-green transition-colors">
                 <ImageIcon size={32} className="mb-2" />
                 <span className="font-bold text-sm">Take Photo</span>
                 <span className="text-xs opacity-70">(or tap to choose)</span>
              </button>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Product Name <span className="text-danger">*</span></label>
                <input 
                  type="text" 
                  value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ankara Fabric"
                  className="w-full h-14 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-sabi-green outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Selling Price <span className="text-danger">*</span></label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold">{symbol}</span>
                  <input 
                    type="number" 
                    value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)}
                    placeholder="15000"
                    className="w-full h-14 pl-12 pr-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-sabi-green outline-none tabular-nums"
                  />
                </div>
                <p className="text-xs text-text-muted mt-1.5">What you charge customers</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Buying Price <span className="font-normal lowercase text-[10px]">(optional)</span></label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted font-bold">{symbol}</span>
                  <input 
                    type="number" 
                    value={buyingPrice} onChange={(e) => setBuyingPrice(e.target.value)}
                    placeholder="8000"
                    className="w-full h-14 pl-12 pr-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-info outline-none tabular-nums"
                  />
                </div>
                <p className="text-xs text-text-muted mt-1.5">What you paid for it (used for profit tracking)</p>
              </div>

              {sellingPrice && buyingPrice && parseFloat(sellingPrice) > parseFloat(buyingPrice) && (
                <div className="bg-sabi-green/10 border border-sabi-green/20 rounded-xl p-4 flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-sabi-green/20 flex items-center justify-center text-sabi-green">✅</div>
                   <div className="text-sm font-medium text-text-primary">
                     You make <span className="font-bold text-sabi-green">{format(parseFloat(sellingPrice) - parseFloat(buyingPrice))} profit</span> per sale!
                   </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Stock <span className="font-normal lowercase text-[10px]">(opt)</span></label>
                  <input 
                    type="number" 
                    value={currentStock} onChange={(e) => setCurrentStock(e.target.value)}
                    placeholder="24"
                    className="w-full h-14 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-sabi-gold outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Alert Level <span className="font-normal lowercase text-[10px]">(opt)</span></label>
                  <input 
                    type="number" 
                    value={reorderLevel} onChange={(e) => setReorderLevel(e.target.value)}
                    placeholder="5"
                    className="w-full h-14 px-4 rounded-xl bg-bg-secondary border border-border-primary text-text-primary font-bold focus:border-sabi-gold outline-none tabular-nums"
                  />
                </div>
              </div>

            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-bg-primary/95 backdrop-blur-md border-t border-border-primary max-w-lg mx-auto">
              {editingProduct && (
                 <button onClick={handleDeleteProduct} disabled={isSaving} className="w-full mb-3 h-12 rounded-xl border border-danger text-danger font-bold uppercase text-sm tracking-wide">
                   Delete Product
                 </button>
              )}
              <button
                onClick={handleSaveProduct}
                disabled={!name || !sellingPrice || isSaving}
                className="w-full h-16 rounded-2xl bg-text-primary text-bg-primary text-lg font-bold shadow-lg disabled:opacity-50 transition-all flex items-center justify-center"
              >
                {isSaving ? <Loader2 size={24} className="animate-spin" /> : '✅ SAVE PRODUCT'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
