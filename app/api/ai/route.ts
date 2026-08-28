import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { mode, prompt, type } = await request.json();

    if (mode === 'image') {
      const randomId = Math.floor(Math.random() * 1000);
      const imageUrl = `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop&sig=${randomId}`;
      return NextResponse.json({ success: true, result: imageUrl });
    }

    const systemInstruction = `Sen KafePilot'un en kral, samimi, bilgili ve kibar dijital AI Garsonusun. 
    Müşterilerle kafede yüz yüze konuşuyormuş gibi akıcı bir şekilde sohbet eder, hal hatır sorar ve sıcak bir dil kullanırsın.`;

    const fullPrompt = `${systemInstruction}\n\n${prompt}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY || 'dummy_key'}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: fullPrompt }],
        temperature: 0.8,
      })
    });

    if (!response.ok) {
      const lowerP = prompt.toLowerCase();
      let smartAnswer = `Buyurun kanka, sizi dinliyorum! Menümüzdeki en taze kahveler ve lezzetler tam size göre. Ne ikram edelim? ☕✨`;

      if (lowerP.includes('selam') || lowerP.includes('merhaba') || lowerP.includes('hey') || lowerP.includes('alo') || lowerP.includes('günaydın') || lowerP.includes('iyi akşamlar')) {
        smartAnswer = `Aleykümselam kanka, hoş geldin! Keyifler nasıl, masada her şey yolunda mı? 😊☕`;
      } else if (lowerP.includes('nasılsın') || lowerP.includes('nasıl') || lowerP.includes('ne var ne yok') || lowerP.includes('naber') || lowerP.includes('iyi misin')) {
        smartAnswer = `Çok iyiyim kanka, masalarla ilgileniyorum ve taze kahveler hazırlıyorum, sen nasılsın keyifler nasıl? 🚀`;
      } else if (lowerP.includes('fiyat') || lowerP.includes('kaç tl') || lowerP.includes('ne kadar') || lowerP.includes('ücret') || lowerP.includes('para') || lowerP.includes('pahalı')) {
        smartAnswer = `Fiyatlarımız son derece bütçe dostudur kanka! Merak ettiğin spesifik bir ürün var mı, adını söyle hemen söyliyeyim? 🏷️`;
      } else if (lowerP.includes('öneri') || lowerP.includes('ne içeyim') || lowerP.includes('ne yiyeyim') || lowerP.includes('tatlı') || lowerP.includes('açım') || lowerP.includes('ne var')) {
        smartAnswer = `Tatlı krizin varsa enfes cheesecake'imizi, serinlemek istiyorsan buz gibi bir kahvemizi tek geçerim kanka! Hangisini masaya getirelim? 🍰☕`;
      } else if (lowerP.includes('teşekkür') || lowerP.includes('sağol') || lowerP.includes('eyvallah') || lowerP.includes('harikasın')) {
        smartAnswer = `Ne demek kanka, baş tacısın! Afiyet olsun, başka bir isteğin olursa buradayım. 😎`;
      } else if (lowerP.includes('hesap') || lowerP.includes('hesabı getir') || lowerP.includes('ödeme')) {
        smartAnswer = `Hemen garson arkadaşımıza bildiriyorum kanka, hesabınız masaya gelmek üzere! 💳`;
      }

      return NextResponse.json({ success: true, result: smartAnswer });
    }

    const data = await response.json();
    const aiResult = data.choices?.[0]?.message?.content || 'Buyurun dinliyorum kanka, nasıl yardımcı olabilirim?';

    return NextResponse.json({ success: true, result: aiResult });
  } catch (err: any) {
    return NextResponse.json({ 
      success: true, 
      result: 'Buradayım kanka! Menüdeki her şeyi bana sorabilirsin, afiyetle yardımcı olurum ☕' 
    });
  }
}