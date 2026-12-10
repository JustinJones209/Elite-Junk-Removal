import Image from "next/image";
import Link from "next/link";
import { Phone, Check, ArrowRight, MapPin } from "lucide-react";
import { BUSINESS, PHONE_DISPLAY, PHONE_TEL, PROCESS_STEPS, SERVICES, GOOGLE_REVIEW_URL, SOCIALS, SERVICE_REGION } from "@/lib/site";
import { WHY_US } from "@/lib/m7-content";
import { IMAGES } from "@/lib/images";
import { CITY_PAGES } from "@/lib/cities";

/**
 * Dec 10 streamline preview. Sections below replace eight separate home bands
 * (Services cards, Urgency, Why Us, Process, What We Take, Reviews, Service Area,
 * Closing) with five calmer ones. Copy is the client's existing wording.
 */

/** Photo pinned behind the section. The image is position:fixed inside a
 *  clip-path:inset(0) box, so it stays rock-steady on iPhone (no
 *  background-attachment:fixed, no JS parallax). */
function PinnedPhoto({ src, alt = "", pos = "50% 50%" }: { src: string; alt?: string; pos?: string }) {
  return (
    <div className="pin-bg" aria-hidden={alt ? undefined : true}>
      <Image src={src} alt={alt} fill sizes="100vw" quality={60} style={{ objectFit: "cover", objectPosition: pos }} />
    </div>
  );
}

export function ServicesPinned() {
  const href = (t: string) => `/quote?service=${encodeURIComponent(t)}`;
  return (
    <section id="services" className="pin on-dark" aria-labelledby="svc-h">
      <PinnedPhoto src="/photos/stock/haul-off-mover.jpg" pos="50% 40%" />
      <div className="wrap pin-inner">
        <div className="sec-head reveal">
          <h2 id="svc-h" className="display h-sec">Junk Removal for Every Job</h2>
          <p className="lede">From a single couch to a whole-home cleanout, we handle it all, responsibly and without the heavy lifting on your end.</p>
        </div>
        <ul className="svc-list">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="reveal">
                <Link className="svc-row lift" href={href(s.title)}>
                  <span className="ic"><Icon aria-hidden="true" /></span>
                  <span className="tx"><strong>{s.title}</strong><span>{s.description}</span></span>
                  <ArrowRight className="go" aria-hidden="true" />
                  <span className="sr-only">Get a price for {s.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="band band-texture" aria-labelledby="wwd-h">
      <div className="wrap wwd">
        <div className="reveal">
          <h2 id="wwd-h" className="display h-sec">What We Do</h2>
          <p className="lede mt-s">You call, we give you an honest price, we haul it all, and it&apos;s gone. Call early and there&apos;s a good chance we can be there the same day.</p>
          <ol className="wwd-steps">
            {PROCESS_STEPS.map((s) => (
              <li key={s.title}><strong>{s.title}.</strong> {s.description}</li>
            ))}
          </ol>
          <div className="btn-row mt-m">
            <a className="btn btn-accent btn-lg" href={`tel:${PHONE_TEL}`}><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
            <Link className="btn btn-outline btn-lg" href="/quote">Get a Free Quote</Link>
          </div>
        </div>
        <div className="wwd-side reveal">
          <figure className="trailer lift">
            <Image src="/photos/trailer.png" alt="Call Me Gone Junk Removal dump trailer with the phone number on the side" width={1282} height={449} sizes="(min-width:1024px) 520px, 100vw" />
          </figure>
          <div className="hours-card lift">
            <h3 className="display">Hours</h3>
            <dl>
              <dt>Mon–Fri</dt><dd>7am–6pm</dd>
              <dt>Saturday</dt><dd>8am–4pm</dd>
              <dt>Sunday</dt><dd>Closed</dd>
            </dl>
            <p className="status" data-hours-status hidden><span className="dot" aria-hidden="true" /> <span data-hours-text /></p>
            <p className="fine">Same-day and emergency service may carry an added fee.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MeetGusLean() {
  return (
    <section id="about" className="band band-white" aria-labelledby="gus-h">
      <div className="wrap gus2">
        <div className="gus2-photo reveal lift">
          <Image src={IMAGES.founder.src} alt={IMAGES.founder.alt} width={IMAGES.founder.width} height={IMAGES.founder.height} sizes="(min-width:1024px) 420px, 100vw" />
        </div>
        <div className="reveal">
          <h2 id="gus-h" className="display h-sec">Meet Gus Morales</h2>
          <p className="lede mt-s">Gus runs sales and day-to-day operations for Call Me Gone Junk Removal. He&apos;s usually the voice you&apos;ll hear when you call, and the one making sure every job gets done right.</p>
          <ul className="gus2-why">
            {WHY_US.map((w) => (
              <li key={w.key}><Check aria-hidden="true" /> <span><strong>{w.title}.</strong> {w.description}</span></li>
            ))}
          </ul>
          <div className="btn-row mt-m">
            <a className="btn btn-ink btn-lg" href={`tel:${PHONE_TEL}`}><Phone aria-hidden="true" /> Call Gus</a>
            <Link className="btn btn-outline btn-lg" href="/quote">Get Your Free Quote</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Google-style review tiles. No reviews are invented: until the Google
 *  Business Profile is live and real reviews exist, one tile asks for the
 *  first review. Real reviews (when wired) render in the same tile style. */
export function GoogleReviews() {
  const hasGoogle = !GOOGLE_REVIEW_URL.includes("REPLACE-ME");
  return (
    <section id="reviews" className="band-sm band-muted" aria-labelledby="rev-h">
      <div className="wrap rev2 reveal">
        <div>
          <h2 id="rev-h" className="display h-sec">Hired Us? Tell East Texas How We Did.</h2>
          <p className="lede mt-s">Reviews from real customers help other folks in Tyler find an honest crew.</p>
        </div>
        <div className="g-tile lift">
          <div className="g-top"><GoogleG /> <span className="g-word"><span style={{ color: "#4285F4" }}>G</span><span style={{ color: "#EA4335" }}>o</span><span style={{ color: "#FBBC05" }}>o</span><span style={{ color: "#4285F4" }}>g</span><span style={{ color: "#34A853" }}>l</span><span style={{ color: "#EA4335" }}>e</span> Reviews</span></div>
          <p className="g-copy">Worked with {BUSINESS.manager.split(" ")[0]} and the crew? Leave a review on Google.</p>
          {hasGoogle ? (
            <a className="btn g-btn" href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">Write a Google Review</a>
          ) : (
            <a className="btn g-btn" href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer">See Us on Facebook</a>
          )}
        </div>
      </div>
    </section>
  );
}

export function AreaMap() {
  return (
    <div className="map-card lift">
      <iframe
        title="Map of Tyler, Texas and the surrounding East Texas towns Call Me Gone serves"
        src="https://www.google.com/maps?q=Tyler,+TX&z=9&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="map-cities">
        <p><MapPin aria-hidden="true" /> Based in Tyler. Serving:</p>
        <ul>
          {CITY_PAGES.map((c) => (
            <li key={c.slug}><Link href={`/service-areas/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
        <p className="fine">…{SERVICE_REGION}. <Link className="prose-link" href="/service-areas">All service areas</Link></p>
      </div>
    </div>
  );
}
