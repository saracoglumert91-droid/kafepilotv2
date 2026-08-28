import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const hostname = request.headers.get('host') || '';
  const searchParams = url.searchParams.toString();
  const path = `${url.pathname}${searchParams ? `?${searchParams}` : ''}`;

  // Kendi ana domainimiz veya localhost testleri
  const currentHost = hostname
    .replace('http://', '')
    .replace('https://', '')
    .split(':')[0];

  // Örn: localhost veya kafepilot.com ise ana site
  if (currentHost === 'localhost' || currentHost === 'kafepilot.com' || currentHost === 'www.kafepilot.com') {
    return NextResponse.next();
  }

  // Özel domain veya subdomain gelmişse (Örn: lumierecafe.com veya lumiere.kafepilot.com)
  // İstekte /menu veya /api gibi özel bir rota yoksa direkt işletmenin özel giriş/dashboard sayfasına yönlendir
  if (path.startsWith('/menu') || path.startsWith('/api') || path.startsWith('/_next')) {
    return NextResponse.next();
  }

  // İşletme domainine özel sayfayı sunmak için rewrite işlemi
  return NextResponse.rewrite(new URL(`/tenant${path}`, request.url));
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};