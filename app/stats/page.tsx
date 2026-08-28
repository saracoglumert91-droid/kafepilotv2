'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  const handleWhatsAppSupport = () => {
    const phoneNumber = '905000000000'; // Kendi WhatsApp numaranı buraya yazabilirsin
    const message = encodeURIComponent('Merhaba KafePilot, destek hattından bilgi almak istiyorum.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between selection:bg-orange-500 selection:text-white relative">
      
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5 font-bold text-slate-900">
          <span className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-md">KP</span>
          <span className="text-lg tracking-tight">KafePilot</span>
        </div>
        <div className="flex items-center gap-6 text-xs font-bold text-slate-600 hidden md:flex">
          <a href="#ozellikler" className="hover:text-orange-600 transition">Özellikler</a>
          <a href="#fiyatlar" className="hover:text-orange-600 transition">Fiyatlar</a>
          <a href="#sss" className="hover:text-orange-600 transition">SSS</a>
        </div>
        <div>
          <button 
            onClick={() => router.push('/dashboard')}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer"
          >
            Ücretsiz Dene
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto w-full px-6 py-12 lg:py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        <div className="max-w-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 text-[11px] font-bold">
            <span>☕ Kafeler için hepsi bir arada işletme paneli</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
            Kafenizin dijital işlerini <span className="text-orange-600">tek yerden</span> yönetin.
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            QR menünüzü oluşturun, kampanyalar hazırlayın, sosyal medya içerikleri üretin ve işletmenizin performansını tek panelden takip edin.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <button 
              onClick={() => router.push('/dashboard')}
              className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-orange-500/25 cursor-pointer"
            >
              Ücretsiz başla →
            </button>
            <button 
              onClick={() => router.push('/dashboard')}
              className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition cursor-pointer"
            >
              Nasıl çalışıyor?
            </button>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-bold text-slate-400 pt-2">
            <span>✓ Kredi kartı gerekmez</span>
            <span>✓ Kurulum dakikalar içinde</span>
            <span>✓ Mobil uyumlu</span>
          </div>
        </div>

        <div className="w-full lg:w-[500px] bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 relative">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
            <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
            <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
            <span className="text-[11px] font-bold text-slate-400 ml-auto">KafePilot Panel</span>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-orange-600 uppercase">Yönetim</span>
                <h3 className="text-sm font-black text-slate-900">Günaydın, Mert ☕</h3>
              </div>
              <span className="w-8 h-8 bg-orange-500 text-white rounded-xl flex items-center justify-center font-bold text-xs">M</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[9px] text-slate-400 font-medium">Görüntülenme</span>
                <h4 className="text-sm font-black text-slate-900">1.284</h4>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[9px] text-slate-400 font-medium">AI İçerik</span>
                <h4 className="text-sm font-black text-orange-600">37</h4>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <span className="text-[9px] text-slate-400 font-medium">Kampanya</span>
                <h4 className="text-sm font-black text-slate-900">4</h4>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-8 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center text-xs font-bold text-slate-400 space-x-6">
          <span>QR MENÜ</span>
          <span>•</span>
          <span>AI İÇERİK</span>
          <span>•</span>
          <span>KAMPANYA</span>
          <span>•</span>
          <span>İSTATİSTİK</span>
          <span>•</span>
          <span>İŞLETME PANELİ</span>
        </div>
      </footer>

      {/* Sağ Alt Köşe Sabit WhatsApp Destek Butonu */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppSupport}
          className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 font-bold text-xs cursor-pointer group"
          title="WhatsApp Destek Hattı"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
          <span className="tracking-wide">Canlı Destek</span>
        </button>
      </div>

    </div>
  );
}