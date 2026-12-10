/**
 * NeocasterTV: central business configuration.
 *
 * Every statement the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * rather than guessing. Only enter facts that are true for NeocasterTV.
 */

export const site = {
  name: 'NeocasterTV',
  shortName: 'NeocasterTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Neocaster TV', 'Neocaster IPTV', 'Neocastertv', 'NeocasterTV IPTV', 'Neocaster', 'neocastertv.site'],
  /** Date of the last meaningful content update, used as the sitemap lastmod. */
  contentUpdated: '2026-12-10',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.neocastertv.site',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport, movies and series in up to 4K, streamed to the screens you already own.',
  description:
    'NeocasterTV: the best IPTV subscription for the USA, Canada and Europe, with 50,000+ live channels and 200,000+ VOD movies and series in 4K, a TV guide, 1 to 3 screens and 24/7 help.',
  ogImage: '/og/neocaster-share.png',
  themeColor: '#0d251e',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi NeocasterTV, can you tell me which plan would suit my home?',
  header: 'Hello NeocasterTV, I have a quick question before ordering.',
  support: 'Hello NeocasterTV, I need help with my setup.',
  help: (topic) => `Hello NeocasterTV, I read "${topic}" in the help centre and could use a hand.`,
  installation: (device) => `Hello NeocasterTV, can you help me set up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi NeocasterTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hi NeocasterTV, I want the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What are the next steps?`,
  channels: 'Hello NeocasterTV, could you confirm that the channels I watch are in your line-up?',
  category: (name) => `Hello NeocasterTV, I would like to hear more about your ${name} section.`,
  freeTrial: 'Hi NeocasterTV, I would like to try the service with a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi NeocasterTV, I am interested in the ${credits}-credit reseller package (${price}).`
      : 'Hi NeocasterTV, please send me the details of your reseller program.',
  resellerDemo: 'Hi NeocasterTV, could you show me the reseller panel before I buy credits?',
  footer: 'Hello NeocasterTV, I have a question for the team.',
};
