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
      
      {/* Üst Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5 font-bold text-slate-900 cursor-pointer" onClick={() => router.push('/')}>
          <span className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-md">KP</span>
          <span className="text-lg tracking-tight">KafePilot</span>
        </div>
        
        <div className="flex items-center gap-6 text-xs font-bold text-slate-600 hidden md:flex">
          <a href="#ozellikler" className="hover:text-orange-600 transition">Özellikler</a>
          <a href="#nasil-calisiyor" className="hover:text-orange-600 transition">Nasıl Çalışır?</a>
          <a href="#fiyatlar" className="hover:text-orange-600 transition">Paketler</a>
          <a href="#sss" className="hover:text-orange-600 transition">SSS</a>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/login')}
            className="hidden sm:block px-4 py-2.5 text-slate-600 hover:text-slate-900 text-xs font-bold transition cursor-pointer"
          >
            Giriş Yap
          </button>
          <button 
            onClick={() => router.push('/login')}
            className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer"
          >
            Kayıt Ol / Ücretsiz Dene
          </button>
        </div>
      </header>

      {/* Hero Bölümü */}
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
              onClick={() => router.push('/login')}
              className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-orange-500/25 cursor-pointer"
            >
              Ücretsiz başla →
            </button>
            <a 
              href="#nasil-calisiyor"
              className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl text-xs transition text-center"
            >
              Nasıl çalışıyor?
            </a>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-bold text-slate-400 pt-2">
            <span>✓ Kredi kartı gerekmez</span>
            <span>✓ Kurulum dakikalar içinde</span>
            <span>✓ Mobil uyumlu</span>
          </div>
        </div>

        {/* Sağ Panel Önizleme */}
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

      {/* --- ÖZELLİKLER BÖLÜMÜ --- */}
      <section id="ozellikler" className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Yetenekler</span>
            <h2 className="text-3xl font-black text-slate-900">KafeYönetiminde Devrim Yaratan Özellikler 🚀</h2>
            <p className="text-xs text-slate-600 font-medium">İşletmenizi dijital dünyada bir adım öne taşıyacak güçlü araçlar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center font-bold text-lg">📱</div>
              <h3 className="font-black text-slate-900 text-base">QR Menü & Otomatik Görsel</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Ürün eklerken yapay zeka ile iştah açıcı profesyonel fotoğraflar seçin, masalar için QR kod oluşturun.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center font-bold text-lg">✦</div>
              <h3 className="font-black text-slate-900 text-base">AI Stüdyo (İçerik & Metin)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Menü açıklamaları, Instagram gönderileri ve kampanya duyuruları için yapay zekadan anında destek alın.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center font-bold text-lg">📈</div>
              <h3 className="font-black text-slate-900 text-base">Canlı İstatistikler & Temalar</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Menü görüntülenmelerini takip edin, şifre ve maillerinizi yönetip zevkinize göre temalar seçin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- NASIL ÇALIŞIYOR BÖLÜMÜ --- */}
      <section id="nasil-calisiyor" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Adım Adım Süreç</span>
            <h2 className="text-3xl font-black text-slate-900">KafePilot Nasıl Çalışır? ⚙️</h2>
            <p className="text-xs text-slate-600 font-medium">Dakikalar içinde dijital altyapınızı kurun ve müşterilerinizle buluşun.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4 text-center p-6">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center mx-auto font-black text-base shadow-md shadow-orange-500/25">1</div>
              <h3 className="font-black text-slate-900 text-base">Hesabını Oluştur</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Ücretsiz kayıt ol butonuna basarak işletme adını gir ve saniyeler içinde paneline giriş yap.</p>
            </div>
            <div className="space-y-4 text-center p-6">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center mx-auto font-black text-base shadow-md shadow-orange-500/25">2</div>
              <h3 className="font-black text-slate-900 text-base">Menünü ve Görsellerini Ekle</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Ürünlerini eklerken AI destekli görsel motorumuzla en iştah açıcı fotoğrafları tek tıkla ürüne tanımla.</p>
            </div>
            <div className="space-y-4 text-center p-6">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-2xl flex items-center justify-center mx-auto font-black text-base shadow-md shadow-orange-500/25">3</div>
              <h3 className="font-black text-slate-900 text-base">QR Kodları Masalara Koy</h3>
              <p className="text-xs text-slate-600 leading-relaxed">Masa QR kodlarını oluşturup indir, masalara yerleştir. Müşterilerin anında dijital menünle tanışsın!</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FİYATLAR & PAKETLER BÖLÜMÜ --- */}
      <section id="fiyatlar" className="py-20 bg-slate-50/50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Esnek Fiyatlandırma</span>
            <h2 className="text-3xl font-black text-slate-900">İşletmeniz İçin En Uygun Paketi Seçin 💎</h2>
            <p className="text-xs text-slate-600 font-medium">Küçük kafelerden büyük zincir restoranlara kadar herkes için uygun çözümler.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Paket 1: Başlangıç */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold uppercase">Başlangıç</span>
                <h3 className="text-2xl font-black text-slate-900">Küçük Kafeler</h3>
                <p className="text-xs text-slate-500">Yeni başlayan veya tek şubeli samimi işletmeler için ideal.</p>
                <div className="pt-2">
                  <span className="text-4xl font-black text-slate-900">Ücretsiz</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700 pt-4 border-t border-slate-100">
                  <li className="flex items-center gap-2">✓ 30 Menü Ürünü Limiti</li>
                  <li className="flex items-center gap-2">✓ QR Kod Oluşturma</li>
                  <li className="flex items-center gap-2">✓ Standart AI Görsel Desteği</li>
                  <li className="flex items-center gap-2 text-slate-400">✕ Gelişmiş İstatistikler</li>
                </ul>
              </div>
              <button 
                onClick={() => router.push('/login')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition cursor-pointer"
              >
                Ücretsiz Başla
              </button>
            </div>

            {/* Paket 2: Profesyonel (Popüler) */}
            <div className="bg-slate-900 text-white p-8 rounded-3xl border-2 border-orange-500 shadow-xl space-y-6 flex flex-col justify-between relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-[10px] font-black tracking-wide uppercase shadow-md">
                En Çok Tercih Edilen 🔥
              </div>
              <div className="space-y-4">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-[10px] font-bold uppercase">Profesyonel</span>
                <h3 className="text-2xl font-black text-white">Büyüyen Kafeler</h3>
                <p className="text-xs text-slate-400">Müşterilerini etkilemek ve satışlarını artırmak isteyenler.</p>
                <div className="pt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">299 TL</span>
                  <span className="text-xs text-slate-400">/ ay</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-300 pt-4 border-t border-slate-800">
                  <li className="flex items-center gap-2">✓ Sınırsız Menü Ürünü</li>
                  <li className="flex items-center gap-2">✓ Sınırsız AI Görsel & Metin Üretici</li>
                  <li className="flex items-center gap-2">✓ Masa QR Kod Yönetimi</li>
                  <li className="flex items-center gap-2">✓ Canlı Görüntülenme İstatistikleri</li>
                  <li className="flex items-center gap-2">✓ Öncelikli WhatsApp Destek</li>
                </ul>
              </div>
              <button 
                onClick={() => router.push('/login')}
                className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 text-white font-bold rounded-xl text-xs transition shadow-lg shadow-orange-500/25 cursor-pointer"
              >
                Hemen Abone Ol
              </button>
            </div>

            {/* Paket 3: Enterprise */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-[10px] font-bold uppercase">Enterprise</span>
                <h3 className="text-2xl font-black text-slate-900">Zincir İşletmeler</h3>
                <p className="text-xs text-slate-500">Birden fazla şubesi olan kurumsal restoran ve kafeler.</p>
                <div className="pt-2 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-slate-900">799 TL</span>
                  <span className="text-xs text-slate-500">/ ay</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700 pt-4 border-t border-slate-100">
                  <li className="flex items-center gap-2">✓ Çoklu Şube Yönetimi</li>
                  <li className="flex items-center gap-2">✓ Sınırsız Her Şey</li>
                  <li className="flex items-center gap-2">✓ Özel Tema ve Markalama</li>
                  <li className="flex items-center gap-2">✓ 7/24 Özel Destek Hattı</li>
                </ul>
              </div>
              <button 
                onClick={handleWhatsAppSupport}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs transition cursor-pointer"
              >
                Bize Ulaşın
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Alt Footer */}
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