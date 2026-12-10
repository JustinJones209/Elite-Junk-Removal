import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, BUSINESS } from "@/lib/site";

/**
 * Dec 10 streamline preview: the visible headline is the H1, white text sits
 * mid-left on the photo, short subhead, two buttons, one price line.
 * Photo: Pexels #7464403 (RDNE Stock project). No motion on the LCP.
 */
export function Hero() {
  return (
    <section className="hero hero-v2" aria-labelledby="hero-h">
      <Image
        src="/photos/stock/hero-crew-loading.jpg"
        alt="Two-person crew lifting a couch into the back of a van for haul-away"
        width={2560}
        height={1707}
        priority
        fetchPriority="high"
        quality={60}
        sizes="100vw"
        className="hero-img"
      />
      <div className="wrap hero2-inner">
        <h1 id="hero-h" className="display h2-hero">Junk Removal in Tyler, TX</h1>
        <p className="hero2-slogan">{BUSINESS.slogan}</p>
        <p className="hero2-sub">Same-day service available. Free estimates, no obligation.</p>
        <div className="btn-row">
          <a className="btn btn-accent btn-lg" href={`tel:${PHONE_TEL}`}><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
          <Link className="btn btn-outline-light btn-lg" href="/#quote">Get a Free Quote</Link>
        </div>
        <p className="hero2-price">Single items from <strong>$50</strong> · Partial trailer loads from <strong>$175</strong> · <Link href="/#pricing" className="prose-link">See what your load costs</Link></p>
      </div>
    </section>
  );
}
