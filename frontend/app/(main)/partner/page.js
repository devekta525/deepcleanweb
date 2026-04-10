'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function PartnerDashboard() {
  const { user } = useAuthStore();
  const [partner, setPartner] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [p, j] = await Promise.all([
        api.get('/partner/me'),
        api.get('/partner/jobs'),
      ]);
      setPartner(p.data.partner);
      setJobs(j.data.jobs);
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const t = setInterval(load, 5000);
    return () => clearInterval(t);
  }, []);

  const toggleAvailability = async () => {
    await api.patch('/partner/availability', {
      isAvailable: !partner.isAvailable,
    });
    load();
  };

  const accept = async (bookingId) => {
    try {
      await api.post(`/booking/${bookingId}/accept`);
      load();
    } catch (e) {
      alert(e.response?.data?.error || 'Accept failed');
    }
  };

  const updateStatus = async (bookingId, status) => {
    await api.patch(`/booking/${bookingId}/status`, { status });
    load();
  };

  if (user?.role !== 'partner') {
    return (
      <div className="mx-auto max-w-xl px-4 py-10">
        <div className="card text-center">
          <p>You're not registered as a partner.</p>
          <Link className="btn-primary mt-3 inline-block" href="/partner/register">
            Become a partner
          </Link>
        </div>
      </div>
    );
  }

  if (loading) return <p className="p-10 text-center text-gray-500">Loading…</p>;
  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!partner) return null;

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 py-8">
      <div className="card flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Welcome, {partner.name}</h1>
          <div className="text-sm text-gray-500">
            {partner.isVerified ? '✓ Verified' : 'Verification pending'}
          </div>
        </div>
        <button
          onClick={toggleAvailability}
          className={`btn ${
            partner.isAvailable
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-200 text-gray-700'
          }`}
        >
          {partner.isAvailable ? 'Available' : 'Unavailable'}
        </button>
      </div>

      <div className="card">
        <h2 className="mb-3 font-semibold">Job requests & assignments</h2>
        {jobs.length === 0 && (
          <p className="text-sm text-gray-500">No jobs yet.</p>
        )}
        <div className="space-y-3">
          {jobs.map((j) => {
            const mine = String(j.partnerId) === String(partner._id);
            return (
              <div
                key={j._id}
                className="rounded-lg border border-gray-200 p-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{j.serviceId?.name}</div>
                    <div className="text-sm text-gray-500">
                      {j.date} • {j.timeSlot}
                    </div>
                    <div className="text-sm text-gray-500">
                      ₹{j.payment?.partnerPayout} payout
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-brand-600">
                    {j.status}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {j.status === 'ASSIGNED' && !mine && (
                    <button
                      className="btn-primary"
                      onClick={() => accept(j._id)}
                    >
                      Accept
                    </button>
                  )}
                  {mine && j.status === 'ACCEPTED' && (
                    <button
                      className="btn-primary"
                      onClick={() => updateStatus(j._id, 'ON_THE_WAY')}
                    >
                      On the way
                    </button>
                  )}
                  {mine && j.status === 'ON_THE_WAY' && (
                    <button
                      className="btn-primary"
                      onClick={() => updateStatus(j._id, 'STARTED')}
                    >
                      Start job
                    </button>
                  )}
                  {mine && j.status === 'STARTED' && (
                    <button
                      className="btn-primary"
                      onClick={() => updateStatus(j._id, 'COMPLETED')}
                    >
                      Mark complete
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
