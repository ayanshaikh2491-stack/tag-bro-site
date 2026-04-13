import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const db = await getDb();
    const body = await request.json();

    if (request.url.endsWith('/login')) {
      const { email, password } = body;

      if (email === 'admin@tagbro.com' && password === 'admin123') {
        const token = 'fake-jwt-token-' + Math.random().toString(36).substr(2);
        return NextResponse.json({
          success: true,
          token,
          user: { email, name: 'Admin' }
        });
      } else {
        return NextResponse.json({
          error: 'Invalid credentials',
          success: false
        }, { status: 401 });
      }
    }

    if (request.url.endsWith('/signup')) {
      const { name, email, password } = body;

      if (password.length < 6) {
        return NextResponse.json({
          error: 'Password must be at least 6 characters',
          success: false
        }, { status: 400 });
      }

      const token = 'fake-jwt-token-' + Math.random().toString(36).substr(2);

      return NextResponse.json({
        success: true,
        token,
        user: { name, email }
      });
    }

    return NextResponse.json({ error: 'Invalid endpoint' }, { status: 404 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}