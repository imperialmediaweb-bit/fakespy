import { type ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdxuraLogo } from '@/components/shared/AdxuraLogo';
import { usePaperRoot, prefersReducedMotion } from '@/lib/motion';

/* Before → after pairs for the margin. Examples for fictional brands. */
const REWRITES = [
  { before: 'Quality coffee at great prices.', after: 'The 6 a.m. coffee that tastes like 10 a.m.' },
  { before: 'Get fit with our app!', after: 'Your living room is a 20-minute gym.' },
  { before: 'We help businesses grow.', after: 'Your invoices, paid in 9 days instead of 47.' },
];

function Rewriter() {
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState(REWRITES[0].after);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let char = 0; let timer: number;
    const target = REWRITES[i].after;
    const type = () => {
      char += 1; setTyped(target.slice(0, char));
      timer = window.setTimeout(char < target.length ? type : () => { setTyped(''); setI(n => (n + 1) % REWRITES.length); }, char < target.length ? 38 : 3200);
    };
    timer = window.setTimeout(type, i === 0 && char === 0 ? 2400 : 500);
    return () => window.clearTimeout(timer);
  }, [i]);

  const r = REWRITES[i];
  return (
    <div className="relative w-full max-w-[25rem]" aria-hidden="true">
      <p className="text-sm text-[#f2ece0]/60 mb-3">Before</p>
      <p className="text-xl text-[#f2ece0]/55 line-through decoration-[#ff8a63] decoration-2">{r.before}</p>
      <p className="text-sm text-[#f2ece0]/60 mt-10 mb-3">After Adxura</p>
      <p className="font-display text-[2.4rem] leading-[1.05] font-semibold min-h-[7.5rem]">{typed}<span className="inline-block w-[3px] h-[0.9em] bg-[#ff8a63] ml-1 align-[-0.1em] animate-pulse" /></p>
      <p className="font-hand text-2xl text-[#ff8a63] mt-8 -rotate-2">same product, sharper angle</p>
      <p className="text-xs text-[#f2ece0]/50 mt-10">Examples for fictional brands.</p>
    </div>
  );
}

export function AuthLayout({ children }: { children: ReactNode }) {
  usePaperRoot();
  return (
    <div className="paper min-h-screen grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
      <main className="flex flex-col px-4 sm:px-8 py-8">
        <Link to="/" className="self-start hover:opacity-90 transition-opacity" aria-label="Adxura home"><AdxuraLogo size="default" /></Link>
        <div className="flex-1 flex items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
      <aside className="hidden lg:flex items-center justify-center bg-[#1b1814] text-[#f2ece0] px-12 relative overflow-hidden" aria-label="What Adxura does">
        <Rewriter />
      </aside>
    </div>
  );
}
