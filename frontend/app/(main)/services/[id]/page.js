'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import api from '@/services/api';
import { useBookingStore } from '@/store/bookingStore';
import { useAuthStore } from '@/store/authStore';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const { setService: setBookingService } = useBookingStore();
  const { user } = useAuthStore();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/services/${id}`);
        setService(data.service);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return <div className="mx-auto max-w-7xl px-4 py-10 text-center text-gray-500">Loading…</div>;
  if (!service)
    return <div className="mx-auto max-w-7xl px-4 py-10 text-center">Not found.</div>;

  const proceed = () => {
    setBookingService(service);
    if (!user) {
      router.push('/login');
    } else {
      router.push('/booking/slot');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <nav className="mb-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-brand-600">Home</Link> /{' '}
        <Link href="/services" className="hover:text-brand-600">Services</Link> /{' '}
        <span className="text-gray-900">{service.name}</span>
      </nav>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative h-64 overflow-hidden rounded-2xl shadow-xl">
          <img
            src={
              {
                'Cleaning & Pest Control': '/images/cleaning.png',
                "Women's Salon & Spa": '/images/salon_women.png',
                "Men's Salon & Massage": '/images/salon_men.png',
                'AC & Appliance Repair': '/images/repair.png',
                'Electrician, Plumber, Carpenter': '/images/tools.png',
                'Home Painting': '/images/painting.png',
                'Water Purifier': '/images/water_purifier.png',
                'Smart Locks': '/images/locks.png',
              }[service.category] || '/images/hero.png'
            }
            alt={service.name}
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        <div className="card">
          <div className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            {service.category}
          </div>
          <h1 className="mt-3 text-2xl font-bold">{service.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-yellow-500">★ 4.8</span>
            <span className="text-gray-500">(12,345 reviews)</span>
          </div>
          <p className="mt-3 text-gray-600">{service.description}</p>

          <div className="mt-5 flex items-end justify-between border-t border-gray-100 pt-4">
            <div>
              <div className="text-3xl font-bold">₹{service.price}</div>
              <div className="text-sm text-gray-500">
                Duration: {service.durationMinutes} min
              </div>
            </div>
            <button className="btn-primary" onClick={proceed}>
              Book now →
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ['🛡', 'Verified professional', 'Background-checked and trained'],
          ['🧴', 'Premium products', 'Eco-friendly, safe for your family'],
          ['⏱', 'On-time arrival', 'Live tracking with ETAs'],
        ].map(([icon, title, desc]) => (
          <div key={title} className="card">
            <div className="text-2xl">{icon}</div>
            <div className="mt-2 font-semibold">{title}</div>
            <div className="text-xs text-gray-500">{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
