import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PublicLayout, MagneticLink } from '@/components/layout/PublicLayout';
import { useRef } from 'react';
import { StopTheScroll } from '@/components/public/StopTheScroll';
import { HookMarquee } from '@/components/public/effects';
import { useFlyIn } from '@/lib/motion';
import { FAQS, HOMEPAGE_FAQ_COUNT } from '@/lib/faqs';

const flow = [
  { verb: 'Brief it.', desc: 'Brand, niche, competitors.' },
  { verb: 'Read the market.', desc: 'Angles your niche overuses.' },
  { verb: 'Write the ads.', desc: 'Six formats, one click each.' },
  { verb: 'Score, vary, ship.', desc: 'Score it, vary it, export it.' },
];

const plans = [
  { name: 'Free', price: '$0', features: ['3 analyses / month', '10 generations / month', '3 projects', '5 exports / month'], cta: 'Start free', highlighted: false },
  { name: 'Pro', price: '$29', features: ['30 analyses / month', '100 generations / month', '25 projects', '50 exports / month', 'Priority support'], cta: 'Start Pro', highlighted: true },
  { name: 'Agency', price: '$99', features: ['200 analyses / month', '1,000 generations / month', 'Unlimited projects', '500 exports / month', 'Agency dashboard'], cta: 'Start Agency', highlighted: false },
];


// Early-user feedback. Names abbreviated at the users' request.
const testimonials = [
  { name: 'Maria D.', role: 'E-commerce marketer', text: 'I used to spend 3–4 hours researching competitor ads manually. With Adxura, I get strategic insights and ready-to-use ad copy in under 10 minutes. The analysis quality genuinely surprised me.' },
  { name: 'Alex P.', role: 'Agency founder', text: 'We manage 12 client accounts. Adxura lets us run competitive analyses and generate ad variations for each client without context-switching between tools.' },
  { name: 'James T.', role: 'Startup growth lead', text: 'The honest labeling of AI-inferred vs. verified data is refreshing. Adxura is upfront about what it knows and what it infers. That builds trust.' },
];

/* ── Specimens: tiny, real-looking examples of each output, clipped into the swipe file ── */
function AngleSpecimen() {
  return (
    <div className="text-[13px] space-y-1.5" aria-hidden="true">
      <p className="text-[11px] text-muted-foreground">Overused in your niche</p>
      <p className="line-through decoration-primary decoration-2">“Transform your body”</p>
      <p className="line-through decoration-primary decoration-2">“Limited time offer”</p>
      <p className="text-[11px] text-muted-foreground pt-1">Open angle · confidence: medium</p>
      <p className="font-semibold">Time-poor parents, 20 minutes, no commute</p>
    </div>
  );
}
function FbSpecimen() {
  return (
    <div className="border border-border bg-background/60 p-3 text-[13px]" aria-hidden="true">
      <p className="text-[11px] text-muted-foreground mb-1">Primary text</p>
      <p>Tired of paying for a gym you visit twice a month? 20 minutes, your living room, a plan that adapts.</p>
      <p className="text-[11px] text-muted-foreground mt-2 mb-0.5">Headline</p>
      <p className="font-semibold">Your living room is a 20-minute gym</p>
    </div>
  );
}
function GoogleSpecimen() {
  return (
    <div className="border border-border bg-background/60 p-3 text-[13px] leading-snug" aria-hidden="true">
      <p className="text-[11px]"><span className="font-semibold">Ad</span> · homefit.app</p>
      <p className="text-[#1d4fa8] text-[15px] mt-0.5">20-Min Home Workouts | No Gym Needed | Try 7 Days Free</p>
      <p className="text-muted-foreground mt-0.5">Plans that adapt to your week. 3 moves, 20 minutes. Cancel anytime.</p>
    </div>
  );
}
function ScriptSpecimen() {
  return (
    <dl className="border border-border bg-background/60 p-3 text-[13px] grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5" aria-hidden="true">
      <dt className="font-mono text-[11px] text-primary pt-0.5">0:00</dt><dd>Close-up: running shoes by the sofa. VO: “The gym is 25 minutes away.”</dd>
      <dt className="font-mono text-[11px] text-primary pt-0.5">0:03</dt><dd>Cut to living room. VO: “This one isn’t.”</dd>
      <dt className="font-mono text-[11px] text-primary pt-0.5">0:06</dt><dd>Three moves, timer on screen.</dd>
    </dl>
  );
}
function ScoreSpecimen() {
  return (
    <ul className="space-y-1.5 list-none p-0 m-0 text-[12px]" aria-hidden="true">
      {[['Clarity', 88], ['Emotion', 92], ['CTR', 84], ['Conversion', 90]].map(([n, v]) => (
        <li key={n} className="grid grid-cols-[5.5rem_1fr_2rem] items-center gap-2"><span>{n}</span><span className="h-1 bg-border"><span className="block h-full bg-primary" style={{ width: `${v}%` }} /></span><span className="tabular-nums text-right">{v}</span></li>
      ))}
    </ul>
  );
}
function AudienceSpecimen() {
  return (
    <div className="text-[13px] space-y-1.5" aria-hidden="true">
      <p><span className="text-muted-foreground">Pain point · </span>paid for a gym, went 4 times</p>
      <p><span className="text-muted-foreground">Objection · </span>“home workouts don’t work for me”</p>
      <p><span className="text-muted-foreground">Trigger · </span>January, summer, a new baby</p>
    </div>
  );
}
function ExportSpecimen() {
  return (
    <pre className="bg-[#1b1814] text-[#efe7d8] p-3 text-[11.5px] leading-relaxed overflow-hidden font-mono" aria-hidden="true">{`{
  "project": "Homefit",
  "analyses": 1,
  "generations": 6,
  "variations": 5,
  "audiences": 1
}`}</pre>
  );
}

const swipe = [
  { title: 'Ad intelligence', desc: 'Strengths, gaps and angles in your niche.', note: 'labels what’s inferred vs. known', Specimen: AngleSpecimen, cls: 'lg:col-span-4 lg:rotate-[-1.2deg]' },
  { title: 'Facebook & Instagram ads', desc: 'Ready to paste into Ads Manager.', note: 'copy in one click', Specimen: FbSpecimen, cls: 'lg:col-span-5 lg:rotate-[0.8deg] lg:translate-y-8' },
  { title: 'Google Search ads', desc: 'Inside the character limits.', note: 'fits the limits', Specimen: GoogleSpecimen, cls: 'lg:col-span-3 lg:rotate-[1.6deg] lg:-translate-y-2' },
  { title: 'Video scripts & hooks', desc: 'Shot by shot, with voice-over.', note: 'the first 3 seconds matter', Specimen: ScriptSpecimen, cls: 'lg:col-span-5 lg:rotate-[-0.6deg]' },
  { title: 'Ad scoring & variations', desc: 'Four scores, then five rewrites.', note: 'score before you spend', Specimen: ScoreSpecimen, cls: 'lg:col-span-4 lg:rotate-[1deg] lg:translate-y-10' },
  { title: 'Audience builder', desc: 'Pains, objections, triggers.', note: 'who, and why now', Specimen: AudienceSpecimen, cls: 'lg:col-span-3 lg:rotate-[-1.8deg] lg:translate-y-3' },
  { title: 'Projects, clients, export', desc: 'By client. One JSON export.', note: 'agencies: grouped by client', Specimen: ExportSpecimen, cls: 'lg:col-span-4 lg:col-start-5 lg:rotate-[0.6deg] lg:translate-y-4' },
];

export default function HomePage() {
  const swipeRef = useRef<HTMLElement>(null);
  useFlyIn(swipeRef);
  return (
    <PublicLayout>
      <StopTheScroll />
      <HookMarquee />

      {/* The swipe file */}
      <section ref={swipeRef} className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24" aria-labelledby="swipe-title">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-end mb-14">
          <h2 id="swipe-title" data-reveal className="text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[1] font-semibold max-w-[14ch]">Everything it writes, clipped into one file.</h2>
          <p className="font-hand text-[26px] leading-tight text-primary max-w-[22ch] lg:justify-self-end -rotate-2">copywriters keep a swipe file. Adxura fills yours.</p>
        </div>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10 list-none p-0 m-0">
          {swipe.map(({ title, desc, note, Specimen, cls }) => (
            <li key={title} data-fly className={`cutout relative p-5 pt-6 transition-transform duration-500 ease-out hover:rotate-0 hover:-translate-y-1 ${cls}`}>
              <span className="tape -top-3 left-6 rotate-[-6deg]" aria-hidden="true" />
              <h3 className="text-[1.45rem] leading-tight font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] text-muted-foreground leading-relaxed max-w-[34ch]">{desc}</p>
              <div className="mt-4"><Specimen /></div>
              <p className="font-hand text-[21px] text-primary mt-3 -rotate-2" aria-hidden="true">— {note}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works, as one sentence */}
      <section className="border-y border-foreground/80 bg-card/40" aria-labelledby="flow-title">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <h2 id="flow-title" className="sr-only">How it works</h2>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 list-none p-0 m-0">
            {flow.map(s => (
              <li key={s.verb} data-reveal className="border-t-2 border-foreground pt-5">
                <p className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[1.02] font-semibold">{s.verb}</p>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed max-w-[32ch]">{s.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-14 text-lg">Brief to first ad: a few minutes. <Link to="/register" className="font-semibold text-primary underline decoration-primary/40 hover:decoration-primary">Try it on your own brand →</Link></p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-28" aria-labelledby="testi-title">
        <h2 id="testi-title" className="sr-only">What early users say</h2>
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-start">
          <figure data-reveal>
            <blockquote>
              <p className="font-display text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.15] italic font-normal">“{testimonials[0].text}”</p>
            </blockquote>
            <figcaption className="mt-6 text-[15px]"><span className="font-semibold">{testimonials[0].name}</span> <span className="text-muted-foreground">· {testimonials[0].role}</span></figcaption>
          </figure>
          <div className="space-y-8">
            {testimonials.slice(1).map((t, i) => (
              <figure key={t.name} className={`cutout relative p-5 ${i ? 'rotate-[1deg]' : 'rotate-[-1deg]'}`}>
                <span className="tape -top-3 right-8 rotate-[5deg]" aria-hidden="true" />
                <blockquote><p className="text-[15px] leading-relaxed">“{t.text}”</p></blockquote>
                <figcaption className="mt-3 text-sm"><span className="font-semibold">{t.name}</span> <span className="text-muted-foreground">· {t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="mt-10 text-xs text-muted-foreground">Feedback from beta users and early adopters.</p>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-[#1b1814] text-[#f2ece0]" aria-labelledby="pricing-title">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <h2 id="pricing-title" data-reveal className="text-[clamp(2.2rem,4.6vw,3.8rem)] leading-none font-semibold">Pricing that reads like a receipt.</h2>
            <Link to="/pricing" className="text-[15px] underline decoration-[#f2ece0]/40 hover:decoration-[#f2ece0]">Compare every plan detail</Link>
          </div>
          <div className="grid md:grid-cols-3 md:divide-x divide-[#f2ece0]/25 border-y border-[#f2ece0]/25">
            {plans.map(p => (
              <div key={p.name} className="relative py-8 md:px-8 first:md:pl-0 last:md:pr-0 border-b md:border-b-0 border-[#f2ece0]/25 last:border-b-0 flex flex-col">
                {p.highlighted && <p className="font-hand text-2xl text-[#ff8a63] absolute -top-5 md:left-8 rotate-[-4deg]">most teams pick this</p>}
                <h3 className="text-2xl font-semibold">{p.name}</h3>
                <p className="mt-3"><span className="font-display text-6xl font-semibold">{p.price}</span><span className="text-[#f2ece0]/65"> /month</span></p>
                <ul className="mt-6 space-y-2.5 list-none p-0 flex-1">
                  {p.features.map(f => <li key={f} className="flex gap-2.5 text-[15px]"><Check className="h-4 w-4 mt-1 shrink-0 text-[#ff8a63]" aria-hidden="true" />{f}</li>)}
                </ul>
                <Link to="/register" className={`mt-8 inline-flex justify-center py-3 font-semibold rounded-[3px] transition-colors ${p.highlighted ? 'bg-primary text-primary-foreground hover:bg-[#d8461f]' : 'border border-[#f2ece0]/50 hover:bg-[#f2ece0] hover:text-[#1b1814]'}`}>{p.cta}</Link>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#f2ece0]/65">No card for the free plan. Cancel paid plans anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-24" aria-labelledby="faq-title">
        <h2 id="faq-title" data-reveal className="text-[clamp(2rem,4vw,3.2rem)] leading-none font-semibold mb-10">Questions people ask first</h2>
        <div className="border-t border-foreground/80">
          {FAQS.slice(0, HOMEPAGE_FAQ_COUNT).map(faq => (
            <details key={faq.q} className="group border-b border-border">
              <summary className="cursor-pointer list-none py-5 flex items-start justify-between gap-6">
                <h3 className="text-xl font-semibold leading-snug">{faq.q}</h3>
                <span className="mt-1 text-2xl leading-none text-primary transition-transform duration-300 group-open:rotate-45 shrink-0" aria-hidden="true">+</span>
              </summary>
              <p className="pb-6 text-[16px] text-muted-foreground leading-relaxed max-w-[65ch]">{faq.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8"><Link to="/faq" className="font-semibold text-primary hover:underline">All questions →</Link></p>
      </section>

      {/* Final call */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-24" aria-labelledby="cta-title">
        <div className="relative cutout px-6 sm:px-12 py-16 sm:py-20">
          <span className="tape -top-3 left-10 rotate-[-5deg]" aria-hidden="true" />
          <span className="tape -top-3 right-10 rotate-[6deg]" aria-hidden="true" />
          <h2 id="cta-title" data-reveal className="text-[clamp(2.4rem,6vw,5rem)] leading-[0.95] font-semibold max-w-[16ch]">Your next ad shouldn’t be the one people scroll past.</h2>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticLink to="/register" className="text-lg px-8 py-4">Start free <ArrowRight className="h-5 w-5" aria-hidden="true" /></MagneticLink>
            <p className="text-muted-foreground">No credit card. 10 ad generations a month on the free plan.</p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
