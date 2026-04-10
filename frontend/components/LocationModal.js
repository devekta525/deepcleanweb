'use client';
import { useState } from 'react';
import api from '@/services/api';
import { useLocationStore } from '@/store/locationStore';

export default function LocationModal({ onClose }) {
  const { pincode, setLocation } = useLocationStore();
  const [input, setInput] = useState(pincode || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    if (input.length !== 6) return;
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/services?pincode=${input}`);
      setLocation({
        pincode: input,
        hub: data.hub || null,
        serviceable: !!data.serviceable,
      });
      onClose();
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to check pincode');
    } finally {
      setLoading(false);
    }
  };

  const detect = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => setError('Location captured. Please enter your pincode to confirm.'),
      (err) => setError(err.message)
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold">Select your location</h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter your pincode to see services available in your area.
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg viewBox="0 0 24 24" className="h-6 w-6">
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>

        <label className="label">Pincode</label>
        <div className="flex gap-2">
          <input
            className="input"
            value={input}
            maxLength={6}
            placeholder="e.g. 400001"
            onChange={(e) => setInput(e.target.value.replace(/\D/g, ''))}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
          />
          <button
            className="btn-primary"
            disabled={input.length !== 6 || loading}
            onClick={submit}
          >
            {loading ? '...' : 'Check'}
          </button>
        </div>

        <button
          onClick={detect}
          className="mt-3 flex items-center gap-2 text-sm text-brand-600 hover:underline"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
          </svg>
          Use my current location
        </button>

        {error && (
          <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <div className="mt-4 rounded-lg bg-blue-50 p-3 text-xs text-blue-900">
          Try: <strong>400001</strong> (Mumbai), <strong>110001</strong> (Delhi),{' '}
          <strong>560001</strong> (Bangalore)
        </div>
      </div>
    </div>
  );
}
