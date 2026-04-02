"use client";

import { Product } from "@/stores/trader";
import { Plus } from "lucide-react";

interface QuickProductsProps {
  products: Product[];
  onSelect: (product: Product) => void;
  onAddNew: () => void;
  currencySymbol: string;
}

export function QuickProducts({ products, onSelect, onAddNew, currencySymbol }: QuickProductsProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="w-full relative px-2 sm:px-4 pb-4">
      <div className="flex gap-2.5 overflow-x-auto scrollbar-none pb-2 fade-edges px-2">
        {products.map((product) => (
          <button
            key={product.id}
            onClick={() => onSelect(product)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold
              bg-bg-secondary text-text-primary shadow-sm
              border-2 border-border-primary
              hover:border-sabi-green hover:bg-sabi-green/5
              active:scale-95 transition-all whitespace-nowrap`}
          >
            {product.name}
            {product.selling_price && (
              <span className="ml-1.5 text-text-muted font-normal">
                {currencySymbol}{formatPrice(product.selling_price)}
              </span>
            )}
          </button>
        ))}
        
        <button
          onClick={onAddNew}
          className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-1.5
            border-2 border-dashed border-border-primary bg-bg-card
            text-text-muted hover:text-text-primary hover:border-text-muted transition-colors active:scale-95`}
        >
          <Plus size={16} /> Add 
        </button>

        {products.length === 0 && (
          <div className="text-sm font-medium text-text-muted py-2.5 px-2 whitespace-nowrap flex items-center">
            Tap + to add products, or just type amount below
          </div>
        )}
      </div>
    </div>
  );
}
