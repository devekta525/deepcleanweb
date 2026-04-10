'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { useAuthStore } from '@/store/authStore';

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuthStore();
  const isLogin = pathname === '/admin/login';

  // Redirect non-admins (except on the login page itself)
  useEffect(() => {
    if (isLogin) return;
    if (typeof window === 'undefined') return;
    // Give Zustand persist a tick to hydrate
    const t = setTimeout(() => {
      const current = useAuthStore.getState().user;
      if (!current || current.role !== 'admin') {
        router.replace('/admin/login');
      }
    }, 50);
    return () => clearTimeout(t);
  }, [pathname, isLogin, router]);

  if (isLogin) {
    return <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="min-w-0 flex-1 overflow-auto">
        <div className="p-6 md:p-8">{children}</div>
      </main>
    </div>
  );
}
