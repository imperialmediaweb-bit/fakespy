import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { useSeo, PUBLIC_ROUTE_SEO } from '@/lib/seo';
import { Check } from 'lucide-react';

const plans = [
  { name: 'Free', price: 0, features: ['3 analyses / month', '10 generations / month', '3 projects', '5 exports / month', 'All 6 ad types', 'Ad scoring & variations'], cta: 'Get Started', highlighted: false },
  { name: 'Pro', price: 29, features: ['30 analyses / month', '100 generations / month', '25 projects', '50 exports / month', 'All 6 ad types', 'Ad scoring & variations', 'Audience profiles', 'Priority support'], cta: 'Start Pro', highlighted: true },
  { name: 'Agency', price: 99, features: ['200 analyses / month', '1,000 generations / month', 'Unlimited projects', '500 exports / month', 'Agency dashboard (clients grouped by brand)', 'Everything in Pro', 'Dedicated support'], cta: 'Start Agency', highlighted: false },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Adxura',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: plans.map(p => ({ '@type': 'Offer', name: `${p.name} plan`, price: p.price, priceCurrency: 'USD', category: 'subscription' })),
};

export default function PricingPage() {
  useSeo({ ...PUBLIC_ROUTE_SEO['/pricing'], canonical: '/pricing', jsonLd });

  return (
    <PublicLayout>
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24">
        <h1 className="text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-semibold max-w-[15ch]">Cheaper than one ad that flops.</h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-[50ch]">Start free. Upgrade when the quota gets in your way. Cancel anytime.</p>
        <div className="mt-14 grid md:grid-cols-3 gap-8 md:gap-6 items-start">
          {plans.map((p, i) => (
            <section key={p.name} aria-labelledby={`plan-${p.name}`}
              className={`relative p-7 sm:p-8 flex flex-col ${p.highlighted ? 'bg-[#1b1814] text-[#f2ece0] md:-translate-y-4 shadow-[0_30px_50px_-30px_rgb(27_24_20/0.8)]' : `cutout ${i ? 'md:rotate-[0.8deg]' : 'md:rotate-[-0.8deg]'}`}`}>
              {!p.highlighted && <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" aria-hidden="true" />}
              {p.highlighted && <p className="font-hand text-2xl text-[#ff8a63] absolute -top-6 right-6 rotate-[4deg]">most teams pick this</p>}
              <h2 id={`plan-${p.name}`} className="text-2xl font-semibold">{p.name}</h2>
              <p className="mt-3"><span className="font-display text-6xl font-semibold">${p.price}</span><span className={p.highlighted ? 'text-[#f2ece0]/65' : 'text-muted-foreground'}> /month</span></p>
              <ul className={`mt-6 pt-6 border-t border-dashed space-y-2.5 list-none p-0 flex-1 ${p.highlighted ? 'border-[#f2ece0]/30' : 'border-foreground/30'}`}>
                {p.features.map(f => <li key={f} className="flex gap-2.5 text-[15px]"><Check className={`h-4 w-4 mt-1 shrink-0 ${p.highlighted ? 'text-[#ff8a63]' : 'text-primary'}`} aria-hidden="true" />{f}</li>)}
              </ul>
              <Link to="/register" className={`mt-8 inline-flex justify-center py-3 font-semibold rounded-[3px] transition-colors ${p.highlighted ? 'bg-primary text-primary-foreground hover:bg-[#d8461f]' : 'border border-foreground hover:bg-foreground hover:text-background'}`}>{p.cta}</Link>
            </section>
          ))}
        </div>
        <p className="mt-12 text-[15px] text-muted-foreground max-w-[70ch]">Generation credits are also used by ad scoring, audience profiles and ad variations. Quotas reset monthly. Payments are processed securely by Stripe.</p>
      </div>
    </PublicLayout>
  );
}
