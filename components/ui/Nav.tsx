'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl tracking-tight text-text">
            Dooo
          </Link>
          <div className="hidden md:flex flex-1 justify-center space-x-8">
            <Link href="/product" className="text-sm font-medium text-text-secondary hover:text-text transition-colors">Product</Link>
            <Link href="/features" className="text-sm font-medium text-text-secondary hover:text-text transition-colors">Features</Link>
            <Link href="/manifesto" className="text-sm font-medium text-text-secondary hover:text-text transition-colors">Manifesto</Link>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/waitlist" className="bg-accent text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-85 transition-opacity">
              Join waitlist
            </Link>
          </div>
          <button 
            className="md:hidden p-2 text-text" 
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-bold text-xl tracking-tight text-text">Dooo</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-text"
                aria-label="Close menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex flex-col space-y-6 text-2xl font-bold tracking-tight">
              <Link href="/product" onClick={() => setMobileMenuOpen(false)} className="border-b border-border-subtle pb-4 hover:text-accent transition-colors">Product</Link>
              <Link href="/features" onClick={() => setMobileMenuOpen(false)} className="border-b border-border-subtle pb-4 hover:text-accent transition-colors">Features</Link>
              <Link href="/manifesto" onClick={() => setMobileMenuOpen(false)} className="border-b border-border-subtle pb-4 hover:text-accent transition-colors">Manifesto</Link>
              <Link href="/faq" onClick={() => setMobileMenuOpen(false)} className="border-b border-border-subtle pb-4 hover:text-accent transition-colors">FAQ</Link>
              <Link href="/waitlist" onClick={() => setMobileMenuOpen(false)} className="mt-8 bg-accent text-white py-4 rounded-xl text-center hover:opacity-85 transition-opacity">
                Join waitlist
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
