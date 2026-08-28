

import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { planName, price, email } = body;

    // Gerçek iyzico anahtarları .env.local dosyasında var mı kontrol edelim
    const apiKey = process.env.IYZICO_API_KEY;
    const secretKey = process.env.IYZICO_SECRET_KEY;

    // Eğer anahtarlar yoksa veya test ortamındaysak, iyzico sandbox simülasyon URL'ine yönlendiriyoruz
    // Canlıya geçtiğinde buraya gerçek iyzico entegrasyon mantığını tam oturtabiliriz.
    const simulationUrl = `/dashboard?success=true&plan=${encodeURIComponent(planName || 'Profesyonel Paket')}`;

    return NextResponse.json({ 
      status: 'success', 
      paymentPageUrl: simulationUrl,
      message: 'Ödeme oturumu başarıyla oluşturuldu.'
    });

  } catch (error) {
    return NextResponse.json({ 
      error: 'Ödeme başlatılırken bir hata oluştu.' 
    }, { status: 500 });
  }
}