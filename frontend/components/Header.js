'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useLocationStore } from '@/store/locationStore';
import LocationModal from './LocationModal';

export default function Header() {
  const { user, logout } = useAuthStore();
  const { pincode, serviceable } = useLocationStore();
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locModal, setLocModal] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => setHydrated(true), []);

  const submitSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/services?q=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center gap-4">
            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center">
              <img src="/logo.png" alt="DeepCleaning Wala" className="h-12 w-auto" />
            </Link>

            {/* Location */}
            <button
              onClick={() => setLocModal(true)}
              className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm hover:border-gray-300 md:flex"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-brand-600">
                <path
                  d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="max-w-[120px] truncate text-left">
                {hydrated && pincode ? pincode : 'Select location'}
              </span>
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-400">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>

            {/* Search */}
            <form onSubmit={submitSearch} className="flex-1">
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                >
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
                  <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
                <input
                  type="text"
                  placeholder="Search for services"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </form>

            {/* Right nav */}
            <nav className="flex items-center gap-3 text-sm">
              <Link href="/partner/register" className="hidden font-semibold text-brand-600 hover:text-brand-700 md:block">
                Join as a Partner
              </Link>
              {hydrated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 hover:border-gray-300"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                      {(user.name || user.mobile).charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden max-w-[80px] truncate md:inline">
                      {user.name || user.mobile}
                    </span>
                  </button>
                  {menuOpen && (
                    <div
                      className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
                      onMouseLeave={() => setMenuOpen(false)}
                    >
                      <Link
                        href="/bookings"
                        className="block px-4 py-2 text-sm hover:bg-gray-50"
                        onClick={() => setMenuOpen(false)}
                      >
                        My Bookings
                      </Link>
                      {user.role === 'partner' && (
                        <Link
                          href="/partner"
                          className="block px-4 py-2 text-sm hover:bg-gray-50"
                          onClick={() => setMenuOpen(false)}
                        >
                          Partner Dashboard
                        </Link>
                      )}
                      {user.role === 'user' && (
                        <Link
                          href="/partner/register"
                          className="block px-4 py-2 text-sm hover:bg-gray-50"
                          onClick={() => setMenuOpen(false)}
                        >
                          Become a Partner
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          logout();
                          setMenuOpen(false);
                          router.push('/');
                        }}
                        className="block w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-gray-50"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                hydrated && (
                  <Link href="/login" className="btn-dark">
                    Login / Sign up
                  </Link>
                )
              )}
            </nav>
          </div>
        </div>
      </header>

      {locModal && <LocationModal onClose={() => setLocModal(false)} />}
    </>
  );
}
