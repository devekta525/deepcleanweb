'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const [step, setStep] = useState('mobile');
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const { setAuth } = useAuthStore();
  const router = useRouter();

  const [loginMode, setLoginMode] = useState('customer'); // 'customer' or 'partner'

  const sendOtp = async () => {
    setError('');
    setLoading(true);
    try {
      console.log(`[auth] sending otp to ${loginMode}:`, mobile);
      const response = await api.post('/auth/send-otp', { mobile, role: loginMode });
      const { data } = response;
      if (data.devOtp) setDevOtp(data.devOtp);
      setStep('otp');
    } catch (e) {
      console.error('[auth] send-otp error:', e);
      const msg = e.response?.data?.error || e.message || 'Failed to send OTP';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/verify-otp', { mobile, code, name });
      const { data } = response;
      
      // If logging in as partner, ensure user HAS the partner role
      if (loginMode === 'partner' && data.user.role !== 'partner') {
        setError('No partner account found with this number. Please register as a partner first.');
        setLoading(false);
        return;
      }

      setAuth({ token: data.token, user: data.user });
      router.push(loginMode === 'partner' ? '/partner' : '/');
    } catch (e) {
      console.error('[auth] verify-otp error:', e);
      const msg = e.response?.data?.error || e.message || 'Invalid OTP';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md items-center px-4">
      <div className="w-full">
        <div className="mb-6 text-center flex flex-col items-center">
          <div className="mx-auto flex items-center justify-center p-2 mb-2">
            <img src="/logo.png" alt="DeepCleaning Wala" className="h-24 w-auto" />
          </div>
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="mt-1 text-sm text-gray-500">
            {step === 'mobile'
              ? 'Choose your account type and sign in'
              : `Enter the code sent to ${mobile}`}
          </p>
        </div>

        <div className="card overflow-hidden !p-0">
          {step === 'mobile' && (
            <div className="flex border-b border-gray-100">
              <button
                onClick={() => setLoginMode('customer')}
                className={`flex-1 py-4 text-sm font-bold transition-all ${
                  loginMode === 'customer' 
                    ? 'bg-white text-brand-600 border-b-2 border-brand-600' 
                    : 'bg-gray-50 text-gray-500 hover:text-gray-700'
                }`}
              >
                Customer Login
              </button>
              <button
                onClick={() => setLoginMode('partner')}
                className={`flex-1 py-4 text-sm font-bold transition-all ${
                  loginMode === 'partner' 
                    ? 'bg-white text-brand-600 border-b-2 border-brand-600' 
                    : 'bg-gray-50 text-gray-500 hover:text-gray-700'
                }`}
              >
                Partner Login
              </button>
            </div>
          )}

          <div className="p-6">
            {step === 'mobile' && (
            <div className="space-y-3">
              <div>
                <label className="label">Name (optional)</label>
                <input
                  className="input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="label">Mobile number</label>
                <input
                  className="input"
                  placeholder="10-digit mobile"
                  value={mobile}
                  maxLength={10}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={(e) => e.key === 'Enter' && mobile.length === 10 && sendOtp()}
                />
              </div>
              <button
                className="btn-primary w-full"
                disabled={mobile.length !== 10 || loading}
                onClick={sendOtp}
              >
                {loading ? 'Sending…' : 'Send OTP'}
              </button>
            </div>
          )}

          {step === 'otp' && (
            <div className="space-y-3">
              {devOtp && (
                <div className="rounded-lg bg-yellow-50 p-3 text-sm text-yellow-800">
                  <strong>Dev OTP:</strong> {devOtp}
                </div>
              )}
              <input
                className="input text-center text-2xl tracking-[0.5em]"
                placeholder="••••••"
                value={code}
                maxLength={6}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => e.key === 'Enter' && code.length === 6 && verifyOtp()}
              />
              <button
                className="btn-primary w-full"
                disabled={code.length !== 6 || loading}
                onClick={verifyOtp}
              >
                {loading ? 'Verifying…' : 'Verify & Login'}
              </button>
              <button
                className="w-full text-sm text-gray-500 hover:underline"
                onClick={() => {
                  setStep('mobile');
                  setCode('');
                  setDevOtp('');
                }}
              >
                Change mobile
              </button>
            </div>
          )}

          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-gray-500">
          Are you an admin?{' '}
          <Link href="/admin/login" className="font-semibold text-brand-600 hover:underline">
            Admin login →
          </Link>
        </p>
      </div>
    </div>
  );
}
