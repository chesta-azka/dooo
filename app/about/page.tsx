'use client';

import Link from 'next/link';
import { DoodleAvatar } from '@/components/doodle/DoodleAvatar';
import { motion } from 'motion/react';

export default function AboutUsPage() {
  const founders = [
    {
      name: "Alex",
      role: "Product & Design",
      avatar: "bob",
      bio: "Got burnt out building multiple side-projects and getting obsessed with streaks on other apps. Started Dooo to redefine accountability."
    },
    {
      name: "Sam",
      role: "Engineering",
      avatar: "curly",
      bio: "Obsessed with building clean scalable systems and ensuring the app feels perfectly snappy. Hates hustle-culture tweets."
    }
  ];

  const springProps = {
    whileHover: { scale: 1.02, y: -5 },
    transition: { type: "spring", stiffness: 300, damping: 20 }
  };

  const btnSpring = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 md:py-32 min-h-[70vh]">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-text">Building in public.</h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
          We&apos;re a small team building an alternative to the toxic productivity landscape. We believe accountability should feel like a deep conversation with a friend, not a performance for strangers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {founders.map((founder, i) => (
          <motion.div key={i} {...springProps} className="bg-background-secondary p-8 rounded-3xl border border-border-subtle flex flex-col items-center text-center">
            <div className="mb-6">
              <DoodleAvatar style={founder.avatar} size="xl" className="bg-background p-2 rounded-full shadow-subtle border border-border-subtle" />
            </div>
            <h3 className="text-2xl font-bold text-text mb-2">{founder.name}</h3>
            <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">{founder.role}</p>
            <p className="text-text-secondary leading-relaxed">
              {founder.bio}
            </p>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-accent-light border border-accent/20 rounded-3xl p-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">Want to get in touch?</h2>
        <p className="text-text-secondary mb-8">We read every email. If you have thoughts on productivity, accountability, or just want to chat—hit us up.</p>
        <a href="mailto:buildingdooo@gmail.com" className="inline-block">
          <motion.div {...btnSpring} className="inline-flex bg-accent text-white font-semibold rounded-xl px-8 py-4 hover:opacity-85 transition-opacity">
            buildingdooo@gmail.com
          </motion.div>
        </a>
      </div>
    </div>
  );
}
