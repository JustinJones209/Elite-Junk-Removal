import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL, BUSINESS } from "@/lib/site";

/**
 * Real-photo hero (Dec 10 preview): the crew and their wrapped dump trailer,
 * art-directed. Phones get a portrait crop with open sky behind the headline,
 * larger screens get a wide crop with the headline over the open field.
 * The photo is absolutely positioned inside the hero (not fixed/parallax), so
 * it stays rock-steady while scrolling on iPhone. No motion on the LCP image.
 */
const D = "/photos/hero/hero-desktop";
const M = "/photos/hero/hero-mobile";
const dSet = (ext: string) => `${D}-1024.${ext} 1024w, ${D}-1600.${ext} 1600w, ${D}-2400.${ext} 2400w`;
const mSet = (ext: string) => `${M}-520.${ext} 520w, ${M}-780.${ext} 780w, ${M}-1170.${ext} 1170w`;

export function Hero() {
  return (
    <section className="hero hero-v2 hero-real" aria-labelledby="hero-h">
      <link rel="preload" as="image" type="image/avif" media="(max-width: 639px)" imageSrcSet={mSet("avif")} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" type="image/avif" media="(min-width: 640px)" imageSrcSet={dSet("avif")} imageSizes="100vw" fetchPriority="high" />
      <picture>
        <source media="(max-width: 639px)" type="image/avif" srcSet={mSet("avif")} sizes="100vw" />
        <source media="(max-width: 639px)" type="image/webp" srcSet={mSet("webp")} sizes="100vw" />
        <source media="(max-width: 639px)" type="image/jpeg" srcSet={mSet("jpg")} sizes="100vw" />
        <source type="image/avif" srcSet={dSet("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={dSet("webp")} sizes="100vw" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${D}-1600.jpg`}
          srcSet={dSet("jpg")}
          sizes="100vw"
          width={2400}
          height={1350}
          alt="The Call Me Gone Junk Removal crew standing beside their black and gold dump trailer"
          fetchPriority="high"
          decoding="async"
          className="hero-img"
        />
      </picture>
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
