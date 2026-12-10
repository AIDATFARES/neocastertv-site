import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NeocasterTV About Us: the Team Behind 50,000+ Channels';
const description =
  'NeocasterTV is a best-value IPTV service for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD movies and series in 4K, a free trial and 24/7 support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'No hidden pages', text: 'Prices, setup guides and [policies](/terms-of-service/) are all published on this site, so you choose with the full picture.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'NeocasterTV plays on [devices you already have at home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) is about a single device, so you only read what applies to you.' },
  { icon: 'chat', title: 'People, not scripts', text: 'Your message reaches a team member who looks at your actual setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About NeocasterTV"
        lead="NeocasterTV is a [4K IPTV service](/features/) for people who want live TV, sport and movies when it suits them, with no cable contract, no dish and no need to be a tech expert."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/nc-series-wall.webp" alt="NeocasterTV player with series covers arranged in rows, each showing a year and a score" width={1920} height={952} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
          <div className="prose">
            <h2>What NeocasterTV gives you</h2>
            <p>
              NeocasterTV delivers live channels and an on-demand library over your internet connection, in up to 4K. Put a player on a <Link href="/devices/">device you already own</Link>, enter the login we send, and the whole line-up shows up, sorted by genre and country.
            </p>
            <h2>How the service is shaped</h2>
            <p>
              Hardly any home shares one screen today. A match runs in the lounge, a drama plays on a tablet and the news is on a phone, often all at once. NeocasterTV is built around that: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and help that never assumes you know what an M3U link is.
            </p>
            <p>
              A note on the name: people write it NeocasterTV, Neocaster TV or Neocaster IPTV. All three mean this service and this website, neocastertv.site.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="NeocasterTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="What matters to us" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container split">
          <div className="prose">
            <h2>Made for the USA, Canada and Europe</h2>
            <p>
              NeocasterTV serves viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. Hunting for something specific? Read the <Link href="/channels/">channels page</Link> or send us your list.
            </p>
            <h2>For resellers</h2>
            <p>
              Independent sellers can offer NeocasterTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packages.
            </p>
            <h2>For content owners</h2>
            <p>
              Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
            </p>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
            </div>
          </div>
          <div className="split__media">
            <div className="media-frame media-frame--soft">
              <Image src="/images/player/nc-college-football.webp" alt="NeocasterTV player showing a college football game and a list of US sports channels" width={1920} height={951} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Have a question before buying?" text="Write to us on WhatsApp first. Many answers already sit in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
