import { requireAdmin } from '@/lib/auth/admin-check';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Strict admin verification before rendering layout
  await requireAdmin();

  return (
    <div className="flex min-h-screen bg-bg-primary">
      <AdminSidebar />
      <main className="flex-1 p-4 sm:p-6 md:p-10 bg-bg-secondary/30 max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
