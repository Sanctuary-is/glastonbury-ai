'use client';

import { useState } from 'react';

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('submitting');

    // Simulate email submission - in production, this would call an API
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-cream-dark border-t border-rose-gold-light/30 px-4 py-4 print:hidden">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-gold mb-2">✓</div>
          <p className="text-sm text-burgundy">
            Thank you! We'll send your plan to {email}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-cream-dark border-t border-rose-gold-light/30 px-4 py-4 print:hidden">
      <div className="max-w-3xl mx-auto">
        {!isExpanded ? (
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full text-center text-sm text-burgundy hover:text-burgundy-dark"
          >
            <span className="underline">Email me this plan</span>
            <span className="ml-2">→</span>
          </button>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input-primary text-sm py-2"
                required
                disabled={status === 'submitting'}
              />
            </div>
            <button
              type="submit"
              className="btn-primary text-sm px-6 py-2"
              disabled={status === 'submitting' || !email.trim()}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Plan'}
            </button>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              className="text-sm text-burgundy-dark/50 hover:text-burgundy-dark sm:ml-2"
            >
              Cancel
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="text-red-600 text-sm mt-2 text-center">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="text-xs text-burgundy-dark/40 mt-2 text-center">
          We'll only use your email to send this plan. No spam, ever.
        </p>
      </div>
    </div>
  );
}
