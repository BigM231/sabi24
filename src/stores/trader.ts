import { create } from 'zustand';
import { offlineStore } from '@/lib/offline/store';

export interface Sale {
  id: string;
  amount: number;
  product_id?: string;
  product_name?: string;
  payment_method: string;
  sale_date: string;
  synced?: boolean;
}

export interface Expense {
  id: string;
  amount: number;
  category_id: string;
  category_name?: string;
  note?: string;
  expense_date: string;
  synced?: boolean;
}

export interface Product {
  id: string;
  name: string;
  selling_price?: number;
  buying_price?: number | null;
  current_stock?: number | null;
  reorder_level?: number | null;
  photo_url?: string | null;
}

export interface CreditRecord {
  id: string;
  customer_name: string;
  customer_phone?: string;
  amount_owed: number;
  amount_paid: number;
  due_date: string;
  status: string;
  created_at: string;
}

interface TraderState {
  todaySales: Sale[];
  todayExpenses: Expense[];
  todayTotal: number;
  todayExpenseTotal: number;
  todayProfit: number;
  recentProducts: Product[];
  
  isSyncing: boolean;
  pendingCount: number;
  debtCount: number;

  setSyncState: (isSyncing: boolean, count: number) => void;
  setDebtCount: (count: number) => void;
  refreshPendingCount: () => Promise<void>;
  addSale: (sale: Sale) => void;
  addExpense: (expense: Expense) => void;
  setProducts: (products: Product[]) => void;
  loadTodayData: (sales: Sale[], expenses: Expense[]) => void;
}

export const useTraderStore = create<TraderState>((set, get) => ({
  todaySales: [],
  todayExpenses: [],
  todayTotal: 0,
  todayExpenseTotal: 0,
  todayProfit: 0,
  recentProducts: [],
  
  isSyncing: false,
  pendingCount: 0,
  debtCount: 0,

  setSyncState: (isSyncing, pendingCount) => set({ isSyncing, pendingCount }),
  setDebtCount: (debtCount) => set({ debtCount }),

  refreshPendingCount: async () => {
    try {
      const sales = await offlineStore.getAll('pending_sales') as unknown as any[] as Sale[];
      const expenses = await offlineStore.getAll('pending_expenses') as unknown as any[] as Expense[];
      const pendingCount = 
        sales.filter((s) => !s.synced).length + 
        expenses.filter((e) => !e.synced).length;
      set({ pendingCount });
    } catch (e) {
      console.error("Failed to refresh pending count", e);
    }
  },

  addSale: (sale) => {
    const sales = [sale, ...get().todaySales];
    const total = sales.reduce((sum, s) => sum + s.amount, 0);
    set({
      todaySales: sales,
      todayTotal: total,
      todayProfit: total - get().todayExpenseTotal,
    });
  },
  
  addExpense: (expense) => {
    const expenses = [expense, ...get().todayExpenses];
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    set({
      todayExpenses: expenses,
      todayExpenseTotal: total,
      todayProfit: get().todayTotal - total,
    });
  },
  
  setProducts: (recentProducts) => set({ recentProducts }),
  
  loadTodayData: (sales, expenses) => {
    const todayTotal = sales.reduce((sum, s) => sum + s.amount, 0);
    const todayExpenseTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
    set({
      todaySales: sales,
      todayExpenses: expenses,
      todayTotal,
      todayExpenseTotal,
      todayProfit: todayTotal - todayExpenseTotal,
    });
  },
}));
