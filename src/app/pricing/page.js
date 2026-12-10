import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'NeocasterTV Prices: 3, 6 & 12-Month IPTV Plans, From $35';
const description =
  'NeocasterTV pricing for the best IPTV subscription: plans from $35 with 50,000+ channels and 200,000+ VOD movies and series in 4K, 1 to 3 screens, free trial.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="NeocasterTV plans: 3, 6 or 12 months"
        lead="A NeocasterTV plan is paid once for a fixed number of months. Every card lists what you get: 50,000+ [live channels](/channels/), 200,000+ VOD movies and series, 4K and Full HD, the TV guide, a free trial and help at any hour. Choose the screen count first, then the length."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plans" title="A card for each length, a switch for screens" id="all-title" center>
            Flip the switch to see prices for one, two or three screens. Two screens cost 10% less than two single-screen plans, and the 12-month card has the lowest price per month.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="trial-title">
        <div className="container">
          <div className="trial-strip">
            <Icon name="gift" />
            <div>
              <h2 id="trial-title">Try NeocasterTV before you spend anything</h2>
              <p>Tell us your device and a few channels you follow, and a trial login comes back on WhatsApp, so you judge the picture on your own TV and broadband first. If a fault stays unsolved after you subscribe, the <Link href="/refund-policy/">refund policy</Link> explains your options.</p>
            </div>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Ask for a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Write on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>
            Prefer to sell to your own customers? The <Link href="/reseller/">reseller program</Link> uses credit packages from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Need more? The [full FAQ](/faq/) also covers devices, setup and how the brand name is written.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Which card suits you?"
        text="Tell us who watches and how many screens run together, and we suggest a plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
