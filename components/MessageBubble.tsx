'use client';

import { Message } from '@/lib/api';

interface MessageBubbleProps {
  message: Message;
  isLatest: boolean;
}

export default function MessageBubble({ message, isLatest }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} ${
        isLatest ? 'animate-fade-in' : ''
      }`}
    >
      <div
        className={`message-bubble ${
          isUser ? 'message-user' : 'message-assistant'
        }`}
      >
        <div className="whitespace-pre-wrap leading-relaxed">
          {formatMessage(message.content)}
        </div>
      </div>
    </div>
  );
}

function formatMessage(content: string): React.ReactNode {
  // Simple markdown-like formatting
  const parts = content.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
