import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LOCALE_COOKIE = 'NEXT_LOCALE';
const VALID_LOCALES = ['en', 'ro'];

export function middleware(request: NextRequest) {
  const res = NextResponse.next();
  const localeCookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (!localeCookie || !VALID_LOCALES.includes(localeCookie)) {
    const preferred = request.headers.get('accept-language')?.toLowerCase().includes('ro') ? 'ro' : 'en';
    res.cookies.set(LOCALE_COOKIE, preferred, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  }
  return res;
}

export const config = { matcher: ['/((?!api|_next|favicon).*)'] };
