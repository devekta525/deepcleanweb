'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useBookingStore } from '@/store/bookingStore';
import { useLocationStore } from '@/store/locationStore';

export default function AddressPage() {
  const router = useRouter();
  const { service, date, timeSlot, setAddress } = useBookingStore();
  const { pincode } = useLocationStore();

  const [form, setForm] = useState({
    line1: '',
    line2: '',
    city: '',
    pincode: pincode || '',
    landmark: '',
  });

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const next = () => {
    setAddress(form);
    router.push('/booking/checkout');
  };

  if (!service || !date || !timeSlot) {
    return (
      <p>
        Missing booking info.{' '}
        <a href="/services" className="text-brand-600 underline">
          Start over
        </a>
      </p>
    );
  }

  const valid = form.line1 && form.city && form.pincode.length === 6;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="card space-y-3">
        <h1 className="text-xl font-bold">Service address</h1>
        <div>
          <label className="label">Address line 1</label>
          <input
            className="input"
            value={form.line1}
            onChange={(e) => update('line1', e.target.value)}
          />
        </div>
        <div>
          <label className="label">Address line 2</label>
          <input
            className="input"
            value={form.line2}
            onChange={(e) => update('line2', e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">City</label>
            <input
              className="input"
              value={form.city}
              onChange={(e) => update('city', e.target.value)}
            />
          </div>
          <div>
            <label className="label">Pincode</label>
            <input
              className="input"
              value={form.pincode}
              maxLength={6}
              onChange={(e) => update('pincode', e.target.value.replace(/\D/g, ''))}
            />
          </div>
        </div>
        <div>
          <label className="label">Landmark</label>
          <input
            className="input"
            value={form.landmark}
            onChange={(e) => update('landmark', e.target.value)}
          />
        </div>
        <button className="btn-primary w-full" disabled={!valid} onClick={next}>
          Continue to checkout
        </button>
      </div>
    </div>
  );
}
