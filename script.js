const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'product', title: 'Product', desc: 'Goal Feed mockup, how goals + circles work.' },
  { path: 'how-it-works', title: 'How it works', desc: 'Create → Circle → Check-in → Quest → Memory.' },
  { path: 'quests', title: 'Quests', desc: 'Weekly rotating challenges per goal. 4 tiers.' },
  { path: 'circles', title: 'Flexible Circles', desc: 'Flexible concept. Auto-rematch. Invite flow.' },
  { path: 'mood', title: 'Mood Tracker', desc: '4 states. Adapts goals. Privacy angle.' },
  { path: 'pause', title: 'Pause Mode', desc: 'Pause any goal 1–7 days. Streak protected.' },
  { path: 'about', title: 'About Us', desc: 'Founder story. Building in public.' },
  { path: 'manifesto', title: 'Manifesto', desc: 'Anti-hustle. Anti-shame. Emotional, honest writing.' },
  { path: 'changelog', title: 'Changelog', desc: 'Build in public log. Date + what changed.' },
  { path: 'privacy', title: 'Privacy Policy', desc: 'We only collect exactly what we need to keep you accountable. No selling data.' },
  { path: 'terms', title: 'Terms of Service', desc: 'Simple ToS. Gen Z friendly tone.' }
];

pages.forEach(p => {
  const dir = path.join(__dirname, 'app', p.path);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'page.tsx'), `
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${p.title} | Dooo',
  description: '${p.desc}',
};

export default function ${p.title.replace(/[^a-zA-Z]/g, '')}Page() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 min-h-[70vh]">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-text">${p.title}</h1>
      <p className="text-xl text-text-secondary mb-12">
        ${p.desc}
      </p>
      
      <div className="bg-background-secondary rounded-2xl p-8 border border-black/[0.06]">
        <p className="text-text-secondary leading-relaxed">
          This is a placeholder page for ${p.title}. As part of our no-shame philosophy, we're building this in public and will update this content soon. Stay accountable!
        </p>
        <Link href="/" className="inline-block mt-8 font-semibold text-accent hover:opacity-80 transition-opacity">
          &larr; Back to Home
        </Link>
      </div>
    </div>
  );
}
  `);
});
