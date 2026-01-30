'use client';

interface WelcomeScreenProps {
  onBegin: () => void;
}

export default function WelcomeScreen({ onBegin }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl mx-auto text-center animate-fade-in">
        {/* Logo/Title */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-burgundy-dark mb-2">
            Glastonbury.ai
          </h1>
          <p className="text-rose-gold text-lg font-serif italic">
            Business Improvement Plans
          </p>
        </div>

        {/* Decorative element */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="w-12 h-px bg-gradient-to-r from-transparent to-rose-gold"></span>
          <span className="text-gold text-2xl">✦</span>
          <span className="w-12 h-px bg-gradient-to-l from-transparent to-rose-gold"></span>
        </div>

        {/* Welcome card */}
        <div className="card mb-8">
          <h2 className="font-serif text-2xl text-burgundy mb-4">
            Welcome, fellow business owner
          </h2>

          <div className="text-burgundy-dark/80 space-y-4 text-left md:text-center">
            <p>
              Running a business in Glastonbury is a unique journey—one that
              often weaves together practical needs with deeper purpose.
            </p>

            <p>
              This tool is here to help you create a thoughtful improvement plan
              for your business. Through a brief conversation, we'll explore
              what's working, what isn't, and what meaningful changes could help
              your work flourish.
            </p>

            <p>
              Our approach is guided by a 12-fold framework of restoration and
              renewal—ancient wisdom adapted for modern business challenges.
            </p>
          </div>
        </div>

        {/* What to expect */}
        <div className="mb-10 text-sm text-burgundy-dark/70">
          <p className="mb-2 font-medium text-burgundy">What to expect:</p>
          <ul className="space-y-1">
            <li>A guided conversation (about 5-10 minutes)</li>
            <li>Thoughtful questions about your business</li>
            <li>A personalised improvement plan</li>
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={onBegin}
          className="btn-primary text-lg px-8 py-4 group"
        >
          <span>Begin Your Journey</span>
          <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
            →
          </span>
        </button>

        {/* Footer note */}
        <p className="mt-8 text-xs text-burgundy-dark/50">
          Your conversation is private and not stored after your session.
        </p>
      </div>
    </div>
  );
}
