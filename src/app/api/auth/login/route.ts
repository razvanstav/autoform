import { NextRequest, NextResponse } from 'next/server';
import { createSessionToken, validateOperatorCredentials, COOKIE_NAME } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: 'Numele de utilizator și parola sunt obligatorii.' },
        { status: 400 }
      );
    }

    const isValid = validateOperatorCredentials(username, password);
    if (!isValid) {
      return NextResponse.json(
        { success: false, message: 'Date de autentificare incorecte.' },
        { status: 401 }
      );
    }

    const sessionPayload = {
      username: username.trim(),
      role: 'operator' as const,
      name: 'Operator Ghișeu Peretu',
      location: process.env.NEXT_PUBLIC_LOCATION_NAME || 'Ghișeul AUR Peretu',
      loginTime: Date.now(),
    };

    const token = await createSessionToken(sessionPayload);

    const response = NextResponse.json({
      success: true,
      message: 'Autentificare reușită.',
      user: sessionPayload,
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12, // 12 hours
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'A apărut o eroare la autentificare.' },
      { status: 500 }
    );
  }
}
