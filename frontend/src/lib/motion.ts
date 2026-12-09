import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smooth scrolling for the public site, wired into ScrollTrigger. Off for reduced motion. */
export function useLenis() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(2, -10 * t) });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
}

/** Marks <html> so the browser chrome (scrollbar, overscroll) matches the paper world. */
export function usePaperRoot() {
  useEffect(() => {
    const el = document.documentElement;
    el.classList.add('paper-root');
    return () => el.classList.remove('paper-root');
  }, []);
}

/** Headings and blocks marked [data-reveal] wipe in once, from an already-readable default. */
export function useReveal(root: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => {
        gsap.from(el, {
          clipPath: 'inset(0 0 100% 0)', y: 24, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Cut-outs fly in from scattered positions and land on the board as the section scrolls in. */
export function useFlyIn(root: React.RefObject<HTMLElement | null>, selector = '[data-fly]') {
  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(selector).forEach((el, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.from(el, {
          x: dir * gsap.utils.random(120, 260), y: gsap.utils.random(120, 260), rotate: dir * gsap.utils.random(14, 28), scale: 0.86, opacity: 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 110%', end: 'top 62%', scrub: 0.8 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [root, selector]);
}

