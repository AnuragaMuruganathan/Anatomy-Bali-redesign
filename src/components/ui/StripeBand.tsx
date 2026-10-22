export default function StripeBand({ className = "h-6 md:h-8" }: { className?: string }) {
  return <div className={`stripe w-full ${className}`} aria-hidden />;
}
