'use client';
import { useRef } from 'react';
import Link from 'next/link';
import ServiceCard from './ServiceCard';

export default function ServiceRow({ title, services = [], viewAllHref, size = 'md' }) {
  const scrollRef = useRef(null);
  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 400, behavior: 'smooth' });
  };

  if (!services.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{title}</h2>
        <div className="flex items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-sm font-semibold text-brand-600 hover:underline"
            >
              See all →
            </Link>
          )}
          <div className="hidden gap-1 md:flex">
            <button
              onClick={() => scroll(-1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              ‹
            </button>
            <button
              onClick={() => scroll(1)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
      >
        {services.map((s) => (
          <ServiceCard key={s._id} service={s} size={size} />
        ))}
      </div>
    </section>
  );
}
