import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NeocasterTV Features: 4K, TV Guide, VOD, Multi-Screen';
const description =
  'NeocasterTV, the #1 IPTV subscription for 4K: see how 50,000+ channels, 200,000+ VOD movies and series, the TV guide, 3 login types and 24/7 help work daily.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV that is quick to browse',
    text: 'Each channel belongs to a genre or country group and shows what is on right now. Jump between sport, news and entertainment with the remote and keep your favourites on top.',
    points: ['50,000+ live channels', 'Now and next for every channel in the guide', 'Favourites and recent channels in most players'],
    image: '/images/player/nc-uefa-replay.webp',
    alt: 'NeocasterTV player showing a European football replay with a list of replay channels next to it',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles when live TV can wait',
    text: 'Movies and series have sections of their own, with covers and ratings. Episodes are grouped by season, and most players restart exactly where you stopped.',
    points: ['Movies and full series', 'Covers, ratings and short summaries', 'Resume where you left off in most apps'],
    image: '/images/player/nc-series-wall.webp',
    alt: 'NeocasterTV player with rows of series covers from the on-demand library',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Install the player on every device at home. The plan decides how many stream together, so a match, a drama and a cartoon can all run at once.',
    points: ['1, 2 or 3 screens at the same time', 'Smart TVs, sticks, MAG, phones and computers', 'A setup guide for every device'],
    image: '/images/player/nc-sports-vip.webp',
    alt: 'NeocasterTV player with a sports studio show from a premium channel group',
    w: 1920,
    h: 946,
    raw: true,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What is inside a NeocasterTV subscription"
        lead="One NeocasterTV subscription gives you live channels, a 200,000+ VOD library, a TV guide and three login options. This page explains what each part means in daily use, so you know what you are buying before you open the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features in every NeocasterTV plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? '' : ' split--reverse'}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--soft">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            We send the login that fits your device. The [login types answer](/support/getting-started/#login-types) describes each kind.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads the channel groups, the TV guide and the on-demand library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>One web link that nearly every player can open, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it in.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Test every feature on your own TV"
        text="Request a [free trial](/free-trial/), or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for the trial"
      />
    </>
  );
}
