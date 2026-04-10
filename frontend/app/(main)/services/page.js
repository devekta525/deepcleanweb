'use client';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import api from '@/services/api';
import { useLocationStore } from '@/store/locationStore';
import ServiceCard from '@/components/ServiceCard';

function ServicesInner() {
  const { pincode, serviceable } = useLocationStore();
  const params = useSearchParams();
  const category = params.get('category') || '';
  const q = params.get('q') || '';

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const url = pincode ? `/services?pincode=${pincode}` : '/services';
        const { data } = await api.get(url);
        if (pincode && !data.serviceable) {
          setServices([]);
        } else {
          setServices(data.services || []);
        }
      } catch (e) {
        setError(e.response?.data?.error || 'Failed to load services');
      } finally {
        setLoading(false);
      }
    })();
  }, [pincode]);

  const filtered = services
    .filter((s) => (category ? s.category === category : true))
    .filter((s) =>
      q
        ? (s.name + s.description + s.category).toLowerCase().includes(q.toLowerCase())
        : true
    );

  if (pincode && serviceable === false) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <div className="text-5xl">📍</div>
        <h2 className="mt-4 text-2xl font-bold">Service not available</h2>
        <p className="mt-2 text-gray-600">
          We don't service {pincode} yet.{' '}
          <Link className="text-brand-600 underline" href="/">
            Try another pincode
          </Link>
        </p>
      </div>
    );
  }

  const title = category || (q ? `Results for "${q}"` : 'All Services');

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex items-center justify-between">
        <div>
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>{' '}
            / <span className="text-gray-900">{title}</span>
          </nav>
          <h1 className="mt-1 text-2xl font-bold md:text-3xl">{title}</h1>
          {!loading && (
            <p className="text-sm text-gray-500">{filtered.length} services available</p>
          )}
        </div>
      </div>

      {loading && <p className="mt-10 text-center text-gray-500">Loading services…</p>}
      {error && <p className="mt-4 text-red-600">{error}</p>}

      {!loading && filtered.length === 0 && (
        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <div className="text-5xl">🔍</div>
          <p className="mt-3 text-gray-600">No services found.</p>
        </div>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((s) => (
          <ServiceCard key={s._id} service={s} />
        ))}
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading…</p>}>
      <ServicesInner />
    </Suspense>
  );
}
