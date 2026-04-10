'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/services/api';

const STATUSES = [
  'CREATED',
  'ASSIGNED',
  'ACCEPTED',
  'ON_THE_WAY',
  'STARTED',
  'COMPLETED',
];

export default function BookingDetailPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get(`/booking/${id}`);
      setBooking(data.booking);
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // poll every 5s for live tracking
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const cancel = async () => {
    if (!confirm('Cancel this booking?')) return;
    await api.patch(`/booking/${id}/status`, { status: 'CANCELLED' });
    load();
  };

  if (loading) return <p>Loading…</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!booking) return <p>Not found.</p>;

  const currentIndex = STATUSES.indexOf(booking.status);
  const cancelled = booking.status === 'CANCELLED';

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <div className="card">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold">{booking.serviceId?.name}</h1>
            <div className="text-sm text-gray-500">
              {booking.date} • {booking.timeSlot}
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              cancelled ? 'bg-red-100 text-red-700' : 'bg-brand-50 text-brand-700'
            }`}
          >
            {booking.status}
          </span>
        </div>
        <div className="mt-3 text-sm text-gray-600">
          {booking.address.line1}
          {booking.address.line2 ? `, ${booking.address.line2}` : ''},{' '}
          {booking.address.city} - {booking.address.pincode}
        </div>
      </div>

      {!cancelled && (
        <div className="card">
          <h3 className="mb-3 font-semibold">Status</h3>
          <ol className="space-y-2">
            {STATUSES.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                    i <= currentIndex
                      ? 'bg-brand-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {i <= currentIndex ? '✓' : i + 1}
                </div>
                <span
                  className={
                    i <= currentIndex ? 'font-medium' : 'text-gray-500'
                  }
                >
                  {s.replace(/_/g, ' ')}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {booking.partnerId && (
        <div className="card">
          <h3 className="font-semibold">Your partner</h3>
          <div className="mt-1">
            {booking.partnerId.name} — {booking.partnerId.mobile}
          </div>
        </div>
      )}

      <div className="card">
        <h3 className="font-semibold">Payment</h3>
        <div className="mt-2 flex justify-between text-sm">
          <span>Total</span>
          <span>₹{booking.payment?.total}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-gray-500">
          <span>Method</span>
          <span>{booking.payment?.method}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-gray-500">
          <span>Status</span>
          <span>{booking.payment?.status}</span>
        </div>
      </div>

      {!cancelled && ['CREATED', 'ASSIGNED', 'ACCEPTED'].includes(booking.status) && (
        <button className="btn-secondary w-full text-red-600" onClick={cancel}>
          Cancel booking
        </button>
      )}
    </div>
  );
}
