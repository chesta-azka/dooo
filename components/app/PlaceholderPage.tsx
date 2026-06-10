import Link from 'next/link';

export default function GenericPage({ title, desc }: { title?: string, desc?: string }) {
  return (
    <div className="max-w-3xl mx-auto px-6 py-32 text-center min-h-[70vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Page under construction.</h1>
      <p className="text-lg text-text-secondary mb-10 max-w-lg mx-auto">
        This is a placeholder page for the prototype. The full content will be added soon.
      </p>
      <Link href="/" className="bg-background-secondary border border-border-subtle font-semibold px-6 py-3 rounded-xl hover:bg-background-tertiary transition-colors">
        Go back home
      </Link>
    </div>
  );
}
