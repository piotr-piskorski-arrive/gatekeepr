import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('🔥 Gatekeeper API called:', JSON.stringify(body, null, 2));
    
    // Forward to actual gatekeeper logic
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/gatekeeper`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    const result = await response.json();
    console.log('🔥 Gatekeeper API response:', JSON.stringify(result, null, 2));
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('🔥 Gatekeeper proxy error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}