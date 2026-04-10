'use client';
import { useEffect, useState } from 'react';
import api from '@/services/api';

const STATUSES = [
  '',
  'CREATED',
  'ASSIGNED',
  'ACCEPTED',
  'ON_THE_WAY',
  'STARTED',
  'COMPLETED',
  'CANCELLED',
];

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [status, setStatus] = useState('');

  const load = async () => {
    const { data } = await api.get(`/admin/bookings${status ? `?status=${status}` : ''}`);
    setBookings(data.bookings || []);
  };
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Bookings</h1>
        <select
          className="input w-auto"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s || 'All'}
            </option>
          ))}
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="pb-2">Service</th>
              <th className="pb-2">User</th>
              <th className="pb-2">Partner</th>
              <th className="pb-2">Date/Slot</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id} className="border-t border-gray-100">
                <td className="py-2">{b.serviceId?.name}</td>
                <td className="py-2">{b.userId?.mobile}</td>
                <td className="py-2">{b.partnerId?.name || '—'}</td>
                <td className="py-2">
                  {b.date} {b.timeSlot}
                </td>
                <td className="py-2">{b.status}</td>
                <td className="py-2">₹{b.payment?.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
