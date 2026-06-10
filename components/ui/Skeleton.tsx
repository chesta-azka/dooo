export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-text-muted/20 rounded-md ${className}`} />
  );
}
