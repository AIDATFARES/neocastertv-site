import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare a
 * WhatsApp message). Bracketed placeholders mark details the operator still has
 * to add. While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-10';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“NeocasterTV”, “we”, “us”)` : 'NeocasterTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'NeocasterTV Terms of Service: Orders, Screens, Use',
    metaDescription: 'NeocasterTV terms of service in plain English: how 3, 6 and 12-month IPTV plans are ordered, the 1 to 3 screen limit, household use, refunds and fair use.',
    description: 'The rules for browsing this website and for buying a NeocasterTV plan.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms cover every visit to ${domain} and every subscription supplied by ${operator}. By placing an order you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we supply', p: ['NeocasterTV is an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by a third party. We do not build, sell or control those apps.', 'The channel and title list changes over time. If one channel matters a lot to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play together. You may install the player on more devices, but only that many can stream at the same moment.', 'Your login is for your own household. Sharing it outside your home, reselling it or posting it online is not allowed, and lines used that way may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Fair use', p: ['You agree not to use the service for anything unlawful, not to disturb it, not to record or redistribute streams, and not to work around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service steady, but your experience also depends on things we do not control, such as your internet line, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law allows, NeocasterTV is not liable for indirect or consequential loss linked to the service. Nothing here limits your statutory consumer rights.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms. The date at the top shows the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'NeocasterTV Privacy Policy: Data We Keep and Why',
    metaDescription: 'NeocasterTV privacy policy: no user accounts, no tracking cookies, forms that only open WhatsApp, the few subscription details we keep and your rights.',
    description: 'What this website and the NeocasterTV team collect, why, and what you can choose.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The website', p: ['The site has no customer accounts and does not store what you type into its forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as an IP address, browser type and requested pages, to deliver the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We set no advertising or analytics cookies. One session value stays in your browser so the WhatsApp tip remains closed after you dismiss it. If that changes we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your phone number, profile name and messages. We use them to reply, process orders and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own policy covers how messages are processed.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and to meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It goes only to providers needed to operate the service, or where the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'NeocasterTV Refund Policy: 5-Day Technical Cover',
    metaDescription: 'NeocasterTV refund policy: report a technical fault within 5 days of buying and, if support cannot fix it, ask for a refund. Clear steps and limits.',
    description: 'When a NeocasterTV subscription qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before paying. A [free trial](/free-trial/) on request removes most of the guesswork.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it is still unresolved after that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the problem.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot repair. They are normally not granted when the cause is an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it first', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds return through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not reduce any right you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'NeocasterTV DMCA and Copyright Policy: How to Report',
    metaDescription: 'NeocasterTV DMCA and copyright policy: how a rights holder sends a notice, the 6 items it needs, how counter-notices work and what happens on repeat reports.',
    description: 'How rights holders can report a copyright concern to NeocasterTV, and how counter-notices work.',
    sections: [
      { h: '1. Our position', p: ['NeocasterTV respects the rights of content owners and expects customers to do the same. Every copyright notice is reviewed, and a valid one is acted on, which may mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['A physical or electronic signature of the rights holder or of a person authorised to act for them', 'A description of the copyrighted work you believe was infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, telephone number and email address', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat reports', p: ['We may suspend or end the subscriptions of users who repeatedly infringe copyright.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this website belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
