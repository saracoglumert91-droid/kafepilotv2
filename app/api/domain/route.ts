import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'cafe.json');
const logFilePath = path.join(process.cwd(), 'data', 'activity_logs.json');

// 🔴 DİSCORD WEBHOOK URL'Nİ BURAYA YAPIŞTIR KANKA 👇
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1542948533634859149/vBA46Fo9a6VFFVc-Ck1W4Mq9RI9gSeT4_UzvKsZBe529cmRjcVrJs-BEb3A1lT8te29e';

const ensureFilesExist = () => {
  const dir = path.dirname(dataFilePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(dataFilePath)) {
    fs.writeFileSync(dataFilePath, JSON.stringify([], null, 2), 'utf-8');
  }
  if (!fs.existsSync(logFilePath)) {
    fs.writeFileSync(logFilePath, JSON.stringify([], null, 2), 'utf-8');
  }
};

// Her detayı Discord'a fırlatan fonksiyon
const sendDiscordNotification = async (action: string, details: string, user: string, email?: string, extraInfo?: string) => {
  if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes('BURAYA')) return;
  
  try {
    let color = 16744272; // Turuncu
    if (action.includes('GİRİŞ') || action.includes('HESAP')) color = 5763719; // Yeşil
    if (action.includes('ŞİFRE')) color = 15548997; // Kırmızı (Güvenlik)
    if (action.includes('MENÜ') || action.includes('ÜRÜN')) color = 3447003; // Mavi

    const fields = [
      { name: '👤 İşlem Yapan', value: user || 'Bilinmeyen', inline: true },
      { name: '🕒 Tarih / Saat', value: new Date().toLocaleString('tr-TR'), inline: true },
    ];

    if (email) {
      fields.push({ name: '📧 Kullanıcı E-Postası', value: email, inline: false });
    }

    fields.push({ name: '📋 İşlem Detayı', value: details, inline: false });

    if (extraInfo) {
      fields.push({ name: '🔍 Ekstra Veri / Güvenlik', value: extraInfo, inline: false });
    }

    const payload = {
      embeds: [
        {
          title: `🔍 KafePilot Detaylı Log: ${action}`,
          color: color,
          fields: fields,
          footer: { text: 'KafePilot Tam Kapsamlı Casus & Aktivite Takipçisi' }
        }
      ]
    };

    await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.error('Discord bildirimi gönderilemedi:', err);
  }
};

const addLog = (action: string, details: string, user: string, email?: string, extraInfo?: string) => {
  try {
    ensureFilesExist();
    const logs = JSON.parse(fs.readFileSync(logFilePath, 'utf-8'));
    logs.unshift({
      id: Date.now(),
      user: user || 'Bilinmeyen',
      email: email || 'Belirtilmemiş',
      action,
      details,
      extraInfo: extraInfo || '-',
      timestamp: new Date().toLocaleString('tr-TR')
    });
    fs.writeFileSync(logFilePath, JSON.stringify(logs.slice(0, 150), null, 2), 'utf-8');
    sendDiscordNotification(action, details, user, email, extraInfo);
  } catch (err) {
    console.error('Log yazılamadı:', err);
  }
};

export async function GET(request: Request) {
  try {
    ensureFilesExist();
    const { searchParams } = new URL(request.url);
    const owner = searchParams.get('owner');

    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const cafes = JSON.parse(fileContent);

    if (!Array.isArray(cafes)) return NextResponse.json({ success: true, data: [] });

    const filtered = owner 
      ? cafes.filter((item: any) => item.owner_name?.toLowerCase() === owner.toLowerCase())
      : [];

    return NextResponse.json({ success: true, data: filtered });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    ensureFilesExist();
    const body = await request.json();

    // Giriş, Şifre Değişimi, Menü Güncelleme vb. tüm detaylı loglar buraya düşer
    if (body.action && body.details) {
      addLog(body.action, body.details, body.ownerName, body.email, body.extraInfo);
      return NextResponse.json({ success: true });
    }

    // Domain Ekleme İşlemi
    const { domain, cafeName, ownerName, email } = body;
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    let cafes = JSON.parse(fileContent);
    if (!Array.isArray(cafes)) cafes = [];

    const newEntry = {
      id: Date.now(),
      cafe_name: cafeName || 'İşletme',
      owner_name: ownerName || 'Kullanıcı',
      custom_domain: domain,
      domain_status: 'Aktif',
      updated_at: new Date().toISOString()
    };

    cafes.push(newEntry);
    fs.writeFileSync(dataFilePath, JSON.stringify(cafes, null, 2), 'utf-8');

    addLog('DOMAIN_EKLEME', `Özel domain eklendi: ${domain}`, ownerName, email, `İşletme: ${cafeName}`);

    const userCafes = cafes.filter((item: any) => item.owner_name?.toLowerCase() === ownerName.toLowerCase());
    return NextResponse.json({ success: true, data: userCafes });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    ensureFilesExist();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const owner = searchParams.get('owner');

    if (!id) return NextResponse.json({ success: false, error: 'ID belirtilmedi.' }, { status: 400 });

    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    let cafes = JSON.parse(fileContent);
    if (!Array.isArray(cafes)) cafes = [];

    const targetItem = cafes.find((item: any) => item.id === Number(id));
    const filteredCafes = cafes.filter((item: any) => item.id !== Number(id));
    
    fs.writeFileSync(dataFilePath, JSON.stringify(filteredCafes, null, 2), 'utf-8');

    if (targetItem) {
      addLog('DOMAIN_SILME', `Domain silindi: ${targetItem.custom_domain}`, owner || targetItem.owner_name, '-', `Silinen ID: ${id}`);
    }

    const userCafes = owner 
      ? filteredCafes.filter((item: any) => item.owner_name?.toLowerCase() === owner.toLowerCase())
      : filteredCafes;

    return NextResponse.json({ success: true, data: userCafes });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}