import { openDB, DBSchema, IDBPDatabase } from 'idb';

export type StoreName = 'pending_sales' | 'pending_expenses' | 'cached_products' | 'pending_feedback' | 'content_posts' | 'business_dna';

interface SabiDB extends DBSchema {
  pending_sales: {
    key: string;
    value: { id: string; [key: string]: unknown; synced?: boolean };
    indexes: { 'by-date': string };
  };
  pending_expenses: {
    key: string;
    value: { id: string; [key: string]: unknown; synced?: boolean };
    indexes: { 'by-date': string };
  };
  cached_products: {
    key: string;
    value: { id: string; [key: string]: unknown };
  };
  pending_feedback: {
    key: string;
    value: { id: string; [key: string]: unknown };
  };
  content_posts: {
    key: string;
    value: { id: string; [key: string]: unknown; synced?: boolean; calendarDay: number };
    indexes: { 'by-day': number };
  };
  business_dna: {
    key: string;
    value: { id: string; [key: string]: unknown };
  };
}

let dbPromise: Promise<IDBPDatabase<SabiDB>> | null = null;

if (typeof window !== 'undefined') {
  dbPromise = openDB<SabiDB>('sabi24-offline', 3, {
    upgrade(db, oldVersion) {
      if (!db.objectStoreNames.contains('pending_sales')) {
        const salesStore = db.createObjectStore('pending_sales', { keyPath: 'id' });
        salesStore.createIndex('by-date', 'sale_date');
      }
      if (!db.objectStoreNames.contains('pending_expenses')) {
        const expensesStore = db.createObjectStore('pending_expenses', { keyPath: 'id' });
        expensesStore.createIndex('by-date', 'expense_date');
      }
      if (!db.objectStoreNames.contains('cached_products')) {
        db.createObjectStore('cached_products', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('pending_feedback')) {
        db.createObjectStore('pending_feedback', { keyPath: 'id' });
      }
      // Phase 7: Content Engine stores
      if (!db.objectStoreNames.contains('content_posts')) {
        const postsStore = db.createObjectStore('content_posts', { keyPath: 'id' });
        postsStore.createIndex('by-day', 'calendarDay');
      }
      if (!db.objectStoreNames.contains('business_dna')) {
        db.createObjectStore('business_dna', { keyPath: 'id' });
      }
    },
  });
}

export const offlineStore = {
  async add(storeName: StoreName, item: { id: string; [key: string]: unknown }) {
    const db = await dbPromise;
    if (!db) return item.id;
    await db.put(storeName, item as any); // Type cast for idb compatibility with complex schema
    return item.id;
  },
  
  async getAll(storeName: StoreName) {
    const db = await dbPromise;
    if (!db) return [];
    return db.getAll(storeName);
  },

  async get(storeName: StoreName, id: string) {
    const db = await dbPromise;
    if (!db) return null;
    return db.get(storeName, id);
  },
  
  async update(storeName: StoreName, id: string, data: Record<string, unknown>) {
    const db = await dbPromise;
    if (!db) return;
    const item = await db.get(storeName, id);
    if (item) {
      await db.put(storeName, { ...item, ...data } as any);
    }
  },

  async delete(storeName: StoreName, id: string) {
    const db = await dbPromise;
    if (!db) return;
    await db.delete(storeName, id);
  },

  async backgroundSync(supabase: any, userId: string) {
    const db = await dbPromise;
    if (!db || !navigator.onLine) return;

    try {
      // Sync Sales
      const sales = await db.getAll('pending_sales');
      for (const sale of sales) {
        if (!sale.synced) {
          const { error } = await supabase.from('sales').upsert({
            ...sale,
            user_id: userId,
            synced: true
          });
          if (!error) {
            await db.put('pending_sales', { ...sale, synced: true });
          }
        }
      }

      // Sync Expenses
      const expenses = await db.getAll('pending_expenses');
      for (const expense of expenses) {
        if (!expense.synced) {
          const { error } = await supabase.from('expenses').upsert({
            ...expense,
            user_id: userId,
            synced: true
          });
          if (!error) {
            await db.put('pending_expenses', { ...expense, synced: true });
          }
        }
      }

      // Sync Content Posts
      const posts = await db.getAll('content_posts');
      for (const post of posts) {
        if (!post.synced) {
          const { error } = await supabase.from('posts').upsert({
            id: post.id,
            user_id: userId,
            calendar_day: post.calendarDay,
            calendar_month: post.calendarMonth,
            hook_type: post.hookType,
            platform: post.platform,
            language: post.language,
            content: post.content,
            status: post.status,
            user_rating: post.userRating,
          });
          if (!error) {
            await db.put('content_posts', { ...post, synced: true });
          }
        }
      }
      
    } catch (err) {
      console.error("Background sync failed", err);
    }
  }
};
