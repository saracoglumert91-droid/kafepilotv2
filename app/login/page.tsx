'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Giriş simülasyonu, direkt panele atar
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 selection:bg-orange-500 selection:text-white">
      <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-200 space-y-8">
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-lg font-black shadow-lg shadow-orange-500/25 mx-auto">
            KP
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Tekrar Hoş Geldin 👋</h1>
          <p className="text-xs text-slate-500 font-medium">KafePilot işletme paneline giriş yap</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">İşletme E-Posta</label>
            <input 
              type="email" 
              required 
              placeholder="ornek@kafe.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-orange-500 text-slate-900 font-medium"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Şifre</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-orange-500 text-slate-900 font-medium"
            />
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 text-white font-black rounded-2xl text-xs transition shadow-lg shadow-orange-500/25 cursor-pointer mt-2"
          >
            Giriş Yap →
          </button>
        </form>

        <div className="text-center text-xs font-medium text-slate-500">
          Hesabın yok mu?{' '}
          <Link href="/register" className="text-orange-600 font-bold hover:underline">
            Hemen Ücretsiz Kayıt Ol
          </Link>
        </div>

      </div>
    </div>
  );
}