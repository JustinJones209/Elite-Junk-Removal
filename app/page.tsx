import { Hero } from "@/components/m7/Hero";
import { BeforeAfter } from "@/components/m7/BeforeAfter";
import { PricingBand } from "@/components/m7/Pricing";
import { ClosingCTA } from "@/components/m7/Bands";
import { ServicesPinned, WhatWeDo, MeetGusLean, GoogleReviews, AreaMap } from "@/components/m7/Streamline";
import { FAQList } from "@/components/m7/FAQList";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { FAQS, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import Link from "next/link";
import { Phone } from "lucide-react";

/*
 * Dec 10 streamline preview. 14 bands -> 9:
 * hero(photo) → before/after → cost slider → services (pinned photo) →
 * What We Do + hours (texture) → Gus + why us → Google review tile →
 * quote form + real-road map (pinned photo) → FAQ → closing CTA.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <BeforeAfter />
      <PricingBand />
      <ServicesPinned />
      <WhatWeDo />
      <MeetGusLean />
      <GoogleReviews />

      <section id="quote" className="pin on-dark" aria-labelledby="quote-h">
        <div className="pin-bg" aria-hidden="true"><img src="/photos/yard-after.png" alt="" loading="lazy" decoding="async" /></div>
        <div className="wrap pin-inner quote2">
          <div className="reveal">
            <h2 id="quote-h" className="display h-sec">Get Your Free Quote in Minutes</h2>
            <p className="lede mt-s">Tell us what you need gone and we&apos;ll get right back to you with an honest, upfront price. Prefer to talk? Call Gus.</p>
            <a className="btn btn-accent btn-lg mt-m" href={`tel:${PHONE_TEL}`}><Phone aria-hidden="true" /> {PHONE_DISPLAY}</a>
            <AreaMap />
          </div>
          <div className="reveal form-card lift">
            <QuoteForm variant="compact" />
            <p className="fine mt-s">Want to add a photo and a preferred date? <Link className="prose-link" href="/quote">Use the full quote page</Link>.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="band band-texture" aria-labelledby="faq-h">
        <div className="wrap faq2">
          <h2 id="faq-h" className="display h-sec reveal">Junk Removal Questions, Answered</h2>
          <div className="reveal"><FAQList faqs={FAQS.slice(0, 5)} /></div>
          <p className="mt-m"><Link className="btn btn-outline" href="/faq">See All FAQs</Link></p>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
