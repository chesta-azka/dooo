'use client';

import Link from 'next/link';
import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useToast } from '@/components/ui/Toast';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubmitting(true);
    try {
      if (db) {
        await addDoc(collection(db, 'waitlist'), {
          email,
          source: 'footer-newsletter',
          createdAt: serverTimestamp(),
        });
      }
      setEmail('');
      showToast("You're in! Welcome to the momentum.");
    } catch (error) {
      console.error('Newsletter submission failed', error);
      showToast("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-border-subtle bg-background-secondary py-16">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="col-span-1 md:col-span-4">
          <Link href="/" className="font-bold text-xl tracking-tight text-text">
            Dooo
          </Link>
          <p className="mt-4 text-sm text-text-secondary leading-relaxed max-w-xs">
            Accountability that doesn't suck. Build momentum without the hustle-culture shame.
          </p>
        </div>
        
        <div className="col-span-1 md:col-span-2">
          <h4 className="font-medium text-text mb-4 text-[15px]">Features</h4>
          <ul className="space-y-3 text-[14px] text-text-secondary">
            <li><Link href="/product" className="hover:text-text transition-colors">Product feed</Link></li>
            <li><Link href="/circles" className="hover:text-text transition-colors">Flexible circles</Link></li>
            <li><Link href="/quests" className="hover:text-text transition-colors">Weekly quests</Link></li>
            <li><Link href="/mood" className="hover:text-text transition-colors">Mood scaling</Link></li>
            <li><Link href="/pause" className="hover:text-text transition-colors">Pause mode</Link></li>
          </ul>
        </div>
        
        <div className="col-span-1 md:col-span-2">
          <h4 className="font-medium text-text mb-4 text-[15px]">Company</h4>
          <ul className="space-y-3 text-[14px] text-text-secondary">
            <li><Link href="/about" className="hover:text-text transition-colors">About us</Link></li>
            <li><Link href="/manifesto" className="hover:text-text transition-colors">Manifesto</Link></li>
            <li><Link href="/changelog" className="hover:text-text transition-colors">Changelog</Link></li>
            <li><a href="mailto:buildingdooo@gmail.com" className="hover:text-text transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div className="col-span-1 md:col-span-4">
          <h4 className="font-medium text-text mb-2 text-[15px]">Weekly Dose of Momentum</h4>
          <p className="text-[14px] text-text-secondary mb-4 leading-relaxed">
            Get practical, no-shame tips on building habits and staying consistent. Read by 2,000+ humans.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
              className="w-full bg-background border border-border-subtle rounded-xl px-4 py-2.5 text-sm focus:border-accent focus:ring-2 focus:ring-accent/10 outline-none transition-all placeholder:text-text-muted"
            />
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="bg-accent text-white rounded-xl px-4 py-2.5 font-medium flex items-center justify-center shrink-0 disabled:opacity-50"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-6 mt-16 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center text-[13px] text-text-muted">
        <p>© {new Date().getFullYear()} Dooo. All rights reserved.</p>
        <div className="mt-4 md:mt-0 flex space-x-6">
          <Link href="/privacy" className="hover:text-text transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-text transition-colors">Terms</Link>
          <p>Built in public.</p>
        </div>
      </div>
    </footer>
  );
}
