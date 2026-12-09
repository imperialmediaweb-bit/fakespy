import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/motion';

/* Hooks of the kind Adxura writes. Example lines for fictional brands. */
const HOOKS = [
  'Your living room is a 20‑minute gym.',
  'The 6 a.m. coffee that tastes like 10 a.m.',
  'Invoices paid in 9 days, not 47.',
  'Sleep like the phone is in another room.',
  'Your dog’s food, minus the mystery.',
  'Meal prep for people who hate meal prep.',
];

/** Two oversized rows of hooks running opposite ways; scroll speed pushes them faster. */
export function HookMarquee() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]');
      const tweens = rows.map((row, i) =>
        gsap.fromTo(row, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }));
      let settle: gsap.core.Tween | null = null;
      ScrollTrigger.create({
        trigger: root.current, start: 'top bottom', end: 'bottom top',
        onUpdate: self => {
          const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(self.getVelocity()) / 350);
          tweens.forEach(t => t.timeScale(boost * (self.direction < 0 ? -1 : 1)));
          settle?.kill();
          settle = gsap.to({}, { duration: 0.35, onComplete: () => tweens.forEach(t => gsap.to(t, { timeScale: self.direction < 0 ? -1 : 1, duration: 0.8 })) });
        },
      });
      gsap.from('[data-row]', { opacity: 0, y: 40, stagger: 0.15, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  const row = (dark: boolean) => (
    <div data-row className="flex w-max will-change-transform">
      {[0, 1].map(copy => (
        <ul key={copy} className="flex shrink-0 list-none p-0 m-0" aria-hidden={copy === 1 || undefined}>
          {HOOKS.map(h => (
            <li key={h} className={`font-display font-semibold whitespace-nowrap text-[clamp(2.4rem,7vw,6rem)] leading-none px-6 sm:px-10 flex items-center gap-6 sm:gap-10 ${dark ? 'text-[#f2ece0]' : 'text-transparent [-webkit-text-stroke:1.5px_#f2ece0]'}`}>
              {h}<span className="h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-primary shrink-0" aria-hidden="true" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <section ref={root} className="bg-[#1b1814] py-16 sm:py-24 overflow-hidden space-y-4 sm:space-y-6" aria-label="Example hooks Adxura writes">
      {row(true)}
      {row(false)}
      <p className="font-hand text-2xl text-[#ff8a63] text-center pt-6 -rotate-1">hooks it wrote. none of them say “quality products”.</p>
    </section>
  );
}

/** A marker-tip cursor: an ink dot that swells into a red ring over anything clickable. Mouse only. */
export function MarkerCursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches || !dot.current) return;
    const el = dot.current;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (el.style.display !== 'block') { gsap.set(el, { x: e.clientX, y: e.clientY }); el.style.display = 'block'; }
      xTo(e.clientX); yTo(e.clientY);
      const hot = (e.target as HTMLElement | null)?.closest('a, button, [role="slider"], summary, input, textarea');
      el.dataset.hot = hot ? '1' : '';
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div ref={dot} aria-hidden="true"
      className="hidden fixed left-0 top-0 z-[100] pointer-events-none -ml-[7px] -mt-[7px] h-[14px] w-[14px] rounded-full bg-[#1b1814] mix-blend-multiply transition-[background-color,border-color,width,height,margin] duration-200 data-[hot=1]:h-11 data-[hot=1]:w-11 data-[hot=1]:-ml-[22px] data-[hot=1]:-mt-[22px] data-[hot=1]:bg-transparent data-[hot=1]:border-2 data-[hot=1]:border-primary" />
  );
}
