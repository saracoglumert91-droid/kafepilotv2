'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CampaignsPage() {
  const router = useRouter();

  // Kampanya Liste State'i
  const [campaigns, setCampaigns] = useState([
    { id: 1, title: 'Mutlu Sabahlar İndirimi', discount: '%20 İndirim', target: 'Kahveler & Tatlılar', status: 'Aktif', date: '01 Eylül - 30 Eylül' },
    { id: 2, title: 'Öğle Arası Kafe Molası', discount: '₺30 İndirim', target: 'Tüm Filtre Kahveler', status: 'Aktif', date: '15 Ağustos - 15 Eylül' },
    { id: 3, title: 'Öğrenci Dostu Menü', discount: '₺50 Sabit', target: 'Cheesecake + Latte', status: 'Pasif', date: '01 Ağustos - 20 Ağustos' },
  ]);

  // Modal Kontrol State'leri
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDiscount, setNewDiscount] = useState('');
  const [newTarget, setNewTarget] = useState('');
  const [newDate, setNewDate] = useState('');

  // Kampanya Silme Fonksiyonu
  const handleDelete = (id: number) => {
    setCampaigns(campaigns.filter((camp) => camp.id !== id));
  };

  // Kampanya Durumunu Değiştirme (Aktif/Pasif)
  const handleToggleStatus = (id: number) => {
    setCampaigns(
      campaigns.map((camp) => {
        if (camp.id === id) {
          return { ...camp, status: camp.status === 'Aktif' ? 'Pasif' : 'Aktif' };
        }
        return camp;
      })
    );
  };

  // Yeni Kampanya Ekleme Fonksiyonu
  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDiscount) return;

    const newCamp = {
      id: Date.now(),
      title: newTitle,
      discount: newDiscount,
      target: newTarget || 'Genel Menü',
      status: 'Aktif',
      date: newDate || 'Süresiz',
    };

    setCampaigns([newCamp, ...campaigns]);
    // Formu sıfırla ve kapat
    setNewTitle('');
    setNewDiscount('');
    setNewTarget('');
    setNewDate('');
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex relative">
      
      {/* Sol Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col justify-between p-6">
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 font-bold text-slate-900">
            <span className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-md">KP</span>
            <span className="text-lg tracking-tight">KafePilot</span>
          </div>
          <nav className="space-y-1.5 text-xs font-semibold text-slate-600">
            <Link href="/dashboard" className="block w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-100 transition">⌂ Genel Bakış</Link>
            <Link href="/menu" className="block w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-100 transition">▣ Menü Yönetimi</Link>
            <span className="block w-full text-left px-3.5 py-2.5 rounded-xl opacity-55 cursor-not-allowed">✦ AI İçerik Üretici</span>
            <Link href="/campaigns" className="block w-full text-left px-3.5 py-2.5 rounded-xl bg-orange-500 text-white shadow-sm">◉ Kampanyalar</Link>
            <Link href="/dashboard" className="block w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-100 transition">↗ İstatistikler</Link>
          </nav>
        </div>
        <button onClick={() => router.push('/')} className="text-xs font-semibold text-rose-600 hover:bg-rose-50 p-2.5 rounded-xl transition text-left cursor-pointer">
          ← Çıkış Yap
        </button>
      </aside>

      {/* Ana İçerik */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 max-w-7xl mx-auto overflow-y-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Pazarlama Araçları</span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Kampanya Merkezi ◉</h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer"
            >
              + Yeni Kampanya Oluştur
            </button>
          </div>
        </div>

        {/* Kampanya Kartları Listesi */}
        {campaigns.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-3">
            <p className="text-sm font-bold text-slate-700">Şu anda aktif veya pasif kampanya bulunmuyor.</p>
            <p className="text-xs text-slate-400">Yeni bir kampanya oluşturarak müşterilerinin dikkatini çekebilirsin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {campaigns.map((camp) => (
              <div key={camp.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 hover:border-orange-300 transition flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${camp.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-100 text-slate-500'}`}>
                      {camp.status}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{camp.date}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{camp.title}</h3>
                    <p className="text-xs text-orange-600 font-bold mt-1">{camp.discount}</p>
                  </div>
                  <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <b>Geçerli Alan:</b> {camp.target}
                  </p>
                </div>
                
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button 
                    onClick={() => handleToggleStatus(camp.id)}
                    className="text-slate-600 hover:text-orange-600 font-semibold cursor-pointer transition"
                  >
                    {camp.status === 'Aktif' ? 'Pasife Al' : 'Aktif Yap'}
                  </button>
                  <button 
                    onClick={() => handleDelete(camp.id)}
                    className="text-rose-600 hover:underline font-semibold cursor-pointer"
                  >
                    Kaldır
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Yeni Kampanya Ekleme Modalı (Popup) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">Yeni Kampanya Ekle</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCampaign} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Kampanya Başlığı</label>
                <input 
                  type="text" 
                  required
                  placeholder="Örn: Akşam Üstü Kahve Fırsatı" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">İndirim / Fırsat Oranı</label>
                <input 
                  type="text" 
                  required
                  placeholder="Örn: %15 İndirim veya ₺40 İndirim" 
                  value={newDiscount}
                  onChange={(e) => setNewDiscount(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Geçerli Olduğu Alan / Ürün</label>
                <input 
                  type="text" 
                  placeholder="Örn: Tüm Sıcak İçecekler" 
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Tarih Aralığı</label>
                <input 
                  type="text" 
                  placeholder="Örn: 10 Eylül - 25 Eylül" 
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition cursor-pointer"
                >
                  İptal
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-orange-500/20 cursor-pointer"
                >
                  Kampanyayı Ekle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}