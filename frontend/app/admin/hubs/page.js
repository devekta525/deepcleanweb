'use client';
import { useEffect, useState } from 'react';
import api from '@/services/api';

export default function AdminHubsPage() {
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({ name: '', city: '', pincodes: '' });

  const load = async () => {
    const { data } = await api.get('/admin/hubs');
    setHubs(data.hubs || []);
  };
  useEffect(() => {
    load();
  }, []);

  const create = async () => {
    await api.post('/admin/hub', {
      name: form.name,
      city: form.city,
      pincodes: form.pincodes
        .split(',')
        .map((p) => p.trim())
        .filter(Boolean),
    });
    setForm({ name: '', city: '', pincodes: '' });
    load();
  };

  const remove = async (id) => {
    if (!confirm('Delete hub?')) return;
    await api.delete(`/admin/hub/${id}`);
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Hubs</h1>

      <div className="card space-y-3">
        <h2 className="font-semibold">Create hub</h2>
        <input
          className="input"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="input"
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
        <input
          className="input"
          placeholder="Pincodes (comma separated)"
          value={form.pincodes}
          onChange={(e) => setForm({ ...form, pincodes: e.target.value })}
        />
        <button className="btn-primary" onClick={create}>
          Create
        </button>
      </div>

      <div className="card">
        <h2 className="mb-3 font-semibold">Existing hubs</h2>
        <div className="space-y-2">
          {hubs.map((h) => (
            <div
              key={h._id}
              className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
            >
              <div>
                <div className="font-medium">
                  {h.name} — {h.city}
                </div>
                <div className="text-sm text-gray-500">
                  {h.pincodes.join(', ')}
                </div>
              </div>
              <button
                className="text-sm text-red-600 hover:underline"
                onClick={() => remove(h._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
