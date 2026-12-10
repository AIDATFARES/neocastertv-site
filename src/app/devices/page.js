import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'NeocasterTV Devices: Firestick, Smart TV, MAG, Phone, PC';
const description =
  'NeocasterTV, the best IPTV subscription, runs on Firestick, Samsung and LG TV, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac, 50,000+ channels.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Which devices run NeocasterTV"
        lead="NeocasterTV runs inside player apps, so nearly any recent TV, streaming stick, set-top box, phone, tablet or computer can use it. Find your device below, see where its player comes from and open the matching [setup guide](/installation/). One plan covers all the devices you own, and the screen count sets how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Cannot see your device? Anything that can run a player that reads Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read{' '}
            <Link href="/support/getting-started/#login-types">our answer on IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to use?"
        text="Tell the [team](/contact/) what is plugged into your TV and we point you to the easiest route. The [login types answer](/support/getting-started/#login-types) compares the options too."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
