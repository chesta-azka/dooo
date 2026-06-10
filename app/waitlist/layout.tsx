import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Join the Dooo Waitlist',
  description: 'The private beta is opening soon. Claim your spot for early access.',
  openGraph: {
    title: 'Join the Dooo Waitlist',
    description: 'The private beta is opening soon. Claim your spot for early access.',
    images: ['https://picsum.photos/seed/dooo-og-2/1200/630'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Join the Dooo Waitlist',
    description: 'The private beta is opening soon. Claim your spot for early access.',
    images: ['https://picsum.photos/seed/dooo-og-2/1200/630'],
  }
};

export default function WaitlistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
