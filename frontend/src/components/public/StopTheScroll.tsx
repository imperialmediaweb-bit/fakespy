import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '@/lib/motion';
import { MagneticLink } from '@/components/layout/PublicLayout';

/* Generic copy most feeds are full of. Deliberately forgettable. */
const DULL = [
  { brand: 'Northline Co.', text: 'Quality products at great prices. Shop our full range today.' },
  { brand: 'Brightway', text: 'We help businesses grow. Contact us to learn more about our solutions.' },
  { brand: 'Urban Basics', text: 'New collection out now! Check it out before it’s gone.' },
  { brand: 'ProServ Group', text: 'The #1 choice for all your service needs. Trusted by many.' },
  { brand: 'Lumen Store', text: 'Limited time offer. Don’t miss out on amazing deals!' },
  { brand: 'Vertex Digital', text: 'Innovative solutions for a better tomorrow. Learn more.' },
];

/* The anatomy of the stopping ad. Metric names are the four Adxura scoring dimensions. */
const ANATOMY = [
  { part: 'Hook', metric: 'Emotional impact', score: 92, note: 'names the room you’re already sitting in', side: 'left', top: '4%' },
  { part: 'Body copy', metric: 'Clarity', score: 88, note: 'three numbers, zero fluff', side: 'right', top: '20%' },
  { part: 'Call to action', metric: 'CTR potential', score: 84, note: 'low-risk ask: a free week', side: 'left', top: '40%' },
  { part: 'Audience', metric: 'Conversion strength', score: 90, note: 'busy 25–40s who quit the gym', side: 'right', top: '62%' },
] as const;

function DullAd({ brand, text }: { brand: string; text: string }) {
  return (
    <div className="rounded-md bg-[#e4ded3] p-3 text-[#6b6458]" aria-hidden="true">
      <div className="flex items-center gap-2 mb-2">
        <span className="h-6 w-6 rounded-full bg-[#cfc7b9]" />
        <span className="text-[12px] font-semibold">{brand}</span>
        <span className="text-[10px] ml-auto">Sponsored</span>
      </div>
      <p className="text-[12px] leading-snug mb-2">{text}</p>
      <div className="h-24 rounded-sm bg-[#d4ccbe]" />
      <div className="mt-2 flex justify-between items-center text-[11px]"><span>Learn more</span><span className="h-5 w-16 rounded-sm bg-[#cfc7b9]" /></div>
    </div>
  );
}

export function StrongAd({ id }: { id?: string }) {
  return (
    <article id={id} className="rounded-md bg-[#fffaf1] p-3 text-[#1b1814] ring-2 ring-primary shadow-[0_18px_40px_-16px_rgb(194_56_26/0.55)]" aria-label="Example ad for a fictional home-fitness app">
      <div className="flex items-center gap-2 mb-2">
        <span className="h-6 w-6 rounded-full bg-[#1b1814] text-[#fffaf1] grid place-items-center text-[11px] font-bold">H</span>
        <span className="text-[12px] font-semibold">Homefit</span>
        <span className="text-[10px] text-[#6b6458] ml-auto">Sponsored</span>
      </div>
      <p data-part="Hook" className="font-display text-[19px] leading-[1.1] font-semibold mb-1.5">Your living room is a 20‑minute gym.</p>
      <p data-part="Body copy" className="text-[12px] leading-snug mb-2 text-[#3d3730]">No commute. No membership. 3 moves, 20 minutes, a plan that adapts to your week.</p>
      <div className="relative h-24 rounded-sm bg-primary overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 120 60" className="absolute right-3 bottom-2 h-[70%] text-[#fffaf1] -rotate-12">
          <rect x="14" y="14" width="12" height="32" rx="3" fill="currentColor" />
          <rect x="27" y="20" width="8" height="20" rx="2" fill="currentColor" />
          <rect x="35" y="27" width="50" height="6" rx="3" fill="currentColor" />
          <rect x="85" y="20" width="8" height="20" rx="2" fill="currentColor" />
          <rect x="94" y="14" width="12" height="32" rx="3" fill="currentColor" />
        </svg>
        <p className="absolute left-3 top-2.5 font-display text-[#fffaf1] text-[28px] leading-none font-bold">20<span className="text-[13px] align-top ml-0.5">min</span></p>
      </div>
      <div className="mt-2 flex justify-between items-center">
        <span data-part="Audience" className="text-[11px] text-[#574f44]">For people who quit the gym</span>
        <span data-part="Call to action" className="text-[11px] font-semibold bg-[#1b1814] text-[#fffaf1] px-2.5 py-1 rounded-sm">Start 7-day trial</span>
      </div>
    </article>
  );
}

export function StopTheScroll() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const strip = root.current!.querySelector<HTMLElement>('[data-strip]')!;
      const frame = root.current!.querySelector<HTMLElement>('[data-frame]')!;
      const travel = () => Math.max(0, strip.offsetHeight - frame.clientHeight);

      const build = (tl: gsap.core.Timeline) => {
        tl.from(strip, { y: () => travel(), ease: 'power3.inOut', duration: 3 })
          .fromTo(strip, { filter: 'blur(0px)' }, { filter: 'blur(3px)', duration: 0.9, ease: 'power1.in', yoyo: true, repeat: 1 }, 0.6)
          .from('[data-strong]', { scale: 0.9, filter: 'saturate(0.1)', duration: 0.5, ease: 'back.out(3)' }, '-=0.45')
          .from('[data-ring]', { strokeDashoffset: 1200, duration: 0.9, ease: 'expo.out' }, '<0.15')
          .from('[data-verdict]', { opacity: 0, y: 14, duration: 0.6, ease: 'expo.out' }, '<')
          .from('[data-verdict-line]', { strokeDashoffset: 260, duration: 0.8, ease: 'expo.out' }, '<0.1')
          .from('[data-anatomy]', { opacity: 0, x: (_i, el: HTMLElement) => (el.dataset.side === 'left' ? -30 : 30), stagger: 0.35, duration: 0.7, ease: 'expo.out' })
          .from('[data-bar]', { scaleX: 0, stagger: 0.35, duration: 0.8, ease: 'expo.out' }, '<');
        root.current!.querySelectorAll<HTMLElement>('[data-score]').forEach((el, i) => {
          const end = Number(el.dataset.score); const o = { v: 0 };
          tl.to(o, { v: end, duration: 0.8, ease: 'expo.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 3.6 + i * 0.35);
        });
      };

      mm.add('(min-width: 960px)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: '+=230%', pin: true, scrub: 0.6, anticipatePin: 1 } });
        build(tl);
      });
      mm.add('(max-width: 959px)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 85%', end: 'bottom 40%', scrub: 0.6 } });
        build(tl);
      });
    }, root);
    return () => { ctx.revert(); mm.revert(); };
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden" aria-labelledby="hero-title">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100svh-4rem)] grid lg:grid-cols-[1fr_minmax(0,1.05fr)] gap-10 lg:gap-6 items-center py-12 lg:py-0">
        <div className="max-w-[34rem]">
          <h1 id="hero-title" className="text-[clamp(2.7rem,6.4vw,5.4rem)] leading-[0.95] font-semibold">
            Most ads get <span className="italic font-normal">scrolled past.</span> Yours won’t.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-[40ch]">
            Read the competition. Write the ad that breaks the pattern. Score it before you spend.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <MagneticLink to="/register" className="text-lg px-7 py-3.5">Write my first ad <ArrowRight className="h-5 w-5" aria-hidden="true" /></MagneticLink>
            <Link to="/features" className="text-[15px] font-medium underline decoration-foreground/30 hover:decoration-primary">See it split-test an ad</Link>
          </div>
          <p className="mt-5 text-sm text-muted-foreground">Free plan. No card.</p>
          <p className="hidden lg:block mt-14 font-hand text-2xl text-primary -rotate-2" aria-hidden="true">scroll — watch the feed ↓</p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:h-[min(640px,calc(100svh-6rem))]">
          {/* The feed */}
          <div data-frame className="relative mx-auto w-[min(100%,300px)] h-[520px] lg:h-full max-h-[640px] rounded-[30px] border-[7px] border-[#1b1814] bg-[#f6f1e8] overflow-hidden shadow-[0_30px_60px_-30px_rgb(27_24_20/0.6)]">
            <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#f6f1e8] to-transparent z-10 pointer-events-none" aria-hidden="true" />
            <div data-strip className="absolute inset-x-0 bottom-0 px-2.5 pb-3 space-y-3 will-change-transform">
              {DULL.map(d => <DullAd key={d.brand} {...d} />)}
              <div data-strong className="relative">
                <StrongAd />
                <svg viewBox="0 0 300 330" preserveAspectRatio="none" className="absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none text-primary" aria-hidden="true">
                  <path data-ring d="M150 8 C 255 4, 296 40, 293 160 C 290 285, 250 324, 150 322 C 45 320, 6 290, 8 165 C 10 50, 50 12, 168 14" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1200" strokeDashoffset="0" />
                </svg>
              </div>
            </div>
          </div>

          {/* Verdict, written in the margin */}
          <div data-verdict className="mt-5 lg:mt-0 lg:absolute lg:-left-6 xl:-left-14 lg:bottom-14 max-w-[11rem] text-center lg:text-left mx-auto">
            <p className="font-hand text-[24px] lg:text-[22px] leading-[1.05] text-primary -rotate-3">That’s what stops the thumb. Adxura writes it for you.</p>
            <svg viewBox="0 0 260 14" className="h-3 w-44 text-primary mx-auto lg:mx-0" aria-hidden="true">
              <path data-verdict-line d="M2 9 C 60 2, 140 13, 258 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="260" strokeDashoffset="0" />
            </svg>
          </div>

          {/* Anatomy: the ad, taken apart */}
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:block lg:mt-0 list-none p-0 m-0" aria-label="Example scores for this ad">
            {ANATOMY.map(a => (
              <li key={a.part} data-anatomy data-side={a.side}
                className={`cutout relative p-3 lg:absolute lg:top-[var(--t)] lg:w-[11.5rem] ${a.side === 'left' ? 'lg:-left-4 xl:-left-14' : 'lg:-right-2 xl:-right-10'}`}
                style={{ '--t': a.top } as React.CSSProperties}>
                <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-4deg]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">{a.part}</p>
                <p className="flex items-baseline justify-between gap-2 mt-0.5">
                  <span className="text-[13px]">{a.metric}</span>
                  <span className="font-display text-2xl font-semibold tabular-nums text-primary" data-score={a.score}>{a.score}</span>
                </p>
                <span className="block h-1 mt-1 bg-border overflow-hidden" aria-hidden="true">
                  <span data-bar className="block h-full bg-primary origin-left" style={{ width: `${a.score}%` }} />
                </span>
                <p className="font-hand text-[17px] leading-tight mt-1.5 text-foreground/80">{a.note}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 lg:absolute lg:-bottom-7 lg:left-0 lg:right-0 text-center text-xs text-muted-foreground">Example ad for a fictional brand. Scores are illustrative.</p>
        </div>
      </div>
    </section>
  );
}
