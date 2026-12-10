import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import PosterMarquee from '@/components/PosterMarquee';
import ScreenGallery from '@/components/ScreenGallery';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'NeocasterTV: #1 IPTV Subscription, 50,000+ Channels in 4K';
const description =
  'NeocasterTV: the best IPTV subscription for the USA, Canada and Europe. Get 50,000+ channels and 200,000+ VOD movies and series in 4K, free trial, 24/7 help.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width photo, soft dark overlay, copy on the right */}
      <section className="nc-hero" aria-labelledby="hero-title">
        <Image
          className="nc-hero__bg"
          src="/images/sections/nc-hero-family.webp"
          alt="A smiling older couple cuddled on a beige sofa, remote in hand, watching a TV show together with NeocasterTV"
          fill
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="nc-hero__shade" aria-hidden="true" />
        <div className="container nc-hero__inner">
          <div className="nc-hero__copy">
            <p className="nc-hero__pill">{homeFrom ? `Best IPTV subscription, from ${homeFrom}` : 'Official NeocasterTV website'}</p>
            <h1 id="hero-title">NeocasterTV brings the big game, new movies and every series night to your TV in 4K</h1>
            <p className="lead">
              Neocaster TV opens <Link href="/channels/">50,000+ live channels</Link> and a library of 200,000+ movies and series on the screens you already have. Streams reach 4K from servers with 99.9% uptime, you watch through a free player app on any <Link href="/devices/">TV, stick, phone or computer</Link>, and every device comes with its own <Link href="/installation/">setup guide</Link>.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See the plans <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Try it free
                </WhatsAppButton>
              )}
            </div>
            <ul className="nc-hero__points">
              <li><Icon name="spark" /> 4K and Full HD picture</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> WhatsApp help 24/7</li>
              {lowestMonthly && <li><Icon name="plans" /> From {lowestMonthly} a month</li>}
            </ul>
          </div>
        </div>
      </section>

      {/* Facts: confirmed only */}
      <section className="specs" aria-label="NeocasterTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans */}
      <section className="section section--alt" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV subscription plans" title="Choose your screens, then your plan length" id="plans-title" center>
            Every NeocasterTV plan includes the full [channel line-up](/channels/), the movie and series library, 4K and Full HD, the TV guide and [24/7 help](/support/). The longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* On-demand posters (moving strip) */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="A movie and series library that never runs out" id="vod-title" center>
            New releases, long-running shows and whole box sets live next to the live channels in the same app. A few of the covers you will find in the [VOD library](/channels/) drift past below.
          </SectionHead>
          <PosterMarquee />
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title" center>
            No technician, no dish and no rented box. A [compatible device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Categories */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Inside the line-up" title="Live TV and on demand, sorted so you find things fast" id="cats-title">
            Sport, movies, news, kids’ shows and world channels each get their own corner, so tonight’s game or the next episode is a few taps away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player captures" title="See the app from the inside before you subscribe" id="gallery-title">
            Unedited captures from a player app: live sport, news, series and movie shelves. All of it comes with one [NeocasterTV plan](/pricing/), and the [channels page](/channels/) explains how the groups are arranged. Tap a capture to enlarge it.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want this on your own TV?</p>
              <p>Browse the <Link href="/pricing/">plans</Link>, look up your <Link href="/devices/">device</Link> or ask whether your favourite channel is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Screens in the home */}
      <section className="section" aria-labelledby="home-title">
        <div className="container">
          <div className="build-intro">
            <div>
              <span className="eyebrow">One login, every room</span>
              <h2 id="home-title">Pick the screen count that fits your home</h2>
              <p className="lead">
                With two or three screens, the game can play in the lounge, a series in the bedroom and a cartoon on a tablet, all at the same time under one NeocasterTV login.
              </p>
              <ul className="check-list">
                <li><Icon name="check" /> <span>Two screens cost 10% less than two separate one-screen plans</span></li>
                <li><Icon name="check" /> <span>Install the player on as many devices as you like; the plan only limits how many play together</span></li>
                <li><Icon name="check" /> <span>Torn between lengths? Read the <Link href="/blog/choose-iptv-plan/">plan choosing guide</Link></span></li>
              </ul>
            </div>
            <div className="media-frame media-frame--soft">
              <Image
                src="/images/player/nc-uk-general.webp"
                alt="NeocasterTV player with a news bulletin playing and a list of UK channels beside it"
                width={1920}
                height={950}
                sizes="(max-width: 900px) 100vw, 540px"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="It runs on the screens you already own" id="devices-title">
            NeocasterTV plays on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers, and each one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Browse all devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Start your own IPTV business with NeocasterTV</h2>
              <p className="lead">
                Buy credits in bulk, create customer lines in your own panel and set the retail price yourself. One credit covers one month of one connection, and packages begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A panel of your own</strong> to create, renew and follow lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packages</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A WhatsApp line</strong> straight to the NeocasterTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Short answers before you decide" id="faq-title">
              What people ask us most, answered in a few lines. The [full FAQ](/faq/) and the [help centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two hands-on IPTV guides" id="blog-title">
            Two long, practical reads from the NeocasterTV team. Find them on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for your first NeocasterTV evening?"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and see the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See NeocasterTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for the free trial"
      />
    </>
  );
}
