'use client';
import Link from 'next/link';

const CATEGORIES = [
  { name: 'Cleaning', slug: 'Cleaning', img: '/images/cleaning.png' },
  { name: 'Repair', slug: 'Repair', img: '/images/repair.png' },
  { name: 'Pest Control', slug: 'Pest Control', img: '/images/locks.png' }, // Using locks as a placeholder for technical, or could use tools
];

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-8">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="section-title">Home services at your doorstep</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-8">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/services?category=${encodeURIComponent(c.slug)}`}
              className="group flex flex-col items-center text-center"
            >
              <div
                className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl shadow-sm transition-transform group-hover:scale-105"
              >
                <img src={c.img} alt={c.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              <span className="mt-2 text-xs font-semibold text-gray-700 group-hover:text-brand-600">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
