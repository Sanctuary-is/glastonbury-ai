'use client';

import { useRef } from 'react';

interface PlanOutputProps {
  plan: string;
  onStartOver: () => void;
  onBackToChat: () => void;
}

export default function PlanOutput({ plan, onStartOver, onBackToChat }: PlanOutputProps) {
  const planRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm border-b border-rose-gold-light/30 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl text-burgundy-dark">
              Your Improvement Plan
            </h1>
            <p className="text-xs text-rose-gold">Glastonbury.ai</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handlePrint}
              className="btn-secondary text-sm px-4 py-2"
              title="Print plan"
            >
              <PrintIcon />
            </button>
          </div>
        </div>
      </header>

      {/* Plan content */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div
          ref={planRef}
          className="card plan-output print:shadow-none print:border-none"
        >
          {/* Decorative header */}
          <div className="text-center mb-6 pb-6 border-b border-rose-gold-light/30">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-px bg-rose-gold"></span>
              <span className="text-gold">✦</span>
              <span className="w-8 h-px bg-rose-gold"></span>
            </div>
            <h2 className="font-serif text-2xl text-burgundy !mt-0 !mb-2">
              Your Path Forward
            </h2>
            <p className="text-sm text-rose-gold italic">
              A personalised improvement plan for your business
            </p>
          </div>

          {/* Plan text */}
          <div className="prose prose-burgundy max-w-none">
            {formatPlanContent(plan)}
          </div>

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-rose-gold-light/30 text-center">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="w-6 h-px bg-rose-gold-light"></span>
              <span className="text-gold-light text-sm">✦</span>
              <span className="w-6 h-px bg-rose-gold-light"></span>
            </div>
            <p className="text-xs text-burgundy-dark/50">
              Generated with care by Glastonbury.ai
            </p>
            <p className="text-xs text-burgundy-dark/40 mt-1">
              Guided by the 12-fold principles of restoration and renewal
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center print:hidden">
          <button onClick={onBackToChat} className="btn-secondary">
            Continue Conversation
          </button>
          <button onClick={onStartOver} className="btn-primary">
            Start a New Plan
          </button>
        </div>
      </div>
    </div>
  );
}

function formatPlanContent(content: string): React.ReactNode {
  // Split by double newlines for paragraphs
  const sections = content.split(/\n\n+/);

  return sections.map((section, index) => {
    const trimmed = section.trim();

    // Check for headers (## or **text**)
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={index} className="flex items-center gap-2">
          <span className="text-gold">✦</span>
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith('### ')) {
      return <h3 key={index}>{trimmed.slice(4)}</h3>;
    }

    // Check for bullet lists
    if (trimmed.includes('\n- ') || trimmed.startsWith('- ')) {
      const items = trimmed.split('\n').filter(line => line.trim().startsWith('- '));
      return (
        <ul key={index}>
          {items.map((item, i) => (
            <li key={i}>{formatInlineMarkdown(item.slice(2).trim())}</li>
          ))}
        </ul>
      );
    }

    // Check for numbered lists
    if (/^\d+\.\s/.test(trimmed)) {
      const items = trimmed.split('\n').filter(line => /^\d+\.\s/.test(line.trim()));
      return (
        <ol key={index} className="list-decimal list-inside mb-4 space-y-2">
          {items.map((item, i) => (
            <li key={i}>{formatInlineMarkdown(item.replace(/^\d+\.\s/, '').trim())}</li>
          ))}
        </ol>
      );
    }

    // Regular paragraph
    return <p key={index}>{formatInlineMarkdown(trimmed)}</p>;
  });
}

function formatInlineMarkdown(text: string): React.ReactNode {
  // Handle bold (**text**)
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function PrintIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}
