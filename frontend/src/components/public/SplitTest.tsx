import { useCallback, useRef, useState } from 'react';

const DIMENSIONS = [
  { name: 'Clarity', a: 58, b: 88 },
  { name: 'Emotional impact', a: 41, b: 92 },
  { name: 'CTR potential', a: 47, b: 84 },
  { name: 'Conversion strength', a: 52, b: 90 },
];
const total = (k: 'a' | 'b') => Math.round(DIMENSIONS.reduce((s, d) => s + d[k], 0) / DIMENSIONS.length);

function Ad({ variant }: { variant: 'a' | 'b' }) {
  const strong = variant === 'b';
  return (
    <div className={`h-full w-full p-5 sm:p-7 pt-14 sm:pt-14 flex flex-col ${strong ? 'bg-[#fffaf1]' : 'bg-[#e6e0d5] text-[#5f584d]'}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className={`h-8 w-8 rounded-full grid place-items-center text-xs font-bold ${strong ? 'bg-[#1b1814] text-[#fffaf1]' : 'bg-[#cdc5b7]'}`}>{strong ? 'H' : 'F'}</span>
        <span className="text-sm font-semibold">{strong ? 'Homefit' : 'FitPro App'}</span>
        <span className="text-xs ml-auto opacity-70">Sponsored</span>
      </div>
      {strong ? (
        <>
          <p className="font-display text-[clamp(1.4rem,3vw,2rem)] leading-[1.05] font-semibold">Your living room is a 20‑minute gym.</p>
          <p className="mt-2 text-[15px] text-[#3d3730] max-w-[38ch]">No commute. No membership. 3 moves, 20 minutes, a plan that adapts to your week.</p>
        </>
      ) : (
        <>
          <p className="text-[clamp(1.2rem,2.6vw,1.6rem)] leading-tight font-semibold">Get fit with our app!</p>
          <p className="mt-2 text-[15px] max-w-[38ch]">Download now and start your fitness journey today. Lots of workouts for everyone. Best fitness app.</p>
        </>
      )}
      <div className={`mt-4 flex-1 min-h-28 rounded-sm relative overflow-hidden ${strong ? 'bg-primary' : 'bg-[#d3cbbd]'}`} aria-hidden="true">
        {strong && <p className="absolute left-4 top-3 font-display text-[#fffaf1] text-5xl font-bold leading-none">20<span className="text-lg align-top ml-1">min</span></p>}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="text-xs opacity-80">{strong ? 'For people who quit the gym' : 'fitpro.app'}</span>
        <span className={`text-sm font-semibold px-3 py-1.5 rounded-sm ${strong ? 'bg-[#1b1814] text-[#fffaf1]' : 'bg-[#cdc5b7]'}`}>{strong ? 'Start 7-day trial' : 'Download'}</span>
      </div>
    </div>
  );
}

/** Drag the divider to compare a competitor's ad (A) with the Adxura rewrite (B). */
export function SplitTest() {
  const [pos, setPos] = useState(50); // % of the frame showing ad A
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);

  const fromPointer = useCallback((clientX: number) => {
    const r = frame.current?.getBoundingClientRect(); if (!r) return;
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setPos(p => Math.max(4, p - step)); }
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setPos(p => Math.min(96, p + step)); }
    if (e.key === 'Home') { e.preventDefault(); setPos(4); }
    if (e.key === 'End') { e.preventDefault(); setPos(96); }
  };

  const bShare = (100 - pos) / 100; // how much of the visible ad is B
  const blend = (d: { a: number; b: number }) => Math.round(d.a + (d.b - d.a) * bShare);
  const shown = Math.round(total('a') + (total('b') - total('a')) * bShare);

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
      <div>
        <div ref={frame} className="relative aspect-[4/3.4] sm:aspect-[4/3] select-none touch-pan-y overflow-hidden border-2 border-[#1b1814] bg-card"
          onPointerDown={e => {
            dragging.current = true; startX.current = e.clientX;
            // Mouse/pen: jump to the click. Touch: wait for a sideways move so vertical swipes still scroll the page.
            if (e.pointerType !== 'touch') { e.currentTarget.setPointerCapture?.(e.pointerId); fromPointer(e.clientX); }
          }}
          onPointerMove={e => {
            if (!dragging.current) return;
            if (e.pointerType === 'touch' && Math.abs(e.clientX - startX.current) < 6) return;
            fromPointer(e.clientX);
          }}
          onPointerUp={() => { dragging.current = false; }} onPointerCancel={() => { dragging.current = false; }}>
          <div className="absolute inset-0"><Ad variant="b" /></div>
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true"><Ad variant="a" /></div>
          <span className="absolute top-3 left-3 bg-[#1b1814] text-[#fffaf1] text-xs font-semibold px-2 py-1" aria-hidden="true">A · competitor</span>
          <span className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs font-semibold px-2 py-1" aria-hidden="true">B · Adxura</span>
          <div className="absolute inset-y-0 w-[3px] bg-[#1b1814] -translate-x-1/2 pointer-events-none" style={{ left: `${pos}%` }} aria-hidden="true" />
          <div role="slider" tabIndex={0} aria-label="Split between ad A and ad B" aria-valuemin={4} aria-valuemax={96} aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% ad A, ${Math.round(100 - pos)}% ad B`} onKeyDown={onKey}
            className="absolute top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1b1814] text-[#fffaf1] grid place-items-center cursor-ew-resize shadow-[0_6px_18px_-6px_rgb(27_24_20/0.7)] transition-transform hover:scale-105"
            style={{ left: `${pos}%` }}>
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Drag the handle, or focus it and use the arrow keys. Both ads are examples for fictional brands.</p>
      </div>

      <div aria-live="polite" className="lg:pt-2">
        <p className="text-sm text-muted-foreground">Score of the ad you’re looking at</p>
        <p className="font-display text-[clamp(4rem,9vw,6rem)] leading-none font-semibold tabular-nums mt-1">{shown}<span className="text-2xl text-muted-foreground font-normal">/100</span></p>
        <dl className="mt-6 space-y-4">
          {DIMENSIONS.map(d => (
            <div key={d.name}>
              <div className="flex justify-between text-[15px]"><dt>{d.name}</dt><dd className="tabular-nums font-semibold">{blend(d)}</dd></div>
              <div className="relative h-1.5 mt-1.5 bg-border" aria-hidden="true">
                <span className="absolute inset-y-0 left-0 bg-[#1b1814]/30" style={{ width: `${d.a}%` }} />
                <span className="absolute inset-y-0 left-0 bg-primary transition-[width] duration-150" style={{ width: `${blend(d)}%` }} />
              </div>
            </div>
          ))}
        </dl>
        <p className="font-hand text-2xl text-primary mt-6 -rotate-1">A: {total('a')} → B: {total('b')}. Same product, better angle.</p>
        <p className="mt-2 text-xs text-muted-foreground">Illustrative scores on Adxura’s four scoring dimensions. Real scores come from your own ads.</p>
      </div>
    </div>
  );
}
