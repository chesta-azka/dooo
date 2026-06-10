'use client';

import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import Link from 'next/link';
import { DoodleAvatar } from '@/components/doodle/DoodleAvatar';
import { useState, useEffect } from 'react';
import { ArrowUp, ChevronDown, Check, Plus, Minus } from 'lucide-react';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const springProps = {
    whileHover: { scale: 1.02, y: -5 },
    transition: { type: "spring", stiffness: 300, damping: 20 }
  };
  
  const btnSpring = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
    transition: { type: "spring", stiffness: 400, damping: 17 }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };
  
  const faqs = [
    {
      q: "How does the Mood Scaling actually work?",
      a: "When you check in each morning, you report your energy level. If you're highly energetic, the app encourages you to tackle your main goal as normal. If you report 'low energy' or 'meh', the app adjusts your goal expectations for that day—suggesting a micro-version so you can maintain momentum without the guilt. No broken streaks."
    },
    {
      q: "Who can see my goals and progress?",
      a: "Your goals are entirely private by default. They are only shared with the specific people you invite to be in your 'Circle' for that particular goal. You control who sees what."
    },
    {
      q: "What is Pause Mode and how often can I use it?",
      a: "Pause Mode lets you pause a goal for 1-7 days when life gets in the way. It protects your streak and notifies your circle so they know you're taking a break. You can use this up to twice a month per goal."
    },
    {
      q: "What happens if someone in my circle stops answering?",
      a: "If an accountability partner 'ghosts' for 3 days in a row, our auto-rematch feature kicks in (if you're using open matching). We handle the awkwardness and find you a new buddy so you aren't left hanging."
    }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 md:h-1.5 bg-accent z-[100] origin-left"
        style={{ scaleX }}
      />
      
      {/* 1. Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-40 md:pb-32 px-6 min-h-[90vh] flex flex-col items-center justify-center">
        {/* Doodle Floaties - background decoration */}
        <div className="absolute inset-0 pointer-events-none flex justify-between items-start max-w-7xl mx-auto px-4 opacity-40 md:opacity-50">
          <DoodleAvatar style="curly" size="lg" className="transform -translate-y-4 md:-translate-y-12 translate-x-4 md:translate-x-12 rotate-[-12deg]" />
          <DoodleAvatar style="bob" size="lg" className="transform translate-y-32 -translate-x-4 md:-translate-x-8 rotate-[8deg]" />
          <DoodleAvatar style="cap" size="lg" className="hidden md:block transform translate-y-16 -translate-x-24 rotate-[15deg]" />
        </div>

        <motion.div 
          className="max-w-4xl mx-auto text-center relative z-10 w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="inline-flex justify-center items-center space-x-2 bg-text border border-border-subtle rounded-full px-4 py-1.5 mb-8 shadow-subtle">
            <span className="text-background text-xs md:text-sm font-medium tracking-wide">Private beta opening soon</span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-[80px] font-bold tracking-hero leading-tight mb-6 text-text">
            Accountability that doesn&apos;t suck.
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-[21px] text-text-secondary max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed">
            Goals are easy. Staying consistent isn&apos;t. Choose your goal, drop into a flexible circle, and start building momentum without the hustle-culture shame.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
            <Link href="/waitlist" className="w-full sm:w-auto">
              <motion.div {...btnSpring} className="w-full sm:w-auto bg-accent text-white rounded-xl px-8 py-4 font-semibold text-[17px] hover:opacity-85 transition-opacity shadow-subtle inline-flex justify-center">
                Join the waitlist
              </motion.div>
            </Link>
            <Link href="/product" className="w-full sm:w-auto">
              <motion.div {...btnSpring} className="w-full bg-background-secondary text-text rounded-xl px-8 py-4 font-semibold text-[17px] hover:bg-background-tertiary transition-colors inline-flex justify-center">
                How it works
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-text-muted hidden md:flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* 2. The Problem */}
      <section className="py-20 md:py-32 bg-background-secondary px-6">
        <motion.div 
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text mb-6">Why another goal app?</h2>
          <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
            Because the current ones rely on shame. They reset your 100-day streak if you take a rest day. They make you perform for a public leaderboard. Dooo is different. We deliberately don&apos;t build shame streaks. Rest is a valid goal too.
          </p>
        </motion.div>
      </section>

      {/* 3. How it Works */}
      <section className="py-20 md:py-32 px-6 max-w-5xl mx-auto w-full">
        <motion.div 
          className="text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text">How it works</h2>
        </motion.div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-12 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-accent text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-subtle">1</div>
            <h3 className="text-xl font-bold mb-3">Create a goal</h3>
            <p className="text-text-secondary">Keep it simple. &quot;Read 10 pages&quot; or &quot;Code for an hour&quot;.</p>
          </motion.div>
          <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-text text-background rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-subtle">2</div>
            <h3 className="text-xl font-bold mb-3">Choose your circle</h3>
            <p className="text-text-secondary">Go solo, invite friends, or open match with strangers.</p>
          </motion.div>
          <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-success text-white rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 shadow-subtle">3</div>
            <h3 className="text-xl font-bold mb-3">Daily check-in</h3>
            <p className="text-text-secondary">Takes less than 2 minutes. Mood, goal, result.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* 4. Features Grid */}
      <section className="py-20 md:py-32 bg-background-secondary px-6">
        <div className="max-w-5xl mx-auto w-full">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
          >
            <motion.div {...springProps} variants={itemVariants} className="bg-background p-8 md:p-10 rounded-3xl border border-border-subtle shadow-subtle flex flex-col justify-between group overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold tracking-tight text-text mb-4">Mood scaling</h3>
                <p className="text-text-secondary leading-relaxed">Low energy day? Your check-ins adapt. No shame, no broken streaks, just honest progress.</p>
              </div>
              
              {/* Progress bars animation */}
              <div className="mt-10 flex items-end gap-2 h-24 opacity-80 z-10 relative">
                 <motion.div className="w-10 bg-success/40 rounded-t-lg" initial={{ height: "40%" }} whileInView={{ height: "70%" }} transition={{ duration: 1, delay: 0.2 }} />
                 <motion.div className="w-10 bg-accent/40 rounded-t-lg" initial={{ height: "60%" }} whileInView={{ height: "90%" }} transition={{ duration: 1, delay: 0.4 }} />
                 <motion.div className="w-10 bg-text/40 rounded-t-lg" initial={{ height: "30%" }} whileInView={{ height: "50%" }} transition={{ duration: 1, delay: 0.6 }} />
                 <motion.div className="w-10 bg-success rounded-t-lg" initial={{ height: "20%" }} whileInView={{ height: "100%" }} transition={{ duration: 1, delay: 0.8 }} />
              </div>
            </motion.div>
            
            <motion.div {...springProps} variants={itemVariants} className="bg-background p-8 md:p-10 rounded-3xl border border-border-subtle shadow-subtle flex flex-col justify-center">
              <h3 className="text-2xl font-bold tracking-tight text-text mb-4">Weekly quests</h3>
              <p className="text-text-secondary leading-relaxed">Rotating challenges for your circle. Keeps things fresh and gets more personal over time.</p>
            </motion.div>
            <motion.div {...springProps} variants={itemVariants} className="bg-background p-8 md:p-10 rounded-3xl border border-border-subtle shadow-subtle md:col-span-2 flex flex-col justify-center relative overflow-hidden">
              <h3 className="text-2xl font-bold tracking-tight text-text mb-4">Pause mode</h3>
              <p className="text-text-secondary leading-relaxed md:w-3/4">Life happens. Pause any goal for 1-7 days. Your streak is protected, your circle is notified, and you can come back when you&apos;re ready.</p>
              
              <div className="absolute right-8 top-1/2 -translate-y-1/2 p-6 rounded-full bg-background-secondary border border-border-subtle hidden md:flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-text flex items-center justify-center text-background">
                  <Check className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Goal Categories Section */}
      <section className="py-20 md:py-32 px-6 max-w-5xl mx-auto w-full">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text mb-4">What will you build momentum on?</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">From daily habits to creative milestones, your goals, your way.</p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
        >
          {[
            { title: "Habits", desc: "Drink water, stretch", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg> },
            { title: "Learning", desc: "Read, code, study", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg> },
            { title: "Fitness", desc: "Run, lift, flow", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 2.768a2 2 0 1 1 2.829 2.829l1.768-1.767a2 2 0 1 1 2.828 2.829L7.465 13.023a2 2 0 1 1-2.829-2.829l1.768-1.768a2 2 0 1 1-2.829-2.829z"/></svg> },
            { title: "Creative", desc: "Write, design, build", icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-secondary"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg> }
          ].map((cat, i) => (
            <motion.div key={i} {...springProps} variants={itemVariants} className="bg-background-secondary border border-border-subtle p-6 rounded-3xl flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center shadow-subtle mb-4">
                {cat.icon}
              </div>
              <h3 className="font-bold text-[17px] text-text mb-1">{cat.title}</h3>
              <p className="text-xs text-text-muted">{cat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. For You (Circles) */}
      <section className="py-20 md:py-32 px-6 max-w-5xl mx-auto w-full">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text mb-4">Your circle, your rules</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">Every goal has its own circle. You decide who gets to hold you accountable.</p>
        </motion.div>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
        >
          <motion.div {...springProps} variants={itemVariants} className="border border-border-subtle p-8 rounded-3xl flex flex-col items-center text-center hover:shadow-subtle transition-shadow">
            <div className="flex -space-x-3 mb-6">
              <DoodleAvatar style="bob" size="md" className="bg-background rounded-full border-2 border-background" />
            </div>
            <h3 className="font-bold text-xl mb-2">Solo</h3>
            <p className="text-sm text-text-secondary">Just you and your goals.</p>
          </motion.div>
          <motion.div {...springProps} variants={itemVariants} className="border border-border-subtle p-8 rounded-3xl flex flex-col items-center text-center hover:shadow-subtle transition-shadow">
            <div className="flex -space-x-3 mb-6">
              <DoodleAvatar style="curly" size="md" className="bg-background rounded-full border-2 border-background" />
              <DoodleAvatar style="cap" size="md" className="bg-background rounded-full border-2 border-background" />
            </div>
            <h3 className="font-bold text-xl mb-2">Duo</h3>
            <p className="text-sm text-text-secondary">You and an accountability buddy.</p>
          </motion.div>
          <motion.div {...springProps} variants={itemVariants} className="border border-border-subtle p-8 rounded-3xl bg-accent-light border-accent/20 flex flex-col items-center text-center">
            <div className="flex -space-x-3 mb-6">
              <DoodleAvatar style="default" size="md" className="bg-background rounded-full border-2 border-accent-light" />
              <DoodleAvatar style="bob" size="md" className="bg-background rounded-full border-2 border-accent-light" />
              <DoodleAvatar style="curly" size="md" className="bg-background rounded-full border-2 border-accent-light" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-accent">Squad</h3>
            <p className="text-sm text-accent/80">A small group focusing together.</p>
          </motion.div>
        </motion.div>
      </section>
      
      {/* 6. Social Proof */}
      <section className="py-20 md:py-32 bg-background-secondary px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto w-full">
          <motion.div 
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text mb-4">You&apos;re in good company</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">People are already building momentum without the toxic hustle-culture.</p>
          </motion.div>

          <motion.div 
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
          >
            {[
              {
                quote: "Finally an app that doesn't make me feel guilty for taking a weekend off. The mood scaling is a lifesaver.",
                name: "Sarah J.",
                role: "Solo builder",
                avatar: "curly"
              },
              {
                quote: "My friends and I use it to stay on track with shipping our side projects. We love the flexible squads and weekly quests.",
                name: "Jason M.",
                role: "Indie Dev",
                avatar: "cap"
              },
              {
                quote: "I had a 30-day streak on another app, missed a day because I was sick, and lost it all. Never going back. Dooo gets it.",
                name: "Maya T.",
                role: "CS Student",
                avatar: "bob"
              },
              {
                quote: "Accountability without the toxic hustle-culture anxiety. This is exactly what I've been looking for. Pause mode is brilliant.",
                name: "Liam K.",
                role: "Designer",
                avatar: "default"
              }
            ].map((t, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className="w-[85vw] sm:w-[350px] md:w-[400px] shrink-0 snap-center bg-background p-8 rounded-3xl border border-border-subtle shadow-subtle flex flex-col justify-between"
              >
                <p className="text-lg text-text-secondary leading-relaxed mb-8">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <DoodleAvatar style={t.avatar} size="sm" className="bg-background-secondary rounded-full" />
                  <div>
                    <h4 className="font-bold text-text text-sm">{t.name}</h4>
                    <span className="text-text-muted text-xs">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. Flexible Circles Deep Dive */}
      <section className="py-20 md:py-32 bg-text text-background px-6">
        <motion.div 
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">We handle the ghosts.</h2>
          <p className="text-lg md:text-xl text-text-muted leading-relaxed max-w-2xl">
            Matched with a stranger who stopped checking in? If your partner ghosts for 3 days, our auto-rematch kicks in. You won&apos;t be left hanging.
          </p>
        </motion.div>
      </section>
      
      {/* 8. FAQ Section */}
      <section className="py-20 md:py-32 px-6 max-w-3xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-text mb-10 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border-subtle rounded-2xl overflow-hidden bg-background">
                <button 
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-background-secondary transition-colors"
                >
                  <span className="font-bold text-[17px] pr-8">{faq.q}</span>
                  {openFaqIndex === index ? (
                    <Minus className="w-5 h-5 text-text-secondary flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 text-text-secondary flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 overflow-hidden"
                    >
                      <p className="pb-6 text-text-secondary leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 9. Final CTA */}
      <section className="py-20 md:py-32 px-6 text-center max-w-3xl mx-auto w-full">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-hero mb-6 text-text">Ready to dooo this?</h2>
          <p className="text-lg md:text-xl text-text-secondary mb-10">We&apos;re opening spots to the private beta in waves.</p>
          <Link href="/waitlist" className="w-full sm:w-auto inline-block">
            <motion.div {...btnSpring} className="w-full sm:w-auto bg-accent text-white rounded-xl px-10 py-5 font-bold text-[17px] md:text-lg hover:opacity-85 transition-opacity shadow-large inline-flex justify-center">
              Claim your spot
            </motion.div>
          </Link>
        </motion.div>
      </section>

      {/* Back to top button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: showBackToTop ? 1 : 0, 
          scale: showBackToTop ? 1 : 0.8,
        }}
        style={{ pointerEvents: showBackToTop ? 'auto' : 'none' }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-8 right-8 bg-text text-background p-4 rounded-full shadow-large z-50 hover:bg-text-secondary transition-colors"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5 md:w-6 md:h-6" />
      </motion.button>
    </div>
  );
}
