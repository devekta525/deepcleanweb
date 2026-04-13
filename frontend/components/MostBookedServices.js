'use client';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

export default function MostBookedServices({ title = "Most Booked Services", services = [] }) {
  const scrollRef = useRef(null);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [showLeftArrow, setShowLeftArrow] = useState(false);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeftArrow(scrollLeft > 10);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    handleScroll(); // Initial check
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [services]);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 300, behavior: 'smooth' });
  };

  if (!services.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 pb-6 relative">
      <h2 className="text-[22px] font-medium text-gray-800 mb-6 tracking-tight">{title}</h2>
      
      <div className="relative group">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="hide-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
        >
          {services.map((service) => {
            // Pick an image based on category or fallback
            let img = '/images/hero.png';
            if (service.name.includes('Repair')) img = '/images/repair.png';
            if (service.name.includes('Clean')) img = '/images/cleaning.png';
            if (service.name.includes('Salon') || service.name.includes('Hair')) img = '/images/salon_women.png';
            if (service.category === 'Electrician, Plumber, Carpenter') img = '/images/tools.png';

            return (
              <Link
                href={`/services/${service._id}`}
                key={service._id}
                className="w-64 shrink-0 snap-start flex flex-col group/card"
              >
                <div className="w-full h-44 rounded-xl overflow-hidden mb-3 bg-gray-100">
                  <img 
                    src={img} 
                    alt={service.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105" 
                  />
                </div>
                <span className="text-gray-700 text-[15px] hover:text-brand-600 transition-colors">
                  {service.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Left Arrow */}
        {showLeftArrow && (
          <button
            onClick={() => scroll(-1)}
            className="absolute left-0 top-[40%] -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] text-gray-700 hover:text-black hover:scale-105 transition-all z-10 border border-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>
        )}

        {/* Right Arrow */}
        {showRightArrow && (
          <button
            onClick={() => scroll(1)}
            className="absolute right-0 top-[40%] translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] text-gray-700 hover:text-black hover:scale-105 transition-all z-10 border border-gray-100"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
