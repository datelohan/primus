import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/footer';
import { AdminHeader } from '@/components/admin/admin-header';

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminHeader />
      <main className="py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
