'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';

function StatCard({ label, value, icon, color }) {
  return (
    <div className="card flex items-center gap-4">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${color}`}
      >
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider text-gray-500">{label}</div>
        <div className="mt-0.5 text-2xl font-extrabold">{value}</div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/admin/stats');
        setStats(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (!stats) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome back, here's what's happening.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Users" value={stats.users} icon="👤" color="bg-blue-100 text-blue-700" />
        <StatCard
          label="Partners"
          value={stats.partners}
          icon="👷"
          color="bg-green-100 text-green-700"
        />
        <StatCard
          label="Bookings"
          value={stats.bookings}
          icon="📅"
          color="bg-purple-100 text-purple-700"
        />
        <StatCard
          label="Revenue"
          value={`₹${stats.revenue.total}`}
          icon="💰"
          color="bg-yellow-100 text-yellow-700"
        />
      </div>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Quick actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Link href="/admin/hubs" className="card group hover:shadow-md">
            <div className="text-3xl">🏢</div>
            <h3 className="mt-3 font-semibold group-hover:text-brand-600">Manage Hubs</h3>
            <p className="mt-1 text-sm text-gray-600">
              Create and edit service hubs and pincodes.
            </p>
          </Link>
          <Link href="/admin/partners" className="card group hover:shadow-md">
            <div className="text-3xl">✅</div>
            <h3 className="mt-3 font-semibold group-hover:text-brand-600">
              Partner verification
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Approve or reject pending partners.
            </p>
          </Link>
          <Link href="/admin/bookings" className="card group hover:shadow-md">
            <div className="text-3xl">📋</div>
            <h3 className="mt-3 font-semibold group-hover:text-brand-600">
              All bookings
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Monitor every booking across the platform.
            </p>
          </Link>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold">Platform commission</h2>
        <p className="mt-1 text-sm text-gray-600">
          You earn 20% commission on every completed booking. Total platform fees to
          date:{' '}
          <span className="font-bold text-brand-600">₹{stats.revenue.platformFee}</span>
        </p>
      </div>
    </div>
  );
}
