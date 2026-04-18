import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-purple flex items-center justify-center font-bold text-white text-sm">
                A
              </div>
              <span className="font-semibold">Aya Labs <span className="text-gradient">AI</span></span>
            </div>
            <p className="text-muted text-sm max-w-sm">
              A solo-operated AI lab advancing frontier research in artificial intelligence.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/research" className="hover:text-foreground">Research</Link></li>
              <li><Link href="/services" className="hover:text-foreground">Services</Link></li>
              <li><Link href="/testimonials" className="hover:text-foreground">Testimonials</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Connect</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/pages" className="hover:text-foreground">About</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-10 pt-6 text-sm text-muted">
          © {new Date().getFullYear()} Aya Labs AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}