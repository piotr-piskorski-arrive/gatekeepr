import { NextRequest, NextResponse } from 'next/server';
import { evaluateUser } from '@/lib/gatekeeper';
import { getSession, approveSession, rejectSession } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    const { sessionId, message, conversation, chosenName } = await request.json();
    
    const session = getSession(sessionId);
    if (!session) {
      return NextResponse.json({ error: 'Invalid session' }, { status: 401 });
    }

    let accessToken = null;
    let cryptographicIdentity = null;
    
    // Handle name selection (identity creation)
    if (message === "NAME_SELECTED" && chosenName) {
      const result = approveSession(sessionId, chosenName);
      accessToken = result.accessToken;
      cryptographicIdentity = result.cryptographicIdentity;
      
      return NextResponse.json({
        decision: 'approve',
        message: `Your identity has been created. Welcome to the Ancient Order, ${chosenName}.`,
        accessToken,
        cryptographicIdentity
      });
    }

    const conversationForAI = conversation.map((msg: any) => ({
      role: msg.role === 'gatekeeper' ? 'assistant' : msg.role,
      content: msg.content
    }));

    const gatekeeperResponse = await evaluateUser(message, conversationForAI);
    
    if (gatekeeperResponse.decision === 'approve') {
      const result = approveSession(sessionId);
      accessToken = result.accessToken;
    } else if (gatekeeperResponse.decision === 'reject') {
      rejectSession(sessionId);
    }

    return NextResponse.json({
      decision: gatekeeperResponse.decision,
      message: gatekeeperResponse.message,
      reasoning: gatekeeperResponse.reasoning,
      accessToken,
      cryptographicIdentity
    });

  } catch (error) {
    console.error('Gatekeeper API error:', error);
    return NextResponse.json(
      { error: 'The Gatekeeper is experiencing disturbances' },
      { status: 500 }
    );
  }
}