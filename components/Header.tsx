import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-purple flex items-center justify-center font-bold text-white">
            A
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Aya Labs <span className="text-gradient">AI</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link href="/" className="text-muted hover:text-foreground transition-colors">Home</Link>
          <Link href="/research" className="text-muted hover:text-foreground transition-colors">Research</Link>
          <Link href="/services" className="text-muted hover:text-foreground transition-colors">Services</Link>
          <Link href="/testimonials" className="text-muted hover:text-foreground transition-colors">Testimonials</Link>
          <Link href="/pages" className="text-muted hover:text-foreground transition-colors">About</Link>
        </nav>
      </div>
    </header>
  );
}