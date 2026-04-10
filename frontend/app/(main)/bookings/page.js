'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    (async () => {
      try {
        const { data } = await api.get('/booking');
        setBookings(data.bookings || []);
      } finally {
        setLoading(false);
      }
    })();
  }, [user, router]);

  if (loading) return <p className="p-10 text-center text-gray-500">Loading…</p>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">My bookings</h1>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      <div className="space-y-3">
        {bookings.map((b) => (
          <Link
            key={b._id}
            href={`/bookings/${b._id}`}
            className="card flex items-center justify-between hover:shadow-md"
          >
            <div>
              <div className="font-semibold">{b.serviceId?.name}</div>
              <div className="text-sm text-gray-500">
                {b.date} • {b.timeSlot}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold text-brand-600">{b.status}</div>
              <div className="text-sm">₹{b.payment?.total}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
