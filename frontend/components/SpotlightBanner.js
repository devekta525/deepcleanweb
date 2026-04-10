'use client';
import Link from 'next/link';

const SPOTLIGHT = [
  {
    title: 'RO Water Purifier',
    subtitle: 'Rent at ₹399/mo',
    cta: 'Book a free demo',
    grad: 'grad-promo-1',
    img: '/images/spotlight_ro.png',
    href: '/services?category=Water%20Purifier',
  },
  {
    title: 'Deep Cleaning',
    subtitle: 'Flat 30% off',
    cta: 'Book now',
    grad: 'grad-promo-2',
    img: '/images/spotlight_cleaning.png',
    href: '/services?category=Cleaning%20%26%20Pest%20Control',
  },
  {
    title: 'Smart Locks',
    subtitle: 'Installed in 60 mins',
    cta: 'Explore',
    grad: 'grad-promo-3',
    img: '/images/spotlight_locks.png',
    href: '/services?category=Smart%20Locks',
  },
];

export default function SpotlightBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <h2 className="section-title">In the spotlight</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {SPOTLIGHT.map((s) => (
          <Link
            key={s.title}
            href={s.href}
            className={`${s.grad} group relative overflow-hidden rounded-2xl p-6 text-white shadow-md transition-transform hover:scale-[1.02]`}
          >
            <div className="absolute inset-0">
              <img src={s.img} alt={s.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className={`absolute inset-0 ${s.grad} mix-blend-multiply opacity-60`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>
            <div className="relative z-10 flex h-full flex-col justify-end">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/90">{s.subtitle}</div>
              <h3 className="mt-1 text-2xl font-bold">{s.title}</h3>
              <div className="mt-4">
                <span className="inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/30">
                  {s.cta} →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
