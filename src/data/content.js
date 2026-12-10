/** Marketing blocks. Every claim in this file must stay true for NeocasterTV. */
import SIZE from './screen-sizes.json'; // pixel size of each processed screenshot (scripts/prepare-images.mjs)

const LOGIN = '/support/getting-started/#login-types';

/** Line-up sections (homepage + /channels/). Only the confirmed totals are published, never per-section counts. */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, kick-off to final whistle', text: 'League games, cup nights and international tournaments, with the start times listed in the guide before the teams walk out.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL nights', text: 'American leagues on the national sports networks, plus extra game channels that open up around busy fixture lists.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing, boxing and MMA', text: 'Grand Prix weekends and fight cards have their own folders, so Saturday night does not turn into a search.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A movie library of 200,000+ titles', text: 'Recent releases next to old favourites, each with a poster, a rating and a short plot line before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets by season and episode', text: 'Start at the pilot or skip straight to the episode after the one you saw last. Every show is split the way you would expect.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner of its own', text: 'Ultra HD channels and titles share one group, with Full HD versions close by for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News all day and all night', text: 'National and international bulletins from the early show to the late edition, and live coverage when a story breaks.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'The main US networks and their city affiliates, sorted by place, with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and cooking', text: 'Nature, travel, food, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ TV', text: 'Children’s channels live in their own folder, and most apps can lock it away from the adult groups.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family movie night picks', text: 'Animated films and all-ages stories in the on-demand section, ready for a rainy Sunday.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy for homes that speak more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and a 3, 6 or 12-month card on the [pricing page](/pricing/), or start with a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Message us on WhatsApp', text: `The [order form](/order/) fills in the message for you. Once payment is arranged, your [Xtream, M3U or MAG login](${LOGIN}) arrives in the same chat.`, href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Log in and watch', text: 'Open the [setup guide for your device](/installation/), type in the login and the channel list fills the screen. If a step fails, a person replies on WhatsApp.', href: '/installation/', cta: 'Find your setup guide' },
];

/** Genuine customer reviews only. Leave empty until real, consented reviews exist. */
export const reviews = [];

export const screenFilters = [
  { id: 'all', label: 'All captures' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'News & TV' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures (app title bar cropped, upscaled to 1920px). Captions describe only what is visible. */
export const screens = [
  { id: 'uk-general', cat: 'live', tag: 'UK channels', image: S('nc-uk-general'), title: 'A UK general-entertainment group', text: 'A news bulletin playing in the preview, with the BBC and other UK channels listed in the middle column.' },
  { id: 'college-football', cat: 'sport', tag: 'American football', image: S('nc-college-football'), title: 'College football on a sports network', text: 'A game running in the preview window, next to a list of US sports channels and what each one is showing.' },
  { id: 'series-wall', cat: 'vod', tag: 'Series', image: S('nc-series-wall'), title: 'A wall of series covers', text: 'Series arranged as posters with the year and a score, sorted into streaming-service folders on the left.' },
  { id: 'abc-network', cat: 'live', tag: 'US networks', image: S('nc-abc-network'), title: 'ABC affiliates from across the US', text: 'A morning show playing live while the list beside it shows ABC stations from different cities.' },
  { id: 'nba-package', cat: 'sport', tag: 'Basketball', image: S('nc-nba-package'), title: 'NBA with a channel for each game', text: 'A basketball group where every fixture has its own numbered entry, with the final-score screen in the preview.' },
  { id: 'cbs-network', cat: 'live', tag: 'US networks', image: S('nc-cbs-network'), title: 'CBS stations and local shows', text: 'A local travel programme on screen, with CBS channels for many cities stacked in the list.' },
  { id: 'uefa-replay', cat: 'sport', tag: 'Football', image: S('nc-uefa-replay'), title: 'European football replays', text: 'A cup replay on the big preview while the replay channels for the competition run down the list.' },
  { id: 'sports-vip', cat: 'live', tag: 'Sports TV', image: S('nc-sports-vip'), title: 'A studio show on a premium sports group', text: 'A pundit at the desk on a sports network, with the numbered channels of the same VIP group on the left.' },
  { id: 'us-news', cat: 'live', tag: 'News', image: S('nc-us-news'), title: 'US news networks in one folder', text: 'A news category with Fox, CW and Bloomberg style channels listed under it, and the current programme named on each row.' },
  { id: 'news-aerial', cat: 'live', tag: 'News', image: S('nc-news-aerial'), title: 'A live news channel with a ticker', text: 'A bulletin with a headline ticker along the bottom and a column of news channels at the side.' },
  { id: 'champions-replay', cat: 'sport', tag: 'Football', image: S('nc-champions-replay'), title: 'Champions League replay channels', text: 'A match replay open in the player, with the numbered replay channels of the tournament beside it.' },
  { id: 'f1-interview', cat: 'live', tag: 'Motorsport', image: S('nc-f1-interview'), title: 'Formula 1 coverage', text: 'A paddock interview on a racing channel, with the group of motorsport channels and their schedules on the left.' },
  { id: 'hbo-originals', cat: 'vod', tag: 'Drama', image: S('nc-hbo-originals'), title: 'A period drama from a premium group', text: 'A costume drama playing in the built-in player, with a long column of premium network channels at the side.' },
];

/** Headline figures (confirmed facts only; see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1–3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA · CA · EU', label: 'regions served' },
];

export const features = [
  { icon: 'spark', title: '4K where the source has it', text: 'Many channels and titles come in 4K Ultra HD, the rest in Full HD. The final picture also depends on the source, your TV and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide inside the app', text: 'In supported players the [programme guide](/support/troubleshooting/#empty-guide) lists what is on now and what is next, so nobody flips through channels to find the game.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install an app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: `Use the login style your player likes best. The [login types answer](${LOGIN}) explains the three in plain language.` },
  { icon: 'grid', title: 'A line-up that is easy to scan', text: 'Sport, news, movies, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) reads quickly.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Decide how many screens play at once. The app can sit on more devices, and your [plan](/pricing/) only limits how many stream together.' },
  { icon: 'chat', title: 'Real people on WhatsApp', text: 'Write to the [support team](/support/) at any hour. Someone looks at your setup and answers with a fix, not a copied reply.' },
  { icon: 'gift', title: 'Try it before you pay', text: 'Ask for a [free trial](/free-trial/) and see the picture on your own TV and your own internet before spending a cent.' },
];

/** Short reassurances shown next to the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you test NeocasterTV on your own screen before you order.' },
  { icon: 'plans', title: 'The full price is on the card', text: '[Every plan](/pricing/) lists its length, screens and total. No contract and no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for viewers in the USA, Canada and Europe, with channels gathered from around the world.' },
];
