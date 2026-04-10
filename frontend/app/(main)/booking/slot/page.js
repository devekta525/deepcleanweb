'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { useBookingStore } from '@/store/bookingStore';
import { useLocationStore } from '@/store/locationStore';

function dateForOffset(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export default function SlotPickerPage() {
  const router = useRouter();
  const { service, setSlot, date, timeSlot } = useBookingStore();
  const { pincode } = useLocationStore();

  const [selectedDate, setSelectedDate] = useState(date || dateForOffset(0));
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(timeSlot);

  useEffect(() => {
    if (!service) {
      router.push('/services');
      return;
    }
  }, [service, router]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError('');
      try {
        const url = `/booking/slots?date=${selectedDate}${
          pincode ? `&pincode=${pincode}` : ''
        }`;
        const { data } = await api.get(url);
        setSlots(data.slots || []);
      } catch (e) {
        setError(e.response?.data?.error || 'Failed to load slots');
      } finally {
        setLoading(false);
      }
    })();
  }, [selectedDate, pincode]);

  const next = () => {
    if (!selected) return;
    setSlot({ date: selectedDate, timeSlot: selected });
    router.push('/booking/address');
  };

  if (!service) return null;

  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8">
      <div className="card">
        <h2 className="text-lg font-semibold">{service.name}</h2>
        <div className="text-sm text-gray-500">₹{service.price}</div>
      </div>

      <div className="card">
        <h3 className="mb-3 font-semibold">Pick a date</h3>
        <div className="flex gap-2 overflow-x-auto">
          {Array.from({ length: 7 }).map((_, i) => {
            const d = dateForOffset(i);
            return (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`min-w-[90px] rounded-lg border px-3 py-2 text-sm ${
                  selectedDate === d
                    ? 'border-brand-600 bg-brand-50 text-brand-700'
                    : 'border-gray-200'
                }`}
              >
                {new Date(d).toLocaleDateString(undefined, {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                })}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3 className="mb-3 font-semibold">Available time slots</h3>
        {loading && <p>Loading…</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && slots.length === 0 && <p>No slots available.</p>}
        <div className="grid grid-cols-3 gap-2">
          {slots.map((s) => (
            <button
              key={s.slot}
              disabled={!s.available}
              onClick={() => setSelected(s.slot)}
              className={`rounded-lg border px-3 py-2 text-sm ${
                !s.available
                  ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                  : selected === s.slot
                  ? 'border-brand-600 bg-brand-50 text-brand-700'
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              {s.slot}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary w-full" disabled={!selected} onClick={next}>
        Continue
      </button>
    </div>
  );
}
