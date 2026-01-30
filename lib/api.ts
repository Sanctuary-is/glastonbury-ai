export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  messages: Message[];
}

export interface ChatResponse {
  message: string;
  currentStep: number;
  isReady: boolean;
  error?: string;
}

export async function sendMessage(messages: Message[]): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ messages }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to send message');
  }

  return response.json();
}

export function parseStepMarker(content: string): { step: number; ready: boolean; cleanContent: string } {
  const markerRegex = /\[STEP:(\d+)\|READY:(true|false)\]/;
  const match = content.match(markerRegex);

  if (match) {
    return {
      step: parseInt(match[1], 10),
      ready: match[2] === 'true',
      cleanContent: content.replace(markerRegex, '').trim()
    };
  }

  return {
    step: 1,
    ready: false,
    cleanContent: content
  };
}

export function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}
