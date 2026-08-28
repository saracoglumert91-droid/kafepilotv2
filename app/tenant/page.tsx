'use client';

import { useState, useEffect } from 'react';

export default function TenantPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // İşletme Bilgileri
  const [cafeName, setCafeName] = useState('Lumiere Cafe');
  const [ownerName, setOwnerName] = useState('Mert Saraçoğlu');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tables' | 'menu' | 'stats' | 'settings'>('dashboard');

  // Canlı Veriler
  const [tables, setTables] = useState([
    { id: 1, name: 'Masa 1', status: 'Dolu', items: [{ name: 'Americano', price: 95, count: 2 }] },
    { id: 2, name: 'Masa 2', status: 'Boş', items: [] },
  ]);
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Americano', category: 'Kahveler', price: 95, isPopular: true, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Latte', category: 'Kahveler', price: 110, isPopular: false, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop' },
  ]);

  const [totalViews, setTotalViews] = useState(480);
  const [satisfactionScore, setSatisfactionScore] = useState(4.9);
  const [totalRatingCount, setTotalRatingCount] = useState(12);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState('Masa 1');
  const [quickTableName, setQuickTableName] = useState('');
  const [showQuickAddTable, setShowQuickAddTable] = useState(false);

  // Oturum kontrolü
  useEffect(() => {
    const session = localStorage.getItem('cp_tenant_auth');
    if (session === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Örnek doğrulama (Gerçek projede veritabanı veya Supabase/Auth API kontrolü yapılır)
    if (email && password.length >= 6) {
      localStorage.setItem('cp_tenant_auth', 'true');
      setIsAuthenticated(true);
      alert('🚀 Giriş başarılı kanka! Panele yönlendiriliyorsun.');
    } else {
      alert('Lütfen geçerli bir e-posta ve en az 6 karakterli şifre gir kanka!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('cp_tenant_auth');
    setIsAuthenticated(false);
  };

  const handleQuickAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTableName.trim()) return;
    const newTable = { id: Date.now(), name: quickTableName.trim(), status: 'Boş', items: [] };
    setTables([...tables, newTable]);
    setSelectedTable(quickTableName.trim());
    setQuickTableName('');
    setShowQuickAddTable(false);
  };

  const handleDownloadQrPdf = () => {
    const win = window.open('', '_blank');
    if (!win) return;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${window.location.origin}/menu?table=${encodeURIComponent(selectedTable)}`;

    win.document.write(`
      <html>
        <head>
          <title>${cafeName} - ${selectedTable} QR Menü</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #fff; color: #1e293b; }
            .card { border: 4px dashed #f97316; border-radius: 24px; padding: 40px; display: inline-block; max-width: 400px; }
            h1 { font-size: 28px; margin-bottom: 5px; color: #0f172a; }
            h2 { font-size: 22px; color: #f97316; margin-top: 0; }
            p { font-size: 14px; color: #64748b; margin-bottom: 25px; }
            img { width: 250px; height: 250px; border-radius: 12px; }
            .footer { margin-top: 25px; font-size: 12px; font-weight: bold; color: #94a3b8; letter-spacing: 1px; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>${cafeName}</h1>
            <h2>${selectedTable}</h2>
            <p>Menüyü incelemek için telefon kameranızı okutun.</p>
            <img src="${qrImageUrl}" alt="QR Kod" />
            <div class="footer">KAFEPILOT CUSTOM DOMAIN SYSTEM</div>
          </div>
          <script>window.onload = function() { setTimeout(() => { window.print(); }, 500); };</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  // Eğer giriş yapılmadıysa Özel Domain Giriş Ekranını göster
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-2xl border border-slate-800 space-y-6 text-slate-900">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-lg font-black mx-auto shadow-md">CP</div>
            <h1 className="text-xl font-black">{cafeName} Yönetici Girişi</h1>
            <p className="text-xs text-slate-500">Lütfen işletme e-posta ve şifrenizle giriş yapın.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">İşletme E-Posta Adresi</label>
              <input 
                type="email" 
                required 
                placeholder="isletme@lumierecafe.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700">Şifre</label>
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-orange-500" 
              />
            </div>
            <button 
              type="submit" 
              className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-500/25 cursor-pointer hover:opacity-95"
            >
              Panoya Güvenli Giriş Yap 🔒
            </button>
          </form>
          <div className="text-center pt-2">
            <span className="text-[10px] text-slate-400 font-medium">KafePilot Altyapısı ile Korunmaktadır.</span>
          </div>
        </div>
      </div>
    );
  }

  // Giriş yapıldıysa doğrudan o özel domainin Dashboard ekranı açılır
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex relative">
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 font-bold text-slate-900">
            <span className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-md">CP</span>
            <div>
              <span className="text-sm tracking-tight block truncate max-w-[140px]" title={cafeName}>{cafeName}</span>
              <span className="text-[10px] text-emerald-600 font-bold">● Custom Domain Aktif</span>
            </div>
          </div>
          <nav className="space-y-1.5 text-xs font-semibold text-slate-600">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'dashboard' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>⌂ Genel Bakış</button>
            <button onClick={() => setActiveTab('tables')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'tables' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>🛎️ Masalar & Adisyon</button>
            <button onClick={() => setActiveTab('menu')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'menu' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>▣ Menü Yönetimi</button>
            <button onClick={() => setActiveTab('stats')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'stats' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>↗ İstatistikler & Puanlama</button>
          </nav>
        </div>
        <button onClick={handleLogout} className="text-xs font-semibold text-rose-600 hover:bg-rose-50 p-2.5 rounded-xl transition text-left cursor-pointer">← Oturumu Kapat</button>
      </aside>

      <main className="flex-1 p-6 sm:p-10 space-y-8 max-w-7xl mx-auto overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Özel Domain Yönetim Paneli</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Hoş Geldin, {ownerName} 👋</h1>
              </div>
              <button onClick={() => setIsQrModalOpen(true)} className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer">📱 QR Kod Oluştur & İndir</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Aktif Dolu Masalar</span>
                <h3 className="text-2xl font-black text-orange-600">{tables.filter(t => t.status === 'Dolu').length} Masa Dolu</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Toplam Menü Ürünü</span>
                <h3 className="text-2xl font-black text-slate-900">{menuItems.length} Ürün</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Müşteri Memnuniyeti</span>
                <h3 className="text-2xl font-black text-amber-500">{satisfactionScore} / 5.0 ⭐</h3>
              </div>
            </div>
          </div>
        )}

        {/* İSTATİSTİKLER VE PUANLAMA */}
        {activeTab === 'stats' && (
          <div className="space-y-8">
            <h1 className="text-2xl font-black text-slate-900">Canlı Puanlama ve İstatistikler ↗</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">QR Menü Ziyaretçi Sayacı</span>
                <h3 className="text-3xl font-black text-slate-900">{totalViews}</h3>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Ortalama Müşteri Puanı (QR'dan Gelen)</span>
                <h3 className="text-3xl font-black text-amber-500">{satisfactionScore} ⭐ ({totalRatingCount} Oy)</h3>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* QR KOD MODALI (HIZLI MASA EKLEME İLE) */}
      {isQrModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-sm w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6 text-center text-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-900 text-base">Masa QR Kodu</h3>
              <button onClick={() => { setIsQrModalOpen(false); setShowQuickAddTable(false); }} className="text-slate-400 font-bold text-sm cursor-pointer">✕</button>
            </div>

            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-slate-600">Masa Seçimi</label>
                <button onClick={() => setShowQuickAddTable(!showQuickAddTable)} className="text-[11px] font-bold text-orange-600 hover:underline cursor-pointer">
                  {showQuickAddTable ? '✕ İptal' : '+ Yeni Masa Ekle'}
                </button>
              </div>

              {!showQuickAddTable ? (
                <select value={selectedTable} onChange={(e) => setSelectedTable(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800">
                  {tables.map(t => (<option key={t.id} value={t.name}>{t.name}</option>))}
                </select>
              ) : (
                <form onSubmit={handleQuickAddTable} className="flex gap-2">
                  <input type="text" required placeholder="Örn: Masa 5" value={quickTableName} onChange={(e) => setQuickTableName(e.target.value)} className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900" />
                  <button type="submit" className="px-4 py-2.5 bg-orange-500 text-white font-bold rounded-xl text-xs cursor-pointer shadow-sm">Ekle</button>
                </form>
              )}
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col items-center justify-center space-y-4">
              <div className="w-36 h-36 bg-white p-3 rounded-2xl shadow-md border border-slate-200 flex items-center justify-center">
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${window.location.origin}/menu?table=${encodeURIComponent(selectedTable)}`} alt="QR" className="w-full h-full object-contain rounded-lg" />
              </div>
              <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">{selectedTable} QR'ı</span>
            </div>
            
            <div className="space-y-2">
              <button onClick={handleDownloadQrPdf} className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md shadow-orange-500/25">📥 QR Kodu PDF Olarak İndir</button>
              <button onClick={() => { setIsQrModalOpen(false); setShowQuickAddTable(false); }} className="w-full py-2.5 bg-slate-100 font-bold rounded-xl text-xs cursor-pointer text-slate-700">Kapat</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}