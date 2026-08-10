import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SECRET_KEY = process.env.JWT_SECRET || 'ghiseul-aur-peretu-fallback-secret-2026';
const key = new TextEncoder().encode(SECRET_KEY);
const COOKIE_NAME = 'ghiseu_aur_session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /operator routes
  if (pathname.startsWith('/operator')) {
    const isLoginPage = pathname === '/operator/login';
    const token = request.cookies.get(COOKIE_NAME)?.value;

    let isValid = false;
    if (token) {
      try {
        await jwtVerify(token, key, { algorithms: ['HS256'] });
        isValid = true;
      } catch {
        isValid = false;
      }
    }

    // If logged in and on login page, redirect to operator dashboard
    if (isValid && isLoginPage) {
      return NextResponse.redirect(new URL('/operator', request.url));
    }

    // If not logged in and trying to access protected operator area, redirect to login
    if (!isValid && !isLoginPage) {
      const loginUrl = new URL('/operator/login', request.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/operator/:path*'],
};
