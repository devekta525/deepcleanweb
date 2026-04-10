'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { useLocationStore } from '@/store/locationStore';
import CategoryGrid from '@/components/CategoryGrid';
import SpotlightBanner from '@/components/SpotlightBanner';
import ServiceRow from '@/components/ServiceRow';

export default function HomePage() {
  const { pincode, serviceable, setLocation } = useLocationStore();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState('');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (pincode) setInput(pincode);
  }, [pincode]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const url = pincode ? `/services?pincode=${pincode}` : '/services';
        const { data } = await api.get(url);
        setServices(data.services || []);
      } finally {
        setLoading(false);
      }
    })();
  }, [pincode]);

  const checkPincode = async () => {
    setChecking(true);
    try {
      const { data } = await api.get(`/services?pincode=${input}`);
      setLocation({
        pincode: input,
        hub: data.hub || null,
        serviceable: !!data.serviceable,
      });
    } finally {
      setChecking(false);
    }
  };

  // Group by category for horizontal rows
  const byCategory = services.reduce((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  // Most booked = first 8 services overall
  const mostBooked = services.slice(0, 8);

  return (
    <div className="pb-20">
      {/* Hero with pincode check */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
                ⚡ Trusted by 10M+ households
              </div>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-5xl">
                Home services,
                <br />
                <span className="bg-gradient-to-r from-brand-600 to-gray-900 bg-clip-text text-transparent">
                  on demand.
                </span>
              </h1>
              <p className="mt-4 max-w-md text-base text-gray-600">
                Cleaning, salon, repairs, pest control and more — delivered by verified
                professionals at your doorstep.
              </p>

              {/* Pincode checker */}
              <div className="mt-6 flex max-w-md gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
                <div className="flex flex-1 items-center gap-2 pl-2">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 text-brand-600">
                    <path
                      d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                  <input
                    className="flex-1 bg-transparent outline-none"
                    placeholder="Enter your pincode"
                    maxLength={6}
                    value={input}
                    onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
                    onKeyDown={(e) => e.key === 'Enter' && input.length === 6 && checkPincode()}
                  />
                </div>
                <button
                  className="btn-primary"
                  disabled={input.length !== 6 || checking}
                  onClick={checkPincode}
                >
                  {checking ? '...' : 'Check'}
                </button>
              </div>

              {serviceable === true && pincode && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800">
                  ✓ We service {pincode}
                </div>
              )}
              {serviceable === false && pincode && (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
                  ✗ Service not available in {pincode}
                </div>
              )}
            </div>

            {/* Hero illustration — real image with glassmorphism touches */}
            <div className="relative hidden aspect-[4/3] md:block overflow-hidden rounded-3xl shadow-2xl">
              <img src="/images/hero.png" alt="Home Services" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/10 p-4 text-white backdrop-blur-md border border-white/20">
                <div className="text-lg font-bold">Premium Services</div>
                <div className="text-sm opacity-90">Verified Pros at your doorstep</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <CategoryGrid />

      {/* Spotlight */}
      <SpotlightBanner />

      {loading ? (
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-gray-500">
          Loading services…
        </div>
      ) : serviceable === false && pincode ? (
        <div className="mx-auto max-w-xl px-4 py-16 text-center">
          <div className="text-5xl">📍</div>
          <h2 className="mt-4 text-2xl font-bold">Service not available</h2>
          <p className="mt-2 text-gray-600">
            We don't service {pincode} yet. Please try another pincode.
          </p>
        </div>
      ) : (
        <>
          {/* Most booked */}
          <ServiceRow
            title="Most booked services"
            services={mostBooked}
            viewAllHref="/services"
            size="lg"
          />

          {/* Category rows */}
          {Object.entries(byCategory).map(([cat, list]) => (
            <ServiceRow
              key={cat}
              title={cat}
              services={list}
              viewAllHref={`/services?category=${encodeURIComponent(cat)}`}
            />
          ))}

          {/* Big promo banner in-between */}
          <section className="mx-auto max-w-7xl px-4 pt-10">
            <div className="grad-promo-4 relative overflow-hidden rounded-2xl p-8 text-white shadow-lg md:p-12">
              <div className="absolute inset-0">
                <img src="/images/spotlight_cleaning.png" alt="Deep Cleaning" className="h-full w-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-transparent to-transparent" />
              </div>
              <div className="relative z-10 max-w-xl">
                <div className="text-sm font-semibold uppercase tracking-wider opacity-90">
                  Featured
                </div>
                <h3 className="mt-2 text-3xl font-extrabold md:text-4xl text-white">
                  Give your space the glow-up it deserves
                </h3>
                <p className="mt-2 text-white/90">
                  Premium deep cleaning with eco-friendly products. Book today and save 30%.
                </p>
                <Link
                  href="/services?category=Cleaning%20%26%20Pest%20Control"
                  className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 hover:bg-gray-100 shadow-lg"
                >
                  Book deep cleaning →
                </Link>
              </div>
            </div>
          </section>

          {/* Trust bar */}
          <section className="mx-auto mt-12 max-w-7xl px-4">
            <div className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:grid-cols-4">
              {[
                ['✓', 'Verified Pros', 'Background-checked and trained'],
                ['₹', 'Transparent Pricing', 'No hidden fees, ever'],
                ['🛡', '100% Safe', 'Sanitised tools, safe products'],
                ['📍', 'Live Tracking', 'Know when your pro arrives'],
              ].map(([icon, title, desc]) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-lg font-bold text-brand-600">
                    {icon}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{title}</div>
                    <div className="text-xs text-gray-500">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Join as a Partner CTA */}
          <section className="mx-auto mt-12 max-w-7xl px-4 mb-10">
            <div className="bg-gray-900 rounded-3xl p-8 md:p-12 overflow-hidden relative text-white shadow-2xl">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-600 rounded-full blur-[100px] opacity-20" />
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-extrabold">Ready to grow your business?</h2>
                  <p className="mt-4 text-gray-300 text-lg">
                    Join 50,000+ service partners who earn more and work on their own terms.
                    Quick registration, zero joining fees.
                  </p>
                </div>
                <Link
                  href="/partner/register"
                  className="btn-primary px-8 py-4 text-lg font-bold shadow-xl whitespace-nowrap"
                >
                  Join as a Partner →
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
