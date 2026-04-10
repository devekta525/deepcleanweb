'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function AdminLoginPage() {
  const [step, setStep] = useState('mobile');
  const [mobile, setMobile] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const sendOtp = async () => {
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/send-otp', { mobile });
      if (data.devOtp) setDevOtp(data.devOtp);
      setStep('otp');
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/verify-otp', { mobile, code });
      if (data.user.role !== 'admin') {
        setError('Access denied. This account is not an admin.');
        setLoading(false);
        return;
      }
      setAuth({ token: data.token, user: data.user });
      router.push('/admin');
    } catch (e) {
      setError(e.response?.data?.error || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo + brand */}
        <div className="mb-8 text-center flex flex-col items-center">
          <Link
            href="/"
            className="mb-4 inline-block bg-white p-4 rounded-3xl shadow-xl"
          >
            <img src="/logo.png" alt="DeepCleaning Wala" className="h-24 w-auto" />
          </Link>
          <h1 className="text-3xl font-extrabold text-white">Admin Portal</h1>
          <p className="mt-1 text-sm text-gray-400">
            {step === 'mobile'
              ? 'Sign in to the DeepClean admin panel'
              : `Enter the OTP sent to ${mobile}`}
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
          {step === 'mobile' && (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gray-300">
                  Admin mobile number
                </label>
                <input
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/50"
                  placeholder="10-digit mobile"
                  value={mobile}
                  maxLength={10}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => e.key === 'Enter' && mobile.length === 10 && sendOtp()}
                />
              </div>
              <button
                className="w-full rounded-lg bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:from-brand-600 hover:to-brand-800 disabled:opacity-50"
                disabled={mobile.length !== 10 || loading}
                onClick={sendOtp}
              >
                {loading ? 'Sending OTP…' : 'Continue →'}
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-3">
              {devOtp && (
                <div className="rounded-lg bg-yellow-400/20 p-3 text-sm text-yellow-200">
                  <strong>Dev OTP:</strong> {devOtp}
                </div>
              )}
              <input
                className="w-full rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-center text-2xl tracking-[0.5em] text-white placeholder-gray-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/50"
                placeholder="••••••"
                value={code}
                maxLength={6}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => e.key === 'Enter' && code.length === 6 && verifyOtp()}
              />
              <button
                className="w-full rounded-lg bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-3 text-sm font-semibold text-white shadow-lg hover:from-brand-600 hover:to-brand-800 disabled:opacity-50"
                disabled={code.length !== 6 || loading}
                onClick={verifyOtp}
              >
                {loading ? 'Verifying…' : 'Sign in'}
              </button>
              <button
                className="w-full text-xs text-gray-400 hover:text-white"
                onClick={() => {
                  setStep('mobile');
                  setCode('');
                  setDevOtp('');
                  setError('');
                }}
              >
                ← Change mobile number
              </button>
            </div>
          )}

          {error && (
            <div className="mt-3 rounded-lg bg-red-500/20 p-3 text-sm text-red-200">
              {error}
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-xs text-gray-400">
          Not an admin?{' '}
          <Link href="/login" className="font-semibold text-brand-300 hover:text-white">
            User login →
          </Link>
        </div>
      </div>
    </div>
  );
}
