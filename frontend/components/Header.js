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
      <header className="sticky top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-xl shadow-sm transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-6">
            
            {/* Logo */}
            <Link href="/" className="flex shrink-0 items-center transition-transform hover:scale-105 duration-300">
              <img src="/logo.png" alt="Metroclap" className="h-14 w-auto" />
            </Link>

            {/* Middle Section: Location + Search */}
            <div className="flex flex-1 items-center gap-3 max-w-2xl">
              {/* Location Button */}
              <button
                onClick={() => setLocModal(true)}
                className="hidden items-center gap-2 rounded-2xl border border-gray-200/80 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition-all duration-300 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 hover:shadow-md md:flex group"
              >
                <div className="bg-brand-100 p-1.5 rounded-full text-brand-600 transition-colors group-hover:bg-brand-200">
                  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>
                <span className="max-w-[120px] truncate text-left">
                  {hydrated && pincode ? pincode : 'Location'}
                </span>
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-400 group-hover:text-brand-500 transition-colors">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </button>

              {/* Search Bar */}
              <form onSubmit={submitSearch} className="flex-1 w-full relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-gray-400 group-focus-within:text-brand-500 transition-colors duration-300"
                  >
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.5" fill="none" />
                    <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search for 'AC Repair' or 'Cleaning'..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-2xl border border-transparent bg-gray-100/80 py-2.5 pl-11 pr-4 text-sm font-medium text-gray-900 transition-all duration-300 placeholder:text-gray-500 focus:border-brand-300 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10 hover:bg-gray-100"
                />
              </form>
            </div>

            {/* Right Nav */}
            <nav className="flex items-center gap-6 text-sm shrink-0">
              <div className="hidden md:flex items-center gap-6 border-r border-gray-200 pr-6">
                <Link href="/about" className="font-bold text-gray-600 hover:text-brand-600 transition-colors duration-300 relative group">
                  About Us
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
                <Link href="/partner/register" className="font-bold text-gray-600 hover:text-brand-600 transition-colors duration-300 relative group">
                  Join as a Partner
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </div>
              
              {hydrated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-full border border-gray-200/80 bg-white p-1 pr-3 shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-md ring-2 ring-transparent focus-within:ring-brand-500/20"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-brand-500 to-indigo-500 text-sm font-bold text-white shadow-inner">
                      {(user.name || user.mobile).charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden max-w-[90px] truncate text-sm font-bold text-gray-700 md:inline">
                      {user.name || user.mobile}
                    </span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gray-400"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {menuOpen && (
                    <div
                      className="absolute right-0 mt-3 w-56 origin-top-right rounded-2xl border border-gray-100 bg-white/95 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 transform opacity-100 scale-100 transition-all duration-200"
                      onMouseLeave={() => setMenuOpen(false)}
                    >
                      <div className="p-2 space-y-1">
                        <Link
                          href="/bookings"
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          My Bookings
                        </Link>
                        {user.role === 'partner' && (
                          <Link
                            href="/partner"
                            className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                            onClick={() => setMenuOpen(false)}
                          >
                            Partner Dashboard
                          </Link>
                        )}
                        {user.role === 'user' && (
                          <Link
                            href="/partner/register"
                            className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                            onClick={() => setMenuOpen(false)}
                          >
                            Become a Partner
                          </Link>
                        )}
                        <div className="my-1 border-t border-gray-100"></div>
                        <button
                          onClick={() => {
                            logout();
                            setMenuOpen(false);
                            router.push('/');
                          }}
                          className="block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                hydrated && (
                  <Link href="/login" className="hidden md:inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gray-900 text-white text-sm font-bold shadow-lg shadow-gray-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:bg-black">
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
