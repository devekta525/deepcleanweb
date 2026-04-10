'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: '📊' },
  { href: '/admin/hubs', label: 'Hubs', icon: '🏢' },
  { href: '/admin/partners', label: 'Partners', icon: '👷' },
  { href: '/admin/bookings', label: 'Bookings', icon: '📅' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-gray-200 bg-gray-900 text-white md:flex">
      <Link href="/admin" className="flex items-center gap-3 border-b border-white/10 px-6 py-4">
        <div className="flex h-12 items-center justify-center rounded-lg bg-white p-1">
          <img src="/logo.png" alt="DeepCleaning Wala" className="h-10 w-auto" />
        </div>
        <div className="text-[10px] font-bold uppercase tracking-widest text-brand-300">
          Admin Portal
        </div>
      </Link>

      <nav className="flex-1 px-3 py-4">
        {NAV.map((item) => {
          const active =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                active
                  ? 'bg-brand-600 text-white'
                  : 'text-gray-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold">
            {(user?.name || user?.mobile || 'A').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">
              {user?.name || 'Admin'}
            </div>
            <div className="truncate text-xs text-gray-400">{user?.mobile}</div>
          </div>
        </div>
        <Link
          href="/"
          className="mb-2 block w-full rounded-lg border border-white/20 px-3 py-2 text-center text-xs text-gray-300 hover:bg-white/5"
        >
          ← Back to site
        </Link>
        <button
          onClick={handleLogout}
          className="block w-full rounded-lg bg-red-600 px-3 py-2 text-center text-xs font-semibold text-white hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
