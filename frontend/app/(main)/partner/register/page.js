'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function PartnerRegisterPage() {
  const router = useRouter();
  const { user, setAuth, token } = useAuthStore();
  const [services, setServices] = useState([]);
  const [hubs, setHubs] = useState([]);
  const [form, setForm] = useState({
    name: user?.name || '',
    mobile: user?.mobile || '',
    email: '',
    city: '',
    experience: '',
    hubId: '',
    pincode: '',
    aadhaar: '',
    pan: '',
    bankDetails: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // No mandatory redirect; allow browsing the form
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data: h } = await api.get('/admin/hubs');
        setHubs(h.hubs || []);
      } catch {
        // Hubs might be protected; keep empty or use a fallback
      }
    })();
  }, []);

  const handleFile = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, [field]: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const submit = async () => {
    setError('');
    if (!user) {
      router.push('/login');
      return;
    }
    if (!form.name || !form.mobile || !form.city || !form.experience || !form.pincode) {
      setError('Please fill all mandatory fields');
      return;
    }
    try {
      await api.post('/partner/register', {
        ...form,
        documents: {
          aadhaar: form.aadhaar,
          pan: form.pan,
          bankDetails: form.bankDetails,
        },
      });
      setSuccess(true);
      // Wait for admin verification notice or refresh user
      const { data } = await api.get('/auth/me');
      setAuth({ token, user: data.user });
      setTimeout(() => router.push('/partner'), 2000);
    } catch (e) {
      setError(e.response?.data?.error || 'Registration failed');
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <div className="text-6xl mb-4">🚀</div>
        <h1 className="text-3xl font-bold">Application Submitted!</h1>
        <p className="mt-2 text-gray-600">
          Our admin team will verify your documents shortly. You will be notified once active.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="card space-y-4">
        <div>
          <h1 className="text-2xl font-bold">Partner with us</h1>
          <p className="text-sm text-gray-500">Provide your details to join as a service professional.</p>
        </div>

        {/* Form fields... (kept same as before) */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label">Full Name</label>
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="As per documents"
            />
          </div>
          <div>
            <label className="label">Mobile Number</label>
            <input
              className="input"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="10-digit number"
            />
          </div>
          <div>
            <label className="label">Email (Optional)</label>
            <input
              className="input"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="label">Experience (Years)</label>
            <input
              className="input"
              type="number"
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              placeholder="e.g. 5"
            />
          </div>
          <div>
            <label className="label">City</label>
            <input
              className="input"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              placeholder="Your current city"
            />
          </div>
          <div>
            <label className="label">Pincode</label>
            <input
              className="input"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              placeholder="6-digit PIN"
            />
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <label className="label">Services You Provide</label>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              { label: 'Cleaning', sub: 'Bathroom, Sofa, Carpet' },
              { label: 'Repair', sub: 'Electrician, Plumber, Carpenter' },
              { label: 'Pest Control', sub: 'Coacroach' },
            ].map((s) => (
              <label key={s.label} className="flex cursor-pointer flex-col rounded-xl border border-gray-200 p-3 hover:bg-gray-50 focus-within:border-brand-500 transition-colors">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500" />
                  <span className="text-sm font-bold text-gray-900">{s.label}</span>
                </div>
                <span className="mt-1 text-[10px] text-gray-500 leading-tight">{s.sub}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <label className="label">Assign to Hub (Optional)</label>
          <select
            className="input"
            value={form.hubId}
            onChange={(e) => setForm({ ...form, hubId: e.target.value })}
          >
            <option value="">Select nearest hub</option>
            {hubs.map((h) => (
              <option key={h._id} value={h._id}>
                {h.name} — {h.city}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-4 border-t border-gray-100 pt-4 md:grid-cols-3">
          <div>
            <label className="label">Aadhaar Card</label>
            <input
              type="file"
              className="text-xs text-gray-500 file:mr-2 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-700 hover:file:bg-brand-100"
              onChange={(e) => handleFile(e, 'aadhaar')}
              accept="image/*,.pdf"
            />
            {form.aadhaar && <span className="text-[10px] text-green-600 mt-1 block">✓ Attached</span>}
          </div>
          <div>
            <label className="label">PAN Card</label>
            <input
              type="file"
              className="text-xs text-gray-500 file:mr-2 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-700 hover:file:bg-brand-100"
              onChange={(e) => handleFile(e, 'pan')}
              accept="image/*,.pdf"
            />
            {form.pan && <span className="text-[10px] text-green-600 mt-1 block">✓ Attached</span>}
          </div>
          <div>
            <label className="label">Bank Details</label>
            <input
              type="file"
              className="text-xs text-gray-500 file:mr-2 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-700 hover:file:bg-brand-100"
              onChange={(e) => handleFile(e, 'bankDetails')}
              accept="image/*,.pdf"
            />
            {form.bankDetails && <span className="text-[10px] text-green-600 mt-1 block">✓ Attached</span>}
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        
        {user ? (
          <button
            className="btn-primary w-full py-3"
            disabled={!form.name || !form.mobile || !form.city || !form.experience}
            onClick={submit}
          >
            Submit Registration Application
          </button>
        ) : (
          <div className="rounded-xl bg-gray-50 p-6 text-center border-2 border-dashed border-gray-200">
            <h3 className="font-bold text-gray-900">Sign in to Submit</h3>
            <p className="text-sm text-gray-500 mb-4">You can fill the form now, but an account is required to submit your application.</p>
            <button 
              onClick={() => router.push('/login')}
              className="btn-dark px-8 py-2"
            >
              Login / Sign Up
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
