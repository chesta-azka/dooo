'use client';

import { useState, useEffect } from 'react';
import type { Metadata } from 'next';
import { Rocket, Hammer, Zap, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Skeleton } from '@/components/ui/Skeleton';

export default function ChangelogPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate async network request
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const updates = [
    {
      date: "Upcoming (Q4 2026)",
      title: "iOS & Android Beta App",
      description: "Taking Dooo native. We're finalizing the mobile experience for a seamless check-in on the go.",
      icon: <Rocket className="w-5 h-5" />,
      type: "upcoming"
    },
    {
      date: "June 10, 2026",
      title: "Manifesto & Brand Identity",
      description: "Finalized the 'no-shame' brand ethos, redesigned the landing page, and launched our new waitlist with enhanced privacy promises.",
      icon: <Sparkles className="w-5 h-5" />,
      type: "completed"
    },
    {
      date: "May 28, 2026",
      title: "Flexible Circles Engine V1",
      description: "Completed the backend matching algorithm to handle 'ghosts'—if your accountability buddy goes silent for 3 days, we automatically rematch you.",
      icon: <Zap className="w-5 h-5" />,
      type: "completed"
    },
    {
      date: "May 15, 2026",
      title: "Core Infrastructure",
      description: "Set up the initial database schema, real-time Firebase listeners, and implemented the mood-scaling check-in flow.",
      icon: <Hammer className="w-5 h-5" />,
      type: "completed"
    }
  ];

  const springProps = {
    whileHover: { scale: 1.02, y: -5 },
    transition: { type: "spring", stiffness: 300, damping: 20 }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 min-h-[70vh]">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-text">Changelog</h1>
      <p className="text-xl text-text-secondary mb-16">
        Building in public. Here's what we've been up to.
      </p>
      
      {isLoading ? (
        <div className="space-y-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-6 items-start">
              <Skeleton className="w-12 h-12 rounded-full shrink-0 hidden md:block" />
              <div className="w-full bg-background border border-border-subtle p-6 rounded-2xl shadow-subtle">
                <Skeleton className="w-24 h-4 mb-3" />
                <Skeleton className="w-48 h-6 mb-4" />
                <Skeleton className="w-full h-4 mb-2" />
                <Skeleton className="w-3/4 h-4" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-[1.4rem] md:before:ml-[1.95rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border-subtle before:via-border-subtle before:to-transparent">
          {updates.map((update, i) => (
            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-background bg-background-secondary text-text-secondary shadow-subtle shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 transition-colors">
                {update.icon}
              </div>
              <motion.div {...springProps} className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-background border border-border-subtle p-6 rounded-2xl shadow-subtle">
                <span className={`text-xs font-bold uppercase tracking-widest mb-2 block ${update.type === 'upcoming' ? 'text-accent' : 'text-text-muted'}`}>
                  {update.date}
                </span>
                <h3 className="text-xl font-bold text-text mb-2">{update.title}</h3>
                <p className="text-text-secondary text-base leading-relaxed">
                  {update.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
