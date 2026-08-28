'use client';

import { useState, useEffect } from 'react';

interface CafeDomain {
  id: number;
  cafe_name: string;
  owner_name: string;
  custom_domain: string;
  domain_status: string;
  updated_at: string;
}

export default function DomainManager() {
  const [domainInput, setDomainInput] = useState('');
  const [domainList, setDomainList] = useState<CafeDomain[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchDomains = async () => {
    try {
      const res = await fetch('/api/domain');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setDomainList(data.data);
      }
    } catch (err) {
      console.error('Domainler yüklenirken hata:', err);
    }
  };

  useEffect(() => {
    fetchDomains();
  }, []);

  const handleSaveDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const cleanedDomain = domainInput
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, '')
        .replace(/\/$/, '');

      if (!cleanedDomain) {
        throw new Error('Lütfen geçerli bir domain girin.');
      }

      const res = await fetch('/api/domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          domain: cleanedDomain, 
          cafeName: 'Luma Cafe', 
          ownerName: 'Mert Saraçoğlu' 
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Domain kaydedilemedi.');
      }

      setDomainList(data.data);
      setDomainInput('');
      setSuccessMsg('Domain başarıyla eklendi!');
    } catch (err: any) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 my-6">
      {/* Domain Ekleme Formu */}
      <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-4 shadow-xl">
        <h2 className="text-lg font-semibold text-white">Özel Domain Yönetimi</h2>
        
        <form onSubmit={handleSaveDomain} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="ornekcafe.com"
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              className="flex-1 bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-orange-600 hover:bg-orange-500 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-all disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Kaydediliyor...' : 'Domain Ekle'}
            </button>
          </div>

          {errorMsg && <p className="text-red-500 text-xs font-medium">{errorMsg}</p>}
          {successMsg && <p className="text-green-500 text-xs font-medium">{successMsg}</p>}
        </form>
      </div>

      {/* Kayıtlı Domainler Listesi (Alt Alta) */}
      <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <h3 className="text-lg font-semibold text-white">Kayıtlı Domainler</h3>
          <span className="text-xs bg-neutral-800 text-neutral-300 px-2.5 py-1 rounded-full font-medium">
            Toplam: {domainList.length}
          </span>
        </div>
        
        <div className="space-y-3">
          {domainList.length === 0 ? (
            <p className="text-neutral-500 text-sm py-4 text-center">Henüz eklenmiş bir özel domain bulunmuyor.</p>
          ) : (
            domainList.map((item) => (
              <div 
                key={item.id} 
                className="bg-neutral-950 border border-neutral-800/80 p-4 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="font-semibold text-orange-400 text-base">{item.custom_domain}</span>
                  <p className="text-xs text-neutral-400 mt-0.5">{item.cafe_name} • {item.owner_name}</p>
                </div>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-medium">
                  {item.domain_status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}