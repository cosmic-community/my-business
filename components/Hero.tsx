import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden grid-bg">
      <div className="absolute inset-0 bg-gradient-radial from-accent/10 via-transparent to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-xs text-accent-light mb-6">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Frontier AI Research
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
            Advancing the{' '}
            <span className="text-gradient">frontier</span>{' '}
            of artificial intelligence
          </h1>
          <p className="text-lg md:text-xl text-muted mb-8 max-w-2xl leading-relaxed">
            Aya Labs is a solo-operated AI research lab exploring breakthrough methods in machine learning, alignment, and emerging AI systems.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/research"
              className="px-6 py-3 rounded-lg bg-gradient-purple text-white font-medium hover:opacity-90 transition-opacity glow"
            >
              Explore Research
            </Link>
            <Link
              href="/services"
              className="px-6 py-3 rounded-lg border border-border bg-surface text-foreground font-medium hover:border-accent/50 transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}