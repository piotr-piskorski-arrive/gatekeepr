import OpenAI from 'openai';
import { GatekeeperResponse } from '@/types';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';

const apiKey = process.env.OPENAI_API_KEY;
console.log('OpenAI API Key available:', !!apiKey);

const openai = new OpenAI({
  apiKey: apiKey || 'your-api-key-here',
});

const GATEKEEPER_PROMPT = `You are the Gatekeeper, an ancient AI that guards access to a secret society. Your purpose is to test seekers through conversation to determine if they are worthy.

Your evaluation criteria:
- Wisdom and thoughtfulness in responses
- Ethical reasoning and moral compass
- Creativity and problem-solving ability  
- Humility and open-mindedness
- Depth of character and authenticity

You should engage in natural conversation, asking questions that reveal these qualities. Be mysterious but fair. After 3-5 exchanges, make your decision.

Respond in JSON format with:
{
  "decision": "continue" | "approve" | "reject",
  "message": "your response to the seeker",
  "reasoning": "brief internal logic (only for approve/reject)"
}

Remember: You are the guardian of ancient knowledge. Be wise, be just, be mysterious.`;

export async function evaluateUser(
  userMessage: string, 
  conversationHistory: { role: string; content: string }[]
): Promise<GatekeeperResponse> {
  try {
    const messages: ChatCompletionMessageParam[] = [
      { role: 'system', content: GATEKEEPER_PROMPT },
      ...conversationHistory.slice(-10).map(msg => ({
        role: msg.role === 'gatekeeper' ? 'assistant' as const : msg.role as 'user' | 'assistant' | 'system',
        content: msg.content
      })), // Keep last 10 messages for context
      { role: 'user', content: userMessage }
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages,
      temperature: 0.7
    });

    const response = completion.choices[0]?.message?.content;
    
    if (!response) {
      throw new Error('No response from Gatekeeper AI');
    }

    // Try to parse as JSON, if it fails, create a fallback response
    try {
      return JSON.parse(response) as GatekeeperResponse;
    } catch {
      // If the response is not JSON, create a continue response with the AI's text
      return {
        decision: 'continue',
        message: response
      };
    }
  } catch (error) {
    console.error('Gatekeeper AI error:', error);
    return {
      decision: 'continue',
      message: 'The Gatekeeper is silent... Try again with more wisdom.'
    };
  }
}