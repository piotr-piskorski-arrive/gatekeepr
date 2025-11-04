import { NextRequest, NextResponse } from 'next/server';
import { createSession } from '@/lib/session';

export async function POST() {
  try {
    const session = createSession();
    return NextResponse.json({ session });
  } catch (error) {
    console.error('Session creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create session' },
      { status: 500 }
    );
  }
}