'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Celebration } from '@/components/ui/Celebration';
import Link from 'next/link';

export default function CheckInPage() {
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleMoodSelect = (selectedMood: string) => {
    setMood(selectedMood);
    setTimeout(() => setStep(2), 300);
  };

  const handleResultSelect = (selectedResult: string) => {
    setResult(selectedResult);
    setTimeout(() => {
      setShowCelebration(true);
      setStep(3);
    }, 400);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 min-h-[70vh]">
      <Celebration 
        show={showCelebration} 
        onComplete={() => {}} 
        title="Check-in logged."
        subtitle="Small steps everyday."
      />

      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-text">The Daily Check-in</h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          No shaming, no intense rules. Just 3 steps in under 2 minutes. Try the interactive demo below.
        </p>
      </div>

      <div className="bg-background-secondary border border-border-subtle rounded-[2.5rem] p-8 md:p-12 mb-16 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-8">How's your energy today?</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                {[
                  { id: 'drained', label: 'Drained', emoji: '🔋' },
                  { id: 'meh', label: 'Meh', emoji: '🫠' },
                  { id: 'good', label: 'Good', emoji: '👍' },
                  { id: 'great', label: 'Great', emoji: '🚀' }
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => handleMoodSelect(m.id)}
                    className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${
                      mood === m.id ? 'border-accent bg-accent/5' : 'border-border-subtle bg-background hover:border-black/[0.15]'
                    }`}
                  >
                    <span className="text-3xl">{m.emoji}</span>
                    <span className="font-semibold text-[15px]">{m.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-md mx-auto text-center"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Did you hit your goal?</h2>
              <p className="text-text-secondary mb-8">"Read 10 pages"</p>
              
              <div className="space-y-4">
                {[
                  { id: 'yes', label: 'Yes, crushed it', color: 'bg-success text-white border-transparent' },
                  { id: 'partial', label: 'Partially', color: 'bg-background border-border-subtle hover:border-black/[0.2]' },
                  { id: 'no', label: 'Not today', color: 'bg-background border-border-subtle hover:border-black/[0.2]' }
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => handleResultSelect(btn.id)}
                    className={`w-full p-4 rounded-xl font-bold transition-all border-2 ${btn.color}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setStep(1)}
                className="mt-8 text-sm font-medium text-text-muted hover:text-text transition-colors"
              >
                Back
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5"/>
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">Check-in complete!</h2>
              <p className="text-text-secondary mb-8">Your circle has been updated.</p>
              <button
                onClick={() => {
                  setStep(1);
                  setMood(null);
                  setResult(null);
                }}
                className="bg-background border border-border-subtle font-semibold px-6 py-3 rounded-xl hover:bg-background-tertiary transition-colors"
              >
                Reset Demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="text-center mt-20">
        <Link href="/waitlist" className="inline-block bg-text text-background rounded-xl px-10 py-5 font-bold text-lg hover:opacity-85 transition-opacity shadow-large">
          Join the private beta
        </Link>
      </div>
    </div>
  );
}
