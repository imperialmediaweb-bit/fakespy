import { type ReactNode, useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AdxuraLogo } from '@/components/shared/AdxuraLogo';
import { useLenis, usePaperRoot, useReveal } from '@/lib/motion';
import { MarkerCursor } from '@/components/public/effects';

const navLinks = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const footerGroups: { title: string; links: { href: string; label: string }[] }[] = [
  { title: 'Product', links: [{ href: '/features', label: 'Features' }, { href: '/pricing', label: 'Pricing' }, { href: '/blog', label: 'Blog' }, { href: '/faq', label: 'FAQ' }] },
  { title: 'Company', links: [{ href: '/contact', label: 'Contact' }] },
  { title: 'Legal', links: [{ href: '/privacy', label: 'Privacy Policy' }, { href: '/terms', label: 'Terms of Service' }] },
];

/** Primary call to action: solid ink-red slab that leans toward the pointer. */
export function MagneticLink({ to, children, className = '' }: { to: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ''; };
  return (
    <Link ref={ref} to={to} onPointerMove={onMove} onPointerLeave={reset}
      className={`inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold rounded-[3px] shadow-[0_2px_0_#7d220d,0_12px_24px_-10px_rgb(194_56_26/0.55)] transition-[transform,box-shadow,background-color] duration-300 ease-out hover:bg-[#a92f14] active:translate-y-px ${className}`}>
      {children}
    </Link>
  );
}

export function PublicLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);
  usePaperRoot();
  useLenis();
  useReveal(mainRef, [location.pathname]);

  return (
    <div className="paper min-h-screen flex flex-col">
      <MarkerCursor />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] bg-card px-3 py-2 text-sm">Skip to content</a>
      <header className="sticky top-0 z-50 bg-background/92 backdrop-blur-[6px] border-b border-foreground/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link to="/" className="hover:opacity-90 transition-opacity" aria-label="Adxura home"><AdxuraLogo size="default" /></Link>
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {navLinks.map(l => {
              const active = location.pathname === l.href || (l.href === '/blog' && location.pathname.startsWith('/blog/'));
              return (
                <Link key={l.href} to={l.href} aria-current={active ? 'page' : undefined}
                  className={`relative text-[15px] py-1 transition-colors hover:text-foreground after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[2px] after:bg-primary after:origin-left after:transition-transform after:duration-300 ${active ? 'text-foreground after:scale-x-100' : 'text-muted-foreground after:scale-x-0 hover:after:scale-x-100'}`}>{l.label}</Link>
              );
            })}
          </nav>
          <div className="hidden md:flex items-center gap-5">
            <Link to="/login" className="text-[15px] text-muted-foreground hover:text-foreground transition-colors">Log in</Link>
            <MagneticLink to="/register" className="text-sm px-4 py-2">Start free</MagneticLink>
          </div>
          <button type="button" className="md:hidden p-2 -mr-2 text-foreground" onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-nav">
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
        {mobileOpen && (
          <nav id="mobile-nav" className="md:hidden border-t border-border bg-background px-4 pt-2 pb-6" aria-label="Primary">
            {navLinks.map(l => <Link key={l.href} to={l.href} className="block font-display text-2xl py-2.5 border-b border-border/70">{l.label}</Link>)}
            <div className="flex items-center gap-5 pt-5">
              <Link to="/login" className="text-base text-muted-foreground hover:text-foreground">Log in</Link>
              <MagneticLink to="/register" className="text-base px-5 py-2.5">Start free</MagneticLink>
            </div>
          </nav>
        )}
      </header>

      <main id="main" ref={mainRef} className="flex-1">{children}</main>

      <footer className="border-t border-foreground/80 mt-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-display text-4xl sm:text-5xl leading-[1.02] max-w-[14ch]">Stop getting scrolled past.</p>
              <Link to="/register" className="group mt-6 inline-flex items-center gap-1.5 text-lg font-semibold text-primary hover:underline">
                Write your first ad free <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {footerGroups.map(g => (
                <nav key={g.title} aria-label={g.title}>
                  <h2 className="font-sans! text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground mb-4">{g.title}</h2>
                  <ul className="space-y-2.5 text-[15px] list-none p-0 m-0">
                    {g.links.map(l => <li key={l.href}><Link to={l.href} className="hover:text-primary transition-colors">{l.label}</Link></li>)}
                  </ul>
                </nav>
              ))}
            </div>
          </div>
          <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center text-sm text-muted-foreground">
            <AdxuraLogo size="sm" />
            <p>AI ad intelligence and generation for marketers and agencies.</p>
            <p>&copy; {new Date().getFullYear()} Adxura</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
