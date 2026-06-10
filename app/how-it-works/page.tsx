import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How it works | Dooo',
  description: 'Create → Circle → Check-in → Quest → Memory.',
};

export default function HowitworksPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 min-h-[70vh]">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-text">How it works</h1>
      <p className="text-xl text-text-secondary mb-12">
        Create → Circle → Check-in → Quest → Memory.
      </p>
      
      <div className="bg-background-secondary rounded-2xl p-8 border border-black/[0.06]">
        <p className="text-text-secondary leading-relaxed">
          This is a placeholder page for How it works. As part of our no-shame philosophy, we're building this in public and will update this content soon. Stay accountable!
        </p>
        <Link href="/" className="inline-block mt-8 font-semibold text-accent hover:opacity-80 transition-opacity">
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
