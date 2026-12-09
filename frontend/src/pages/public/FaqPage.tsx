import { Link } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { FAQS, faqJsonLd } from '@/lib/faqs';
import { useSeo, PUBLIC_ROUTE_SEO } from '@/lib/seo';

export default function FaqPage() {
  useSeo({ ...PUBLIC_ROUTE_SEO['/faq'], canonical: '/faq', jsonLd: faqJsonLd(FAQS) });

  return (
    <PublicLayout>
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-24">
        <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95] font-semibold mb-12">Frequently asked questions</h1>
        <div className="border-t border-foreground/80">
          {FAQS.map(f => (
            <details key={f.q} className="group border-b border-border">
              <summary className="cursor-pointer list-none py-5 flex items-start justify-between gap-6">
                <h2 className="text-xl font-semibold leading-snug">{f.q}</h2>
                <span className="mt-1 text-2xl leading-none text-primary transition-transform duration-300 group-open:rotate-45 shrink-0" aria-hidden="true">+</span>
              </summary>
              <p className="pb-6 text-[16px] text-muted-foreground leading-relaxed max-w-[65ch]">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-10 text-[15px]">Still stuck? <Link to="/contact" className="font-semibold text-primary hover:underline">Ask us directly →</Link></p>
      </div>
    </PublicLayout>
  );
}
