'use client';
import { useEffect, useState } from 'react';
import api from '@/services/api';

export default function AdminPartnersPage() {
  const [partners, setPartners] = useState([]);

  const load = async () => {
    const { data } = await api.get('/admin/partners');
    setPartners(data.partners || []);
  };
  useEffect(() => {
    load();
  }, []);

  const verify = async (id, isVerified) => {
    await api.patch(`/admin/verify-partner/${id}`, { isVerified });
    load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Partner verification</h1>
      <div className="space-y-4">
        {partners.map((p) => (
          <div key={p._id} className="card">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">{p.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${
                    p.isVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {p.isVerified ? 'Verified' : 'Pending Verification'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                  <div className="text-gray-500">Mobile: <span className="text-gray-900 font-medium">{p.mobile}</span></div>
                  <div className="text-gray-500">Email: <span className="text-gray-900 font-medium">{p.email || '—'}</span></div>
                  <div className="text-gray-500">City: <span className="text-gray-900 font-medium">{p.city}</span></div>
                  <div className="text-gray-500">Pincode: <span className="text-gray-900 font-medium">{p.pincode}</span></div>
                  <div className="text-gray-500">Experience: <span className="text-gray-900 font-medium">{p.experience} Years</span></div>
                  <div className="text-gray-500">Hub: <span className="text-gray-900 font-medium">{p.hubId?.name || '—'}</span></div>
                </div>
                
                <div className="border-t border-gray-100 pt-3">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Documents (Click to view)</div>
                  <div className="flex flex-wrap gap-2">
                    {p.documents?.aadhaar && (
                      <a href={p.documents.aadhaar} target="_blank" className="text-xs bg-brand-50 text-brand-700 px-3 py-1 rounded-lg border border-brand-200 hover:bg-brand-100">
                        📄 Aadhaar Card
                      </a>
                    )}
                    {p.documents?.pan && (
                      <a href={p.documents.pan} target="_blank" className="text-xs bg-brand-50 text-brand-700 px-3 py-1 rounded-lg border border-brand-200 hover:bg-brand-100">
                        📄 PAN Card
                      </a>
                    )}
                    {p.documents?.bankDetails && (
                      <a href={p.documents.bankDetails} target="_blank" className="text-xs bg-brand-50 text-brand-700 px-3 py-1 rounded-lg border border-brand-200 hover:bg-brand-100">
                        📄 Bank Details
                      </a>
                    )}
                    {(!p.documents?.aadhaar && !p.documents?.pan && !p.documents?.bankDetails) && (
                      <span className="text-xs text-gray-400 italic">No documents uploaded</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex md:flex-col gap-2">
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                    p.isVerified 
                      ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' 
                      : 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg'
                  }`}
                  onClick={() => verify(p._id, !p.isVerified)}
                >
                  {p.isVerified ? 'Revoke Approval' : 'Approve Partner'}
                </button>
              </div>
            </div>
          </div>
        ))}
        {partners.length === 0 && (
          <div className="py-20 text-center text-gray-500 italic">No partner applications found.</div>
        )}
      </div>
    </div>
  );
}
