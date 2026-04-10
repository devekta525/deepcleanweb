'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { useBookingStore } from '@/store/bookingStore';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    service,
    date,
    timeSlot,
    address,
    paymentMethod,
    setPaymentMethod,
    reset,
  } = useBookingStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!service || !date || !timeSlot || !address) {
    return (
      <p>
        Missing booking info.{' '}
        <a href="/services" className="text-brand-600 underline">
          Start over
        </a>
      </p>
    );
  }

  const platformFee = Math.round(service.price * 0.2);
  const total = service.price;

  const confirm = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/booking', {
        serviceId: service._id,
        date,
        timeSlot,
        address,
        paymentMethod,
      });
      reset();
      router.push(`/bookings/${data.booking._id}`);
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to place booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <div className="card">
        <h1 className="mb-4 text-xl font-bold">Review & pay</h1>

        <div className="space-y-2 border-b border-gray-100 pb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Service</span>
            <span className="font-medium">{service.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date & time</span>
            <span className="font-medium">{date} • {timeSlot}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Address</span>
            <span className="text-right">
              {address.line1}, {address.city} - {address.pincode}
            </span>
          </div>
        </div>

        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Service charge</span>
            <span>₹{total}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>Includes platform fee</span>
            <span>₹{platformFee}</span>
          </div>
          <div className="flex justify-between border-t border-gray-100 pt-2 text-base font-bold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        <div className="mt-4">
          <label className="label">Payment method</label>
          <div className="flex gap-2">
            {['cash', 'online'].map((m) => (
              <button
                key={m}
                onClick={() => setPaymentMethod(m)}
                className={`flex-1 rounded-lg border px-3 py-2 text-sm ${
                  paymentMethod === m
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-gray-200'
                }`}
              >
                {m === 'cash' ? 'Cash on service' : 'Pay online'}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <button
          className="btn-primary mt-4 w-full"
          disabled={loading}
          onClick={confirm}
        >
          {loading ? 'Placing booking…' : 'Confirm booking'}
        </button>
      </div>
    </div>
  );
}
