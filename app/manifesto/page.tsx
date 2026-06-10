'use client';

import Link from 'next/link';
import { DoodleAvatar } from '@/components/doodle/DoodleAvatar';
import { motion, useScroll, useTransform } from 'motion/react';

export default function ManifestoPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const btnSpring = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 min-h-[70vh] relative overflow-hidden">
      {/* Background doodles mapping to scroll */}
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 pointer-events-none opacity-[0.15] z-0 hidden md:block"
      >
        <DoodleAvatar style="curly" size="xl" className="absolute top-20 left-0 -rotate-12" />
        <DoodleAvatar style="afro" size="xl" className="absolute top-1/2 right-0 rotate-12" />
        <DoodleAvatar style="long" size="xl" className="absolute bottom-20 left-10 -rotate-6" />
      </motion.div>

      <div className="text-center mb-20 md:mb-32 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <DoodleAvatar style="default" size="xl" className="mb-8 hidden md:inline-block opacity-80" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-hero mb-8 text-text leading-tight">
            Rest is a valid goal.
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary leading-relaxed">
            The productivity industry is broken. It runs on shame, relies on anxiety, and values a 100-day 'streak' over actual, sustainable human growth.
          </p>
        </motion.div>
      </div>

      <div className="space-y-20 md:space-y-32 relative z-10">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-text">No more performative tracking.</h2>
          <p className="text-lg text-text-secondary leading-relaxed mb-6">
            We built Dooo because we were tired of tools that make us feel like we're constantly failing. 
            When you miss a day because life happens, you shouldn't be met with a broken streak icon that erases months of hard work.
          </p>
          <p className="text-lg text-text-secondary leading-relaxed">
            Accountability shouldn't be about performance. It should be about support.
          </p>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-background-secondary p-10 md:p-16 rounded-[2.5rem] border border-border-subtle"
        >
           <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-text">Our Promises</h2>
           <ul className="space-y-6 text-lg text-text-secondary leading-relaxed list-none">
             <li className="flex gap-4">
               <span className="text-text font-bold">01.</span>
               We will never build public leaderboards. Your journey is yours.
             </li>
             <li className="flex gap-4">
               <span className="text-text font-bold">02.</span>
               We will never use shame-based mechanics to boost our daily active users.
             </li>
             <li className="flex gap-4">
               <span className="text-text font-bold">03.</span>
               We will always consider your mental battery. If you need a pause, we encourage it.
             </li>
           </ul>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8 text-text">Let's build something better.</h2>
          <Link href="/waitlist" className="inline-block">
            <motion.div {...btnSpring} className="bg-text text-background rounded-xl px-10 py-5 font-bold text-lg hover:opacity-85 transition-opacity shadow-large inline-flex justify-center">
              Join the waitlist
            </motion.div>
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
