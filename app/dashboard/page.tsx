'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CafeDomain {
  id: number;
  cafe_name: string;
  owner_name: string;
  custom_domain: string;
  domain_status: string;
  updated_at: string;
}

export default function KafePilotDashboard() {
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState<'dashboard' | 'menu' | 'tables' | 'ai' | 'stats' | 'subscription' | 'domain' | 'settings'>('dashboard');
  
  const [ownerName, setOwnerName] = useState('Mert');
  const [cafeName, setCafeName] = useState('Mert Kafe');
  const [businessEmail, setBusinessEmail] = useState('ornek@mail.com');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const [totalViews, setTotalViews] = useState(420);
  const [satisfactionScore, setSatisfactionScore] = useState(4.8);
  const [totalRatingCount, setTotalRatingCount] = useState(0);

  const [customDomainInput, setCustomDomainInput] = useState('');
  const [domainList, setDomainList] = useState<CafeDomain[]>([]);
  const [isSavingDomain, setIsSavingDomain] = useState(false);

  // AI Stüdyo state'leri
  const [aiMode, setAiMode] = useState<'text' | 'image'>('text');
  const [aiType, setAiType] = useState('Ürün Açıklaması');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const fetchDomains = async (currentUser: string) => {
    try {
      const res = await fetch(`/api/domain?owner=${encodeURIComponent(currentUser)}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setDomainList(data.data);
      }
    } catch (err) {
      console.error('Domainler yüklenirken hata:', err);
    }
  };

  const sendLogToServer = async (action: string, details: string) => {
    try {
      await fetch('/api/domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, details, ownerName, email: businessEmail }),
      });
    } catch (err) {
      console.error('Log gönderilemedi:', err);
    }
  };

  const refreshStats = () => {
    const views = localStorage.getItem('cp_totalViews');
    if (views) setTotalViews(parseInt(views, 10));

    const ratings = JSON.parse(localStorage.getItem('cp_ratings') || '[5, 5, 4, 5, 4]');
    setTotalRatingCount(ratings.length);
    if (ratings.length > 0) {
      const avg = ratings.reduce((a: number, b: number) => a + b, 0) / ratings.length;
      setSatisfactionScore(parseFloat(avg.toFixed(1)));
    }
  };

  useEffect(() => {
    const savedEmail = localStorage.getItem('cp_email') || 'saracoglumert91@gmail.com';
    const savedName = localStorage.getItem('cp_ownerName') || 'Mert';
    const savedCafe = localStorage.getItem('cp_cafeName') || 'Mert Kafe';

    setBusinessEmail(savedEmail);
    setOwnerName(savedName);
    setCafeName(savedCafe);

    fetchDomains(savedName);
    refreshStats();
  }, []);

  const handleSaveDomain = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customDomainInput.trim()) return;

    const cleanedDomain = customDomainInput
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/$/, '')
      .trim();

    setIsSavingDomain(true);

    try {
      const res = await fetch('/api/domain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: cleanedDomain, cafeName: cafeName, ownerName: ownerName, email: businessEmail }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Veritabanı kayıt başarısız.');
      }

      setDomainList(data.data);
      setCustomDomainInput('');
      alert(`🌐 Özel domain (${cleanedDomain}) başarıyla eklendi kanka!`);
    } catch (err: any) {
      console.error(err);
      alert('Kayıt hatası: ' + err.message);
    } finally {
      setIsSavingDomain(false);
    }
  };

  const handleDeleteDomain = async (id: number) => {
    if (!confirm('Bu domaini silmek istediğine emin misin kanka?')) return;

    try {
      const res = await fetch(`/api/domain?id=${id}&owner=${encodeURIComponent(ownerName)}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (data.success && Array.isArray(data.data)) {
        setDomainList(data.data);
        alert('Domain başarıyla silindi kanka!');
      } else {
        throw new Error(data.error || 'Silinemedi.');
      }
    } catch (err: any) {
      alert('Hata: ' + err.message);
    }
  };

  const [currentPlan, setCurrentPlan] = useState({
    name: 'Başlangıç Paketi',
    price: 'Ücretsiz',
    status: 'Aktif',
    maxProducts: 30,
    maxAiMonthly: 10,
    usedAiCount: 3
  });

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedPlanToBuy, setSelectedPlanToBuy] = useState<{ name: string; price: string; maxProducts: number; maxAiMonthly: number } | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'card' | '3d'>('card');
  const [smsCode, setSmsCode] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const menuPlans = [
    { name: 'Başlangıç Paketi', price: 'Ücretsiz', maxProducts: 30, maxAiMonthly: 10, desc: 'Küçük ve yeni işletmeler için ideal.' },
    { name: 'Pro Paket', price: '499 TL / ay', maxProducts: 150, maxAiMonthly: 50, desc: 'Büyüyen kafeler için gelişmiş özellikler.' },
    { name: 'Premium Paket 👑', price: '999 TL / ay', maxProducts: 'Sınırsız', maxAiMonthly: 'Sınırsız AI', desc: 'Zincir işletmeler ve büyük kafeler için sınırsız güç.' },
  ];

  const handleStartCheckout = (plan: any) => {
    if (plan.price === 'Ücretsiz') {
      alert('Bu paket zaten ücretsiz kanka!');
      return;
    }
    setSelectedPlanToBuy(plan);
    setCheckoutStep('card');
    setCardNumber('');
    setCardHolder('');
    setCardExpiry('');
    setCardCvc('');
    setSmsCode('');
    setIsCheckoutOpen(true);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutStep === 'card') {
      if (!cardNumber || !cardHolder || !cardExpiry || !cardCvc) {
        alert('Lütfen tüm kart bilgilerini doldur kanka!');
        return;
      }
      setCheckoutStep('3d');
    } else {
      if (!smsCode) {
        alert('Lütfen SMS onay kodunu gir kanka!');
        return;
      }
      setIsProcessingPayment(true);
      setTimeout(() => {
        setIsProcessingPayment(false);
        setIsCheckoutOpen(false);
        if (selectedPlanToBuy) {
          setCurrentPlan({
            name: selectedPlanToBuy.name,
            price: selectedPlanToBuy.price,
            status: 'Aktif (3D Güvenli)',
            maxProducts: typeof selectedPlanToBuy.maxProducts === 'number' ? selectedPlanToBuy.maxProducts : 9999,
            maxAiMonthly: typeof selectedPlanToBuy.maxAiMonthly === 'number' ? selectedPlanToBuy.maxAiMonthly : 999,
            usedAiCount: 0
          });
          sendLogToServer('PAKET_SATIN_ALIMI', `${ownerName} (${cafeName}) - ${selectedPlanToBuy.name} (${selectedPlanToBuy.price}) paketini 3D Secure ile satın aldı.`);
        }
        alert('🎉 Tebrikler kanka! Ödeme başarıyla tamamlandı ve paketin aktifleşti!');
      }, 1500);
    }
  };

  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Americano', category: 'Kahveler', price: 95, status: 'Satışta', isPopular: true, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Latte', category: 'Kahveler', price: 110, status: 'Satışta', isPopular: false, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Cheesecake', category: 'Tatlılar', price: 140, status: 'Satışta', isPopular: true, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop' },
  ]);

  useEffect(() => {
    const savedMenu = localStorage.getItem('cp_global_menu');
    if (savedMenu) {
      try {
        setMenuItems(JSON.parse(savedMenu));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const updateAndSaveMenu = (newItems: any[]) => {
    setMenuItems(newItems);
    localStorage.setItem('cp_global_menu', JSON.stringify(newItems));
  };

  const handleTogglePopular = (id: number) => {
    const updated = menuItems.map(item => {
      if (item.id === id) {
        const nextStatus = !item.isPopular;
        sendLogToServer('MENÜ_GÜNCELLEME', `"${item.name}" ürününün popülerlik durumu: ${nextStatus ? 'Popüler yapıldı' : 'Kaldırıldı'}`);
        return { ...item, isPopular: nextStatus };
      }
      return item;
    });
    updateAndSaveMenu(updated);
  };

  const [tables, setTables] = useState([
    { id: 1, name: 'Masa 1', status: 'Dolu', items: [{ name: 'Americano', price: 95, count: 2 }, { name: 'Cheesecake', price: 140, count: 1 }] },
    { id: 2, name: 'Masa 2', status: 'Boş', items: [] },
    { id: 3, name: 'Masa 3', status: 'Dolu', items: [{ name: 'Latte', price: 110, count: 1 }] },
  ]);

  const [selectedTableForOrder, setSelectedTableForOrder] = useState<any>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isAddTableModalOpen, setIsAddTableModalOpen] = useState(false);
  const [newTableName, setNewTableName] = useState('');
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState('Masa 1');

  const [quickTableName, setQuickTableName] = useState('');
  const [showQuickAddTable, setShowQuickAddTable] = useState(false);

  useEffect(() => {
    if (tables.length > 0 && !tables.some(t => t.name === selectedTable)) {
      setSelectedTable(tables[0].name);
    }
  }, [tables]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Kahveler');
  const [newPrice, setNewPrice] = useState('');
  const [isNewItemPopular, setIsNewItemPopular] = useState(false);
  const [isGeneratingItemImage, setIsGeneratingItemImage] = useState(false);

  const handleDeleteItem = (id: number) => {
    const target = menuItems.find(i => i.id === id);
    const updated = menuItems.filter((item) => item.id !== id);
    updateAndSaveMenu(updated);
    if (target) {
      sendLogToServer('ÜRÜN_SİLME', `Menüden ürün silindi: ${target.name} (${target.price} TL)`);
    }
  };

  const handleAddNewTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName.trim()) return;
    const newTableObj = { id: Date.now(), name: newTableName.trim(), status: 'Boş', items: [] };
    setTables([...tables, newTableObj]);
    sendLogToServer('MASA_EKLEME', `Yeni masa açıldı: ${newTableName.trim()}`);
    setNewTableName('');
    setIsAddTableModalOpen(false);
  };

  const handleQuickAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTableName.trim()) return;
    const newTableObj = { id: Date.now(), name: quickTableName.trim(), status: 'Boş', items: [] };
    setTables(prev => [...prev, newTableObj]);
    setSelectedTable(quickTableName.trim());
    sendLogToServer('MASA_EKLEME', `Hızlı masa açıldı: ${quickTableName.trim()}`);
    setQuickTableName('');
    setShowQuickAddTable(false);
  };

  const handleDeleteTable = (tableId: number) => {
    const target = tables.find(t => t.id === tableId);
    if (confirm('Bu masayı silmek istediğine emin misin kanka?')) {
      setTables(tables.filter(t => t.id !== tableId));
      if (target) {
        sendLogToServer('MASA_SİLME', `Masa silindi: ${target.name}`);
      }
    }
  };

  const handleCloseTableAccount = (tableId: number) => {
    const target = tables.find(t => t.id === tableId);
    setTables(tables.map(table => {
      if (table.id === tableId) return { ...table, status: 'Boş', items: [] };
      return table;
    }));
    if (target) {
      sendLogToServer('HESAP_KAPATMA', `${target.name} hesabı kapatıldı ve masa boşaltıldı.`);
    }
    setIsOrderModalOpen(false);
  };

  const handleDownloadQrPdf = () => {
    const win = window.open('', '_blank');
    if (!win) {
      alert('Lütfen tarayıcınızın pop-up engelleyicisini kapatın kanka!');
      return;
    }

    const activeDomain = domainList.length > 0 ? domainList[domainList.length - 1].custom_domain : '';
    const baseUrl = activeDomain ? `https://${activeDomain}` : 'https://kafepilot.com';

    sendLogToServer('QR_KOD_OLUŞTURMA', `${selectedTable} için QR menü PDF oluşturuldu ve indirildi.`);

    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${baseUrl}/menu?table=${encodeURIComponent(selectedTable)}`;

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
            <div class="footer">${activeDomain ? activeDomain.toUpperCase() : 'KAFEPILOT QR MENU'}</div>
          </div>
          <script>
            window.onload = function() {
              setTimeout(() => { window.print(); }, 500);
            };
          </script>
        </body>
      </html>
    `);
    win.document.close();
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;

    const numericPrice = parseFloat(newPrice.replace(/[^0-9.]/g, '')) || 100;
    setIsGeneratingItemImage(true);

    let generatedImageUrl = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop';

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'image', prompt: newName, type: 'Ürün Görseli' }),
      });
      const data = await res.json();
      if (data.result) generatedImageUrl = data.result;
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingItemImage(false);
    }

    const newItem = {
      id: Date.now(),
      name: newName,
      category: newCategory.trim() || 'Genel',
      price: numericPrice,
      status: 'Satışta',
      isPopular: isNewItemPopular,
      image: generatedImageUrl
    };

    const updatedMenu = [newItem, ...menuItems];
    updateAndSaveMenu(updatedMenu);

    sendLogToServer('ÜRÜN_EKLEME', `Yeni ürün eklendi: ${newName} (${numericPrice} TL) - Kategori: ${newCategory}`);

    setNewName('');
    setNewCategory('Kahveler');
    setNewPrice('');
    setIsNewItemPopular(false);
    setIsAddModalOpen(false);
    alert(`🚀 "${newItem.name}" menüye eklendi ve QR menü güncellendi kanka!`);
  };

  const handleGenerateAi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt) return;
    setIsGenerating(true);
    if (aiMode === 'text') setAiOutput('');
    else setImageUrl('');

    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: aiMode, prompt: aiPrompt, type: aiType }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      if (aiMode === 'text') {
        setAiOutput(data.result);
        sendLogToServer('AI_ÜRETİM', `Metin üretildi (${aiType}): ${aiPrompt}`);
      } else {
        setImageUrl(data.result);
        sendLogToServer('AI_ÜRETİM', `Görsel üretildi: ${aiPrompt}`);
      }
    } catch (err) {
      alert('Yapay zeka içerik üretirken hata oluştu!');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex relative overflow-x-hidden">
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col justify-between p-6 shrink-0">
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 font-bold text-slate-900">
            <span className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-md">KP</span>
            <div className="overflow-hidden">
              <span className="text-sm tracking-tight block truncate max-w-[140px]" title={cafeName}>{cafeName}</span>
              <span className="text-[10px] text-slate-400 block truncate max-w-[140px]" title={businessEmail}>{businessEmail}</span>
            </div>
          </div>
          <nav className="space-y-1.5 text-xs font-semibold text-slate-600">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'dashboard' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>⌂ Genel Bakış</button>
            <button onClick={() => setActiveTab('tables')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'tables' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>🛎️ Masalar & Adisyon</button>
            <button onClick={() => setActiveTab('menu')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'menu' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>▣ Menü Yönetimi & Görseller</button>
            <button onClick={() => setActiveTab('ai')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'ai' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>✦ AI Stüdyo</button>
            <button onClick={() => { setActiveTab('stats'); refreshStats(); }} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'stats' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>↗ İstatistikler</button>
            <button onClick={() => setActiveTab('subscription')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'subscription' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>💳 Paketim & Abonelik</button>
            <button onClick={() => setActiveTab('domain')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'domain' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>🌐 Özel Domain (Custom)</button>
            <button onClick={() => setActiveTab('settings')} className={`w-full text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer ${activeTab === 'settings' ? 'bg-orange-500 text-white shadow-sm' : 'hover:bg-slate-100'}`}>⚙️ Ayarlar</button>
          </nav>
        </div>
        <button onClick={() => router.push('/')} className="text-xs font-semibold text-rose-600 hover:bg-rose-50 p-2.5 rounded-xl transition text-left cursor-pointer">← Çıkış Yap</button>
      </aside>

      <main className="flex-1 p-6 sm:p-10 space-y-8 max-w-7xl mx-auto overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">{cafeName} Yönetim Paneli</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Hoş Geldin, {ownerName} 👋</h1>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setActiveTab('tables')} className="px-4 py-2.5 bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100 rounded-xl text-xs font-bold transition cursor-pointer">🛎️ Masaları Yönet</button>
                <button onClick={() => setIsQrModalOpen(true)} className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer">📱 QR Kod Oluştur & İndir</button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div onClick={() => setActiveTab('tables')} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2 cursor-pointer hover:border-orange-500 transition">
                <span className="text-xs text-slate-500 font-medium">Aktif Dolu Masalar</span>
                <h3 className="text-2xl font-black text-orange-600">{tables.filter(t => t.status === 'Dolu').length} Masa Dolu</h3>
                <span className="text-[11px] text-orange-600 font-bold block">Adisyonları incele →</span>
              </div>
              <div onClick={() => setActiveTab('menu')} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2 cursor-pointer hover:border-orange-500 transition">
                <span className="text-xs text-slate-500 font-medium">Aktif Menü Ürünleri</span>
                <h3 className="text-2xl font-black text-slate-900">{menuItems.length} Ürün</h3>
                <span className="text-[11px] text-orange-600 font-bold block">Menüyü düzenle →</span>
              </div>
              <div onClick={() => setIsQrModalOpen(true)} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2 cursor-pointer hover:border-orange-500 transition">
                <span className="text-xs text-slate-500 font-medium">Masa QR Kodları</span>
                <h3 className="text-2xl font-black text-orange-600">QR Oluştur 📱</h3>
                <span className="text-[11px] text-orange-600 font-bold block">Masalara koy →</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tables' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Garson & Masa Yönetimi</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Masalar & Anlık Adisyonlar 🛎️</h1>
              </div>
              <button onClick={() => setIsAddTableModalOpen(true)} className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer">+ Yeni Masa Ekle</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tables.map((table) => {
                const tableTotal = table.items.reduce((sum, item) => sum + (item.price * item.count), 0);
                return (
                  <div key={table.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between hover:border-orange-400 transition relative group">
                    <button onClick={() => handleDeleteTable(table.id)} className="absolute top-4 right-4 w-7 h-7 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition cursor-pointer" title="Masayı Sil">✕</button>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between pr-8">
                        <h3 className="text-lg font-black text-slate-900">{table.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${table.status === 'Dolu' ? 'bg-orange-100 text-orange-700 border border-orange-200' : 'bg-emerald-50 text-emerald-600 border border-emerald-200'}`}>{table.status}</span>
                      </div>
                      {table.items.length > 0 ? (
                        <div className="space-y-2 pt-2 border-t border-slate-100 max-h-40 overflow-y-auto">
                          {table.items.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs text-slate-700">
                              <span>{item.count}x {item.name}</span>
                              <span className="font-bold text-slate-900">{item.price * item.count} TL</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic pt-2 border-t border-slate-100">Henüz sipariş girilmedi.</p>
                      )}
                    </div>
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-semibold">Masa Toplamı:</span>
                        <span className="text-base font-black text-orange-600">{tableTotal} TL</span>
                      </div>
                      <button onClick={() => { setSelectedTableForOrder(table); setIsOrderModalOpen(true); }} className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-500/25 cursor-pointer">+ Ürün Ekle / Adisyonu Yönet</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Ürün ve Görsel Kontrolü</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Menü Yönetimi & Fiyatlar ▣</h1>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setIsQrModalOpen(true)} className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition shadow-sm cursor-pointer">📱 QR Kod Oluştur</button>
                <button onClick={() => setIsAddModalOpen(true)} className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl text-xs font-bold transition shadow-md shadow-orange-500/25 cursor-pointer">+ AI Detaylı Görselli Ürün Ekle</button>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Menü Öğeleri ve En Çok Tercih Edilenler</h3>
                  <p className="text-[11px] text-orange-600 font-semibold mt-0.5">Yıldız butonuna basarak ürünü QR asistanın öncelikli önerilenleri arasına alabilirsin ⭐</p>
                </div>
                <span className="text-xs text-slate-400">Toplam {menuItems.length} ürün</span>
              </div>

              <div className="divide-y divide-slate-100">
                {menuItems.map((item) => (
                  <div key={item.id} className="p-4 sm:px-6 flex items-center justify-between text-xs hover:bg-slate-50 transition">
                    <div className="flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-xl shadow-sm border border-slate-200" />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                          {item.isPopular && <span className="bg-amber-100 text-amber-700 font-bold text-[9px] px-2 py-0.5 rounded-full">⭐ Popüler</span>}
                        </div>
                        <span className="text-orange-600 font-semibold">{item.category}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => handleTogglePopular(item.id)} className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer border ${item.isPopular ? 'bg-amber-500 text-white border-amber-600 shadow-sm' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}>
                        {item.isPopular ? '⭐ Popüler Kaldır' : '☆ Popüler Yap'}
                      </button>
                      <span className="font-black text-slate-900 w-20 text-right">{item.price} TL</span>
                      <button onClick={() => handleDeleteItem(item.id)} className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg font-semibold transition cursor-pointer">Sil</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Yapay Zeka Stüdyosu</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">AI İçerik & Görsel Üretici ✦</h1>
              </div>
              <div className="flex items-center bg-slate-200/60 p-1 rounded-xl">
                <button onClick={() => setAiMode('text')} className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${aiMode === 'text' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>📝 Metin Üret</button>
                <button onClick={() => setAiMode('image')} className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${aiMode === 'image' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'}`}>🖼️ Görsel Üret</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <h3 className="font-bold text-slate-900 text-sm">{aiMode === 'text' ? 'Metin Kriterleri' : 'Görsel Konsepti'}</h3>
                <form onSubmit={handleGenerateAi} className="space-y-4">
                  {aiMode === 'text' && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700">Üretim Türü</label>
                      <select value={aiType} onChange={(e) => setAiType(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800">
                        <option value="Ürün Açıklaması">Ürün Açıklaması (Menü İçin)</option>
                        <option value="Instagram Postu">Instagram Postu & Hashtag</option>
                        <option value="Kampanya Duyurusu">Kampanya Duyurusu</option>
                      </select>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">{aiMode === 'text' ? 'Ürün veya Konu Adı' : 'Nasıl bir görsel olsun?'}</label>
                    <input type="text" required placeholder={aiMode === 'text' ? 'Örn: Karamel Macchiato' : 'Örn: Türk kahvesi, pizza'} value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900" />
                  </div>
                  <button type="submit" disabled={isGenerating} className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-500/25 cursor-pointer disabled:opacity-50">
                    {isGenerating ? 'Yapay Zeka Çalışıyor... ⏳' : (aiMode === 'text' ? '✦ Metin Oluştur' : '🎨 Görsel Oluştur')}
                  </button>
                </form>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-2">{aiMode === 'text' ? 'Üretilen Metin' : 'Üretilen Görsel'}</h3>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 min-h-[240px] flex items-center justify-center text-center overflow-hidden">
                    {isGenerating ? (
                      <div className="space-y-2">
                        <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="text-xs font-bold text-slate-500">Yapay zeka detaylı görseli hazırlıyor...</p>
                      </div>
                    ) : aiMode === 'text' ? (
                      aiOutput ? <p className="text-xs font-medium text-slate-800 whitespace-pre-line text-left leading-relaxed">{aiOutput}</p> : <p className="text-xs font-medium text-slate-400">Soldaki formu doldurup butona basın.</p>
                    ) : (
                      imageUrl ? <img src={imageUrl} alt="AI Generated" className="w-full h-52 object-cover rounded-xl shadow-md" /> : <div className="space-y-2"><div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mx-auto text-xl shadow-sm border border-orange-100">✨</div><p className="text-xs font-bold text-slate-700">Görselin burada görünecek</p></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Performans ve Analiz</span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Canlı İstatistikler & Raporlar ↗</h1>
              </div>
              <button onClick={refreshStats} className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition cursor-pointer shadow-sm">🔄 Verileri Yenile</button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Toplam Menü Görüntülenme</span>
                <h3 className="text-2xl font-black text-slate-900">{totalViews}</h3>
                <span className="text-[11px] text-emerald-600 font-bold block">✓ Canlı QR Ziyaretçi Sayacı</span>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Aktif Menü Ürünü</span>
                <h3 className="text-2xl font-black text-slate-900">{menuItems.length} Ürün</h3>
                <span className="text-[11px] text-orange-600 font-bold block">Menüden çekildi</span>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Aktif Dolu Masa</span>
                <h3 className="text-2xl font-black text-orange-600">{tables.filter(t => t.status === 'Dolu').length} Masa</h3>
                <span className="text-[11px] text-orange-600 font-bold block">Anlık adisyonlar</span>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs text-slate-500 font-medium">Müşteri Memnuniyeti</span>
                <h3 className="text-2xl font-black text-amber-500">{satisfactionScore} / 5.0 ⭐</h3>
                <span className="text-[11px] text-emerald-600 font-bold block">✓ {totalRatingCount} müşteri oyu ile canlı</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'subscription' && (
          <div className="space-y-8 max-w-5xl">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Üyelik ve Faturalandırma</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Paketim & Abonelik Özellikleri 💳</h1>
            </div>
            
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div className="space-y-1">
                  <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-[10px] font-bold uppercase border border-orange-200">Aktif Plan</span>
                  <h2 className="text-2xl font-black text-slate-900">{currentPlan.name}</h2>
                  <p className="text-xs text-slate-500">Durum: <span className="text-emerald-600 font-bold">{currentPlan.status}</span></p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-3xl font-black text-orange-600">{currentPlan.price}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">✓ Maksimum Ürün Limiti: <span className="font-bold text-slate-900">{currentPlan.maxProducts} Ürün</span></div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">✓ Aylık AI Üretim Hakkı: <span className="font-bold text-slate-900">{currentPlan.maxAiMonthly} Adet</span></div>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="font-bold text-slate-900 text-sm">İşletmen İçin En Uygun Paketi Seç 🚀</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {menuPlans.map((plan, idx) => (
                  <div key={idx} className={`bg-white p-6 rounded-3xl border shadow-sm space-y-4 flex flex-col justify-between transition ${plan.name.includes('Premium') ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-md' : 'border-slate-200 hover:border-orange-300'}`}>
                    <div className="space-y-2">
                      {plan.name.includes('Premium') && <span className="bg-amber-500 text-white font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">En Popüler 👑</span>}
                      <h4 className="font-black text-slate-900 text-lg">{plan.name}</h4>
                      <p className="text-xs text-slate-500">{plan.desc}</p>
                      <div className="pt-2"><span className="text-xl font-black text-orange-600">{plan.price}</span></div>
                    </div>
                    <div className="space-y-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
                      <div>✓ Ürün Sınırı: <span className="font-bold text-slate-900">{plan.maxProducts}</span></div>
                      <div>✓ AI Asistan Hakkı: <span className="font-bold text-slate-900">{plan.maxAiMonthly}</span></div>
                      <button 
                        onClick={() => handleStartCheckout(plan)} 
                        className={`w-full py-3 font-bold rounded-xl text-xs transition cursor-pointer shadow-sm ${
                          plan.price === 'Ücretsiz' 
                            ? 'bg-slate-100 text-slate-500 cursor-default' 
                            : plan.name.includes('Premium') 
                            ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/25' 
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {plan.price === 'Ücretsiz' ? 'Mevcut Ücretsiz Paketiniz ✓' : 'Hemen Yükselt ⚡'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'domain' && (
          <div className="space-y-8 max-w-3xl">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">Markalama ve White-Label</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Özel Domain Yönetimi & Listesi 🌐</h1>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 text-sm">İşletmen İçin Yeni Domain Ekle</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Eklediğiniz tüm domainler sadece sizin hesabınıza özel olarak saklanır ve listelenir.
                </p>
              </div>

              <form onSubmit={handleSaveDomain} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Domain Adresi</label>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      required 
                      placeholder="siparis.isletmeadi.com" 
                      value={customDomainInput} 
                      onChange={(e) => setCustomDomainInput(e.target.value)} 
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500" 
                    />
                    <button type="submit" disabled={isSavingDomain} className="px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md disabled:opacity-50">
                      {isSavingDomain ? 'Kaydediliyor... ⏳' : 'Domain Ekle'}
                    </button>
                  </div>
                </div>
              </form>

              <div className="space-y-4 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm">Size Ait Kayıtlı Domainler ({domainList.length})</h3>
                </div>

                <div className="space-y-3">
                  {domainList.length === 0 ? (
                    <p className="text-xs text-slate-400 italic py-4 text-center">Hesabınıza ait özel domain bulunmuyor.</p>
                  ) : (
                    domainList.map((item) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-bold text-orange-600 text-sm">{item.custom_domain}</span>
                          <p className="text-[11px] text-slate-500 mt-0.5">{item.cafe_name} • {item.owner_name}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full text-xs font-bold">
                            {item.domain_status || 'Aktif'}
                          </span>
                          <button 
                            onClick={() => handleDeleteDomain(item.id)}
                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-bold transition cursor-pointer"
                          >
                            Sil
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8 max-w-2xl">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">İşletme Tercihleri</span>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Ayarlar & İşletme Bilgileri ⚙️</h1>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">İşletme Bilgileri</h3>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Kafe / İşletme Adı</label>
                  <div className="flex gap-3">
                    <input type="text" value={cafeName} onChange={(e) => setCafeName(e.target.value)} className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                    <button onClick={() => { localStorage.setItem('cp_cafeName', cafeName); sendLogToServer('AYAR_GÜNCELLEME', `İşletme adı değiştirildi: ${cafeName}`); alert('Kafe adı güncellendi kanka!'); }} className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs cursor-pointer">Güncelle</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">İşletme Yetkilisi</label>
                  <input type="text" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700">Giriş Yapılan E-posta</label>
                  <input type="text" disabled value={businessEmail} className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-xs text-slate-500 font-medium cursor-not-allowed" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">Şifre Değiştir</h3>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Mevcut Şifre</label>
                    <input type="password" placeholder="••••••••" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Yeni Şifre</label>
                    <input type="password" placeholder="••••••••" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900" />
                  </div>
                  <button onClick={() => { if (!newPassword) { alert('Lütfen yeni şifre gir kanka!'); return; } sendLogToServer('ŞİFRE_DEĞİŞTİRME', `${ownerName} şifresini güncelledi.`); alert('Şifren başarıyla güncellendi kanka! 🔒'); setCurrentPassword(''); setNewPassword(''); }} className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs cursor-pointer transition shadow-sm">Şifreyi Güncelle</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 3D SECURE ÖDEME MODALI */}
      {isCheckoutOpen && selectedPlanToBuy && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6 text-slate-900">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-orange-600 uppercase bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">3D Secure Güvenli Ödeme</span>
                <h3 className="text-lg font-black text-slate-900 mt-1">{selectedPlanToBuy.name} Satın Al</h3>
              </div>
              <button onClick={() => setIsCheckoutOpen(false)} className="text-slate-400 font-bold text-sm cursor-pointer">✕</button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-600 font-medium">Ödenecek Tutar:</span>
              <span className="text-base font-black text-orange-600">{selectedPlanToBuy.price}</span>
            </div>

            <form onSubmit={handleProcessPayment} className="space-y-4">
              {checkoutStep === 'card' ? (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Kart Üzerindeki İsim</label>
                    <input type="text" required placeholder="Mert Saraçoğlu" value={cardHolder} onChange={(e) => setCardHolder(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700">Kart Numarası</label>
                    <input type="text" required placeholder="4532 •••• •••• 8890" maxLength={19} value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Son Kullanma</label>
                      <input type="text" required placeholder="AA/YY" maxLength={5} value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">CVC / CWD</label>
                      <input type="password" required placeholder="•••" maxLength={4} value={cardCvc} onChange={(e) => setCardCvc(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium" />
                    </div>
                  </div>
                  <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-500/25 cursor-pointer">3D Secure ile Devam Et 🔒</button>
                </>
              ) : (
                <div className="space-y-4 text-center">
                  <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto text-xl shadow-sm border border-orange-100">📱</div>
                  <div className="space-y-1">
                    <h4 className="font-black text-sm text-slate-900">SMS Doğrulama Kodu</h4>
                    <p className="text-xs text-slate-500">Bankada kayıtlı telefon numaranıza gönderilen 6 haneli kodu giriniz (Örn: 123456)</p>
                  </div>
                  <input type="text" required maxLength={6} placeholder="1 2 3 4 5 6" value={smsCode} onChange={(e) => setSmsCode(e.target.value)} className="w-full text-center tracking-widest text-lg px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900" />
                  <button type="submit" disabled={isProcessingPayment} className="w-full py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl text-xs transition shadow-md shadow-orange-500/25 cursor-pointer disabled:opacity-50">
                    {isProcessingPayment ? 'Ödeme Onaylanıyor... ⏳' : 'Ödemeyi Tamamla ve Paketi Aktifleştir ✓'}
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* DİĞER MODALLAR */}
      {isAddTableModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-sm w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6 text-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-slate-900 text-base">Yeni Masa Ekle 🛎️</h3>
              <button onClick={() => setIsAddTableModalOpen(false)} className="text-slate-400 font-bold text-sm cursor-pointer">✕</button>
            </div>
            <form onSubmit={handleAddNewTable} className="space-y-4">
              <input type="text" required placeholder="Örn: Masa 10" value={newTableName} onChange={(e) => setNewTableName(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900" />
              <button type="submit" className="w-full py-3 bg-orange-500 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md">Masayı Ekle</button>
            </form>
          </div>
        </div>
      )}

      {isOrderModalOpen && selectedTableForOrder && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-lg w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6 text-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-900">{selectedTableForOrder.name} - Adisyon</h2>
              <button onClick={() => setIsOrderModalOpen(false)} className="text-slate-400 font-bold text-sm cursor-pointer">✕</button>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-h-44 overflow-y-auto space-y-2">
              {selectedTableForOrder.items.length > 0 ? (
                selectedTableForOrder.items.map((item: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between text-xs bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <span className="font-bold text-slate-900">{item.count}x {item.name}</span>
                    <span className="font-black text-orange-600">{item.price * item.count} TL</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 text-center py-4 italic">Bu masada henüz ekli ürün yok.</p>
              )}
            </div>
            <button onClick={() => handleCloseTableAccount(selectedTableForOrder.id)} className="w-full py-3 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl text-xs transition cursor-pointer">💰 Hesabı Al & Masayı Kapat</button>
          </div>
        </div>
      )}

      {/* QR KOD MODALI */}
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
                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${domainList.length > 0 ? `https://${domainList[domainList.length - 1].custom_domain}` : 'https://kafepilot.com'}/menu?table=${encodeURIComponent(selectedTable)}`} alt="QR" className="w-full h-full object-contain rounded-lg" />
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

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-md w-full p-8 rounded-3xl shadow-2xl border border-slate-200 space-y-6 text-slate-900">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-900">AI Görselli Ürün Ekle</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 font-bold text-sm cursor-pointer">✕</button>
            </div>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <input type="text" required placeholder="Ürün Adı (Örn: Mantı)" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
              <input type="text" required placeholder="Kategori (Örn: Makarnalar)" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
              <input type="number" required placeholder="Fiyat (TL)" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs" />
              
              <div className="flex items-center gap-3 pt-2">
                <input type="checkbox" id="popularCheck" checked={isNewItemPopular} onChange={(e) => setIsNewItemPopular(e.target.checked)} className="w-4 h-4 accent-orange-500 rounded cursor-pointer" />
                <label htmlFor="popularCheck" className="text-xs font-bold text-slate-700 cursor-pointer">⭐ Popüler Yap (AI Asistan Önerilerine Ekle)</label>
              </div>

              <div className="flex items-center gap-3 pt-4">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 bg-slate-100 font-bold rounded-xl text-xs cursor-pointer text-slate-700">İptal</button>
                <button type="submit" disabled={isGeneratingItemImage} className="flex-1 py-3 bg-orange-500 text-white font-bold rounded-xl text-xs cursor-pointer disabled:opacity-50 shadow-md">
                  {isGeneratingItemImage ? 'AI Görsel Üretiyor... ⏳' : 'Ürünü Ekle'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}