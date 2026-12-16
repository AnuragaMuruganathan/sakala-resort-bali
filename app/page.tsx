import BeachClub from "@/components/BeachClub";
import DepthPhoto from "@/components/DepthPhoto";
import Evenings from "@/components/Evenings";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Motion from "@/components/Motion";
import Pic from "@/components/Pic";
import Stay from "@/components/Stay";
import { BOOK, DOINGS, NAV, OFFERS, PERKS, PINS, RITUALS, SITE, TABLES, WA } from "@/lib/data";

const X = { target: "_blank", rel: "noopener" } as const;

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />

        <section id="resort" className="sec resort">
          <div className="wrap resort-grid">
            <div className="resort-a frame reveal"><Pic n="sea" w={1400} h={1050} pos="50% 30%" alt="The resort, its beach and towers seen from the sea" sizes="(max-width:900px) 100vw, 60vw" /></div>
            <div className="resort-t">
              <h2 data-split>An independent beachfront resort, built around suites.</h2>
            </div>
            <dl className="facts">
              <div className="f1"><dt>Rooms and villas</dt><dd>247 + 14</dd></div>
              <div className="f2"><dt>Pools</dt><dd>3</dd></div>
              <div className="f3"><dt>Restaurants and bars</dt><dd>8</dd></div>
              <div className="f4"><dt>On Tripadvisor</dt><dd>4.5 / 5</dd></div>
            </dl>
            <div className="resort-b frame reveal"><Pic n="swing" w={1100} h={734} pos="50% 62%" alt="A couple on the timber beach swing at Sakala" sizes="(max-width:900px) 50vw, 30vw" /></div>
          </div>
        </section>

        <Stay />
        <BeachClub />

        <section id="dining" className="sec dining">
          <div className="wrap dining-grid">
            <div className="dining-t">
              <h2 data-split>Dining here is the destination.</h2>
              <a className="btn gold" href={`${SITE}/dining`} {...X}>Explore dining</a>
            </div>
            <div className="plate"><Pic n="plate" w={700} h={700} alt="SACHI salmon sashimi, plated in a ring" sizes="(max-width:900px) 50vw, 26vw" /></div>
            <div className="tables">
              {TABLES.map((t) => (
                <a key={t.name} className="table" href={SITE + t.href} {...X}>
                  <span className="frame reveal"><Pic n={t.img} w={1000} h={t.h} alt={t.alt} sizes="(max-width:900px) 50vw, 30vw" /></span>
                  <span className="table-t"><strong>{t.name}</strong><small>{t.kind}</small><em>{t.hours}</em></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <Evenings />

        <section id="spa" className="sec spa">
          <div className="spa-stage">
            <Pic n="stair" w={1600} h={1067} alt="" sizes="(max-width:900px) 100vw, 56vw" />
            <DepthPhoto a="/img/stair.webp" depth="/img/stair-depth.webp" focus={[0.56, 0.42]} strength={0.06} zoom={0.42}
              label="Looking up the carved timber spiral staircase of the Wellness Spa, shown with real depth" />
          </div>
          <div className="spa-t">
            <h2 data-split>The other reason people come back.</h2>
            <p className="lede">Ranked #1 spa in Tanjung Benoa on Tripadvisor.</p>
            <ul className="rituals">
              {RITUALS.map((r) => (
                <li key={r.name}>
                  <span className="frame reveal"><Pic n={r.img} w={900} h={r.h} alt={r.name + " ritual"} sizes="180px" /></span>
                  <div><h3>{r.name}</h3><p>{r.text}</p></div><b>{r.min}<small> min</small></b>
                </li>
              ))}
            </ul>
            <div className="row">
              <a className="btn gold" href={`${SITE}/spa-wellness#book`} {...X}>Book a treatment</a>
              <a className="btn ghost" href={`${SITE}/spa-wellness`} {...X}>Explore the spa</a>
            </div>
          </div>
        </section>

        <section id="experiences" className="sec doings">
          <div className="caustic" aria-hidden="true" />
          <div className="wrap doings-grid">
            <h2 data-split>What to do all day? Everything.</h2>
            {DOINGS.map((d) => (
              <a key={d.k} className={`doing d-${d.k}`} href={SITE + d.href} {...X}>
                <span className="frame reveal"><Pic n={d.img} w={d.w} h={d.h} alt={d.alt} sizes="(max-width:900px) 50vw, 45vw" /></span>
                <span className="doing-t"><strong>{d.title}</strong></span>
              </a>
            ))}
          </div>
        </section>

        <section id="offers" className="sec offers">
          <div className="wrap offers-grid">
            <div className="direct">
              <h2 data-split>Book direct. Stay better.</h2>
              <ul>{PERKS.map((a) => <li key={a}><strong>{a}</strong></li>)}</ul>
              <div className="direct-b">
                <a className="btn gold" href={BOOK} {...X}>Check availability</a>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/bestrate.webp" width={220} height={220} alt="Best rate guarantee" loading="lazy" />
              </div>
            </div>
            <div className="deals">
              {OFFERS.map((o) => (
                <article key={o.name} className="deal">
                  <p className="deal-n">{o.from}</p>
                  <h3>{o.name}</h3>
                  <ul>{o.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <a className="btn purple" href={o.href} {...X} aria-label={`Book: ${o.name}`}>Book</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="arrive" className="sec arrive">
          <div className="wrap arrive-grid">
            <h2 data-split>25 minutes from the airport.</h2>
            <div className="relief-box">
              <div className="relief">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/aerial.webp" width={2000} height={600} loading="lazy" decoding="async" alt="Aerial view from the bay across the beach, pools and towers of Sakala Beach Club" />
                {PINS.map((p) => <span key={p.name} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }}><b>{p.name}</b></span>)}
              </div>
            </div>
            <ul className="ways">
              <li><strong>Airport transfers</strong></li>
              <li><strong>Free Nusa Dua shuttle</strong></li>
              <li><strong>Gili ferry next door</strong></li>
              <li><strong>Watersports on the beach</strong></li>
            </ul>
            <div className="row">
              <a className="btn purple" href="https://maps.app.goo.gl/H7ndmkYrrMmXTgei9" {...X}>Get directions</a>
              <a className="btn soft" href={`${SITE}/guest-services#arrival`} {...X}>Plan your arrival</a>
            </div>
          </div>
        </section>

        <section id="contact" className="sec contact">
          <div className="dawn"><Pic n="sunrise" w={1600} h={1200} pos="60% 42%" alt="Sunrise over the bay, seen from the resort lawn" sizes="100vw" /></div>
          <footer className="wrap bye">
            <h2 data-split>Forget what day it is.</h2>
            <ul className="reach">
              <li><a href={BOOK} {...X}><strong>Book your stay</strong><span>Best deal guaranteed</span></a></li>
              <li><a href={WA} {...X}><strong>WhatsApp</strong><span>+62 813 5353 356</span></a></li>
              <li><a href="tel:+62361775216"><strong>Call</strong><span>+62 361 775216</span></a></li>
              <li><a href="mailto:info@sakalaresortbali.com"><strong>Email</strong><span>info@<wbr />sakalaresortbali.com</span></a></li>
              <li><a href="https://maps.app.goo.gl/H7ndmkYrrMmXTgei9" {...X}><strong>Directions</strong><span>Jl. Pratama 95, Tanjung Benoa, Nusa Dua, Bali 80363</span></a></li>
            </ul>
            <div className="base">
              <p>© 2026 The Sakala Resort Bali</p>
              <a href={`${SITE}/our-story`} {...X}>Our story</a>
              <a href={`${SITE}/terms-conditions`} {...X}>Terms &amp; Conditions</a>
              <div className="social">
                {([["Instagram", "https://www.instagram.com/thesakalaresortbali/"], ["Facebook", "https://www.facebook.com/thesakalaresortbali/"], ["LinkedIn", "https://www.linkedin.com/company/the-sakala-resort-bali"], ["Tripadvisor", "https://www.tripadvisor.com/Hotel_Review-g1465999-d5315958-Reviews-The_Sakala_Resort_Bali-Tanjung_Benoa_Nusa_Dua_Peninsula_Bali.html"]] as const).map(([n, h]) => (
                  <a key={n} href={h} {...X} aria-label={`Sakala on ${n}`}><i style={{ ["--i" as string]: `url(/img/i-${n.toLowerCase()}.webp)` }} /></a>
                ))}
              </div>
            </div>
          </footer>
        </section>
      </main>
      <Motion />
    </>
  );
}
