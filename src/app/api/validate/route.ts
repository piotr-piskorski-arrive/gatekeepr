import { NextRequest, NextResponse } from 'next/server';
import { validateAccess } from '@/lib/session';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');

  if (!token || !validateAccess(token)) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}