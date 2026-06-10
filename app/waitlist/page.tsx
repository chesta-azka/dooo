'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { DoodleAvatar } from '@/components/doodle/DoodleAvatar';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { motion, AnimatePresence } from 'motion/react';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  answer: z.string().min(1, 'Please select what describes you best'),
});

type WaitlistForm = z.infer<typeof schema>;

export default function WaitlistPage() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { showToast } = useToast();

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<WaitlistForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', answer: '' },
  });

  const formValues = watch();
  const selectedAnswer = formValues.answer;

  useEffect(() => {
    const cached = localStorage.getItem('dooo_waitlist_cache');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        reset(parsed);
      } catch (e) {
        // Ignore parse errors
      }
    }
    setIsLoaded(true);
  }, [reset]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('dooo_waitlist_cache', JSON.stringify(formValues));
    }
  }, [formValues, isLoaded]);

  const onSubmit = async (data: WaitlistForm) => {
    setIsSubmitting(true);
    try {
      if (db) {
        await addDoc(collection(db, 'waitlist'), {
          ...data,
          source: 'waitlist-page',
          createdAt: serverTimestamp(),
        });
      }
      localStorage.removeItem('dooo_waitlist_cache');
      setIsSuccess(true);
      showToast("You've been added to the waitlist!");
    } catch (error) {
      console.error('Waitlist submission failed', error);
      showToast("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 py-24 overflow-hidden">
        <div className="max-w-md w-full">
          <Skeleton className="h-10 w-64 mx-auto mb-4" />
          <Skeleton className="h-6 w-full mx-auto mb-8" />
          <div className="space-y-6 bg-background-secondary p-7 rounded-2xl border border-border-subtle">
            <div>
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </div>
            <div>
               <Skeleton className="h-4 w-48 mb-3" />
               <div className="flex flex-wrap gap-2">
                 <Skeleton className="h-10 w-28 rounded-full" />
                 <Skeleton className="h-10 w-48 rounded-full" />
                 <Skeleton className="h-10 w-32 rounded-full" />
               </div>
            </div>
            <Skeleton className="h-12 w-full rounded-xl mt-4" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 py-24 overflow-hidden">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col items-center justify-center text-center w-full"
          >
            <DoodleAvatar style="cap" size="xl" className="mb-8" />
            <h1 className="text-4xl font-bold tracking-tight text-text mb-4">You're on the list.</h1>
            <p className="text-[19px] text-text-secondary max-w-md mx-auto">
              Keep an eye on your inbox. We'll invite people in waves soon to keep the circles tight and high quality.
            </p>
          </motion.div>
        ) : (
          <motion.div 
            key="form"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-md w-full"
          >
            <h1 className="text-4xl font-bold tracking-tight text-text mb-4 text-center">Join the Waitlist</h1>
            <p className="text-[17px] text-text-secondary text-center mb-8">
              The beta is currently closed, but we're opening up spots very soon. 
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-background-secondary p-7 rounded-2xl border border-border-subtle">
              <div>
                <label className="flex items-center gap-2 text-[13px] font-medium uppercase tracking-widest text-text-muted mb-2">
                  Your Email
                  <span className="group relative cursor-help">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text-muted hover:text-text"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-text text-background text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center">
                      We'll never share your email or use it for spam. Promise.
                    </div>
                  </span>
                </label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="name@example.com"
                  className={`w-full bg-background border ${errors.email ? 'border-error' : 'border-border-subtle'} rounded-xl px-4 py-3 focus:border-accent focus:ring-2 focus:ring-accent/10 outline-none transition-all placeholder:text-text-muted`}
                />
                {errors.email && (
                  <p className="text-error text-sm mt-2">{errors.email.message}</p>
                )}
              </div>

              <div>
                 <label className="block text-[13px] font-medium uppercase tracking-widest text-text-muted mb-3">
                  What describes you best?
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'solo', label: 'Solo builder' },
                    { id: 'need_friends', label: 'Need accountability friends' },
                    { id: 'got_squad', label: 'Bringing my squad' }
                  ].map(option => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setValue('answer', option.id, { shouldValidate: true })}
                      className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
                        selectedAnswer === option.id 
                          ? 'bg-accent text-white' 
                          : 'bg-background border border-border-subtle text-text-secondary hover:text-text hover:border-black/[0.2]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                {errors.answer && (
                  <p className="text-error text-sm mt-2">{errors.answer.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="w-full bg-accent text-white rounded-xl px-5 py-3 font-semibold disabled:hover:scale-100 disabled:opacity-50 mt-4"
              >
                {isSubmitting ? 'Joining...' : 'Get early access'}
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
