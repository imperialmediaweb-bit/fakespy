import { PublicLayout, MagneticLink } from '@/components/layout/PublicLayout';
import { SplitTest } from '@/components/public/SplitTest';
import { ArrowRight } from 'lucide-react';
import { Search, Sparkles, FolderOpen, Download, Shield, Zap, Star, Users } from 'lucide-react';

const features = [
  { icon: Search, title: 'Competitive Ad Intelligence', items: ['AI-inferred competitive analysis of your brand and market', 'Strengths, weaknesses, opportunities and messaging angles', 'Confidence level on every insight', 'Honestly labeled as AI analysis — never presented as scraped ads', 'Provider layer ready for Meta Ad Library and Google Ads Transparency integrations'] },
  { icon: Sparkles, title: 'AI Ad Generation', items: ['Facebook ad copy (headline, primary text, description, CTA)', 'Google Search ads (headlines, descriptions, sitelinks)', 'Video ad scripts with timestamped visuals and voice-over', 'Scroll-stopping hooks and calls to action', 'Full multi-platform campaign briefs', 'Copy any field with one click'] },
  { icon: Star, title: 'Ad Scoring & Variations', items: ['Score any ad on clarity, emotional impact, CTR potential and conversion strength', 'Concrete improvement suggestions', 'Five rewrite styles: short, emotional, direct response, premium, urgency', 'Every variation saved to the project history'] },
  { icon: Users, title: 'Audience Builder', items: ['Ideal customer avatar per project', 'Pain points, desires, objections and buying triggers', 'Demographics and interest lists ready for ad targeting', 'Multiple saved profiles per project'] },
  { icon: FolderOpen, title: 'Project & Client Management', items: ['Organize work by brand or client', 'Agency dashboard groups projects by client', 'Analyses, ads, scores and audiences stored per project', 'Full audit trail of important actions'] },
  { icon: Download, title: 'Export & Reports', items: ['One-click JSON export of a complete project (analyses, ads, scores, variations, audiences)', 'Export history per account', 'Usage tracked against plan limits'] },
  { icon: Shield, title: 'Security & Billing', items: ['JWT access + hashed refresh tokens', 'bcrypt password hashing', 'AES-256-GCM encryption for stored provider keys', 'Rate limiting on every API route', 'Stripe subscriptions with signed, idempotent webhooks'] },
  { icon: Zap, title: 'Built for Operators', items: ['Configure OpenAI, Anthropic or Gemini keys from the admin panel — no redeploy', 'Stripe, PayPal, Razorpay, Paddle and LemonSqueezy credential slots', 'SMTP, SendGrid or Mailgun for email', 'PostgreSQL + Prisma, Redis, Docker-ready'] },
];

export default function FeaturesPage() {
  return (
    <PublicLayout>
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-20" aria-labelledby="features-title">
        <h1 id="features-title" className="text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-semibold max-w-[16ch]">Don’t take our word for it. <span className="italic font-normal">Split-test it.</span></h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-[52ch]">On the left, the kind of ad most feeds are full of. On the right, the rewrite. Drag between them and watch the score move.</p>
        <div className="mt-12"><SplitTest /></div>
      </section>

      <section className="border-t border-foreground/80" aria-labelledby="all-features">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 id="all-features" data-reveal className="text-[clamp(2rem,4vw,3.2rem)] leading-none font-semibold mb-12">Everything in the box</h2>
          <div className="divide-y divide-border border-y border-border">
            {features.map(f => (
              <section key={f.title} aria-labelledby={`feat-${f.title}`} className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-4 md:gap-12 py-9">
                <div className="flex items-start gap-3">
                  <f.icon className="h-6 w-6 mt-1 text-primary shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <h3 id={`feat-${f.title}`} className="text-2xl leading-tight font-semibold">{f.title}</h3>
                </div>
                <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 list-none p-0 m-0">
                  {f.items.map(item => <li key={item} className="text-[15px] leading-relaxed pl-4 relative before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-primary">{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <MagneticLink to="/register" className="text-lg px-7 py-3.5">Try it on your brand <ArrowRight className="h-5 w-5" aria-hidden="true" /></MagneticLink>
            <p className="text-muted-foreground">Free plan, no card.</p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
