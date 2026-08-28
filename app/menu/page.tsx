'use client';
export const dynamic = 'force-dynamic';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function QrMenuPage() {
  const searchParams = useSearchParams();
  const tableName = searchParams.get('table') || 'Masa 1';

  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Americano', category: 'Kahveler', price: 95, status: 'Satışta', isPopular: true, image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Latte', category: 'Kahveler', price: 110, status: 'Satışta', isPopular: false, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Cheesecake', category: 'Tatlılar', price: 140, status: 'Satışta', isPopular: true, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop' },
  ]);

  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  const [userQuery, setUserQuery] = useState('');
  const [aiChatHistory, setAiChatHistory] = useState([
    { role: 'assistant', text: `Merhaba! Ben ${tableName} için dijital AI garsonunuzum. Fiyatlar, ürünler veya öneriler hakkında bana her şeyi sorabilirsiniz! ☕✨` }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  useEffect(() => {
    const savedMenu = localStorage.getItem('cp_global_menu');
    if (savedMenu) {
      try {
        setMenuItems(JSON.parse(savedMenu));
      } catch (e) {
        console.error(e);
      }
    }
    
    const currentViews = parseInt(localStorage.getItem('cp_totalViews') || '420', 10);
    localStorage.setItem('cp_totalViews', (currentViews + 1).toString());
  }, []);

  const categories = ['Tümü', ...Array.from(new Set(menuItems.map(item => item.category)))];
  
  const categoriesToDisplay = activeCategory === 'Tümü' 
    ? Array.from(new Set(menuItems.map(item => item.category)))
    : [activeCategory];

  const handleSendAiMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuery.trim()) return;

    const question = userQuery.trim();
    setUserQuery('');
    setAiChatHistory(prev => [...prev, { role: 'user', text: question }]);
    setIsAiThinking(true);

    try {
      // Tüm menüyü, kategorileri ve fiyatları detaylıca prompt içine gömüyoruz
      const fullMenuDetails = menuItems.map(i => `- ${i.name} (${i.category}): ${i.price} TL`).join('\n');

      const promptText = `
      Müşteri ${tableName} masasında ve sana bir soru sordu.
      İşte işletmenin anlık güncel menüsü ve fiyatları:
      ${fullMenuDetails}

      Müşterinin Sorusu/İsteği: "${question}"

      Kurallar:
      1. Eğer müşteri belirli bir ürünün fiyatını soruyorsa, yukarıdaki listeden ürünün fiyatını bul ve net bir şekilde söyle.
      2. Genel bir fiyat veya tavsiye soruyorsa uygun ürünleri fiyatlarıyla birlikte öner.
      3. Samimi, iştah açıcı ve kibar bir garson gibi Türkçe yanıt ver.
      `;

      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'text', prompt: promptText, type: 'AI Garson Fiyat ve Menü Asistanı' }),
      });
      const data = await res.json();
      
      const botReply = data.result || 'Bu ürünümüzün fiyatı menümüzde yer almaktadır. Size hemen masanıza getirebilirim! ☕';
      setAiChatHistory(prev => [...prev, { role: 'assistant', text: botReply }]);
    } catch (err) {
      setAiChatHistory(prev => [...prev, { role: 'assistant', text: 'Üzgünüm şu an fiyatları kontrol ederken bir hata oluştu ama dilediğiniz lezzeti hemen masanıza getirebilirim! 🍰' }]);
    } finally {
      setIsAiThinking(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 relative">
      <div className="bg-slate-900 text-white py-8 px-6 text-center space-y-3 shadow-md relative">
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">KafePilot QR Menü</h1>
        <p className="text-xs text-orange-400 font-bold">{tableName} • Ürünler ve fiyatlar anlık olarak günceldir.</p>
        
        <div className="absolute top-6 right-6">
          <button 
            onClick={() => setIsAiChatOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 text-white px-4 py-2.5 rounded-2xl text-xs font-bold shadow-lg transition transform hover:scale-105 cursor-pointer"
          >
            <span>🤖 AI Garsona Sor</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-10">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
                activeCategory === cat 
                  ? 'bg-orange-500 text-white shadow-orange-500/25' 
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {categoriesToDisplay.map((cat, catIdx) => {
          const itemsInCategory = menuItems.filter(item => item.category === cat);
          if (itemsInCategory.length === 0) return null;

          return (
            <div key={catIdx} className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-2">
                <span className="w-2.5 h-2.5 bg-orange-500 rounded-full"></span>
                <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide">{cat}</h2>
                <span className="text-xs font-bold text-slate-400 ml-auto">{itemsInCategory.length} Ürün</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {itemsInCategory.map((item) => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 hover:border-orange-400 transition">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-slate-100 shadow-inner shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-sm truncate">{item.name}</h3>
                        {item.isPopular && <span className="bg-amber-100 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">⭐ Popüler</span>}
                      </div>
                      <span className="text-xs text-orange-600 font-semibold block">{item.category}</span>
                      <span className="text-base font-black text-slate-900 block">{item.price} TL</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {isAiChatOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center z-50 p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg h-[80vh] sm:h-[600px] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden text-slate-900 animate-in fade-in slide-in-from-bottom duration-200">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center font-bold text-base shadow-md">🤖</div>
                <div>
                  <h3 className="font-black text-sm">KafePilot AI Garson</h3>
                  <p className="text-[10px] text-slate-400">{tableName} için fiyat ve ürün asistanı</p>
                </div>
              </div>
              <button onClick={() => setIsAiChatOpen(false)} className="text-slate-400 hover:text-white font-bold text-base cursor-pointer">✕</button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50">
              {aiChatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed font-medium ${
                    msg.role === 'user' 
                      ? 'bg-orange-500 text-white rounded-br-none shadow-sm' 
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiThinking && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-500 border border-slate-200 p-3 rounded-2xl text-xs italic flex items-center gap-2 shadow-sm">
                    <div className="w-3 h-3 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    Garsonunuz fiyatları inceliyor...
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendAiMessage} className="p-4 bg-white border-t border-slate-200 flex gap-2">
              <input 
                type="text" 
                placeholder="Örn: Americano kaç TL?" 
                value={userQuery} 
                onChange={(e) => setUserQuery(e.target.value)} 
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-orange-500" 
              />
              <button type="submit" className="px-5 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow-md">
                Gönder ➔
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}