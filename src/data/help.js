/**
 * NeocasterTV help centre: topics and short answers.
 * Every topic has its own page (/support/<id>/); answers are anchored
 * sections (#<slug>) so the search box can jump straight to them.
 * Paragraphs accept [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Start here',
    seoTitle: 'NeocasterTV First Steps: Order, Login, First Channel',
    metaDescription: 'NeocasterTV, the best IPTV subscription for 50,000+ channels: how to order on WhatsApp, which Xtream, M3U or MAG login you get and what app to install first.',
    intro: 'Everything for day one: how an order works, which login you will receive, what kind of app to install and how to reach your first channel.',
    articles: [
      {
        slug: 'placing-an-order',
        title: 'How an order works',
        body: [
          'Pick a length and a screen count on the [pricing page](/pricing/) or in the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A person from the NeocasterTV team replies in that chat, confirms the total and the payment steps, then activates your line. Nothing is ever paid on this website.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U or MAG portal: which login do I get?',
        body: [
          'An **Xtream Codes** login has a server address, a username and a password. Most modern players prefer it because it brings channel groups, the guide, movies and series in one go.',
          'An **M3U link** is a single web address holding the whole playlist, useful for VLC, older apps and some Smart TV players. A **MAG portal** is an address typed into a MAG box, which identifies your box by its MAC address.',
          'Tell us which device you own and we send the login that fits it. Every [device guide](/installation/) shows where the details go.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'NeocasterTV is watched inside player apps made by independent developers. The best one depends on your hardware, so the team recommends a player that currently runs well on your model.',
          'Once it is installed, open the [guide for your device](/installation/). The player can sit on any number of devices; your plan only limits how many stream at the same time.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Copy the details exactly as we sent them. Usernames and passwords are case-sensitive, and even a trailing space causes an error. The first load pulls in the channel list and the guide, which can take a minute or two.',
          'When it finishes, star the channels you watch most so they move to the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'Requesting the free trial',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you care about. WhatsApp opens with the answers ready to send.',
          'Test access arrives in the chat at no cost, and you choose a plan only if the result convinces you. The [plan length guide](/blog/choose-iptv-plan/) lists what to check during the test.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'NeocasterTV Fixes: Buffering, Login, Empty TV Guide',
    metaDescription: 'NeocasterTV troubleshooting for the #1 IPTV service: fix buffering, a rejected login, a blank TV guide, a dead channel or a crashing app. Help is open 24/7.',
    intro: 'Quick remedies for the problems we hear about most. If none of them works, the team answers on WhatsApp at any hour.',
    articles: [
      {
        slug: 'buffering',
        title: 'The picture freezes or buffers',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. During the test, pause downloads, console updates and other streams in the house.',
          'Count the screens on your plan as well: a phone or a second TV still playing in another room uses one. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app rejects my login',
        body: [
          'Type the details by hand instead of pasting them. Look for capital letters, a zero that is really the letter O, and a missing http:// or port number in the server address.',
          'Still failing? Send a photo of the screen to the [team](/contact/) and we check the line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'The guide is a separate data feed that lists what is on now and next. It often appears a few minutes after the first sign-in. Find Refresh EPG or Update guide in the player settings and run it once.',
          'Some players only show the guide with an Xtream Codes login. If you use an M3U link, ask whether another [login type](/support/getting-started/#login-types) would suit you better, and check the date, time and time zone on the device.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'A single channel will not play',
        body: [
          'Open two or three other channels. If they work, the trouble is limited to that channel, so send us its exact name and the group it sits in.',
          'If nothing plays, restart the player and the router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a nearly full stick is the usual cause.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Plans and payments',
    seoTitle: 'NeocasterTV Billing: Renewals, Screens, Refunds',
    metaDescription: 'NeocasterTV billing help for the best IPTV subscription: how to renew, add a screen and use the 5-day refund window. Plans from $35, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'Plans never renew on their own because this website keeps no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen at home? Send your current plan details to the [team](/contact/) and we explain how to move your line to two or three screens.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can ask for a refund. The exact terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or give it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the help-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
