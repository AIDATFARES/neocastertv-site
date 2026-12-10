export const faqCategories = [
  {
    id: 'basics',
    title: 'About NeocasterTV',
    items: [
      { q: 'What is NeocasterTV?', a: 'NeocasterTV is an IPTV service. Instead of an aerial, a dish or a cable box, the channels, movies and series reach your screen over the internet. You install a player app, type in the login we send, and watch. Each popular device has its own [setup guide](/installation/).' },
      { q: 'Is it written NeocasterTV, Neocaster TV or Neocaster IPTV?', a: 'All three are in use, along with plain Neocaster. They point to the same service, and neocastertv.site is its official website.' },
      { q: 'What does a subscription include?', a: 'Every plan opens 50,000+ live channels, 200,000+ movies and series, 4K and Full HD streams and a TV guide. The plans only differ by length and by how many screens can play together. The [channels page](/channels/) shows how everything is sorted.' },
      { q: 'Can I test NeocasterTV before buying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and internet.' },
      { q: 'Which countries is it made for?', a: 'The service targets homes in the USA, Canada and Europe, and the line-up also carries channels from many other regions. Living elsewhere? [Ask first](/contact/) and you get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'You can take 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price and the price per month on every card.' },
      { q: 'What is a screen?', a: 'One device that is playing at a given moment. The app can be installed on as many devices as you want. The plan only sets how many may stream at the same time.' },
      { q: 'Is a two-screen plan cheaper than two single ones?', a: 'Yes. Two screens on the same length cost 10% less than two separate one-screen plans, which suits a shared home.' },
      { q: 'Can I add a screen or extend later?', a: 'Normally yes. [Write to the team](/contact/) with your current plan and they explain how to add a screen or lengthen the subscription.' },
      { q: 'Does the plan renew by itself?', a: 'No. This website stores no card details, so nothing is charged automatically. You choose when to renew, in the WhatsApp chat.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and player apps',
    items: [
      { q: 'Which screens can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) covers each one.' },
      { q: 'Which app do I install?', a: 'That depends on your device. At order time we suggest a player that runs well on your model, and the [login types answer](/support/getting-started/#login-types) explains what each type of app asks for.' },
      { q: 'Will it work while I am travelling?', a: 'Yes. The login works on any internet connection, as long as you stay within the number of screens on your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'When the order is confirmed we send an Xtream Codes login, an M3U link or a MAG portal address over WhatsApp. The [login types answer](/support/getting-started/#login-types) explains the difference.' },
      { q: 'Is setup difficult?', a: 'It takes a few minutes: install a player, enter the login, wait for the list to load. Follow the [guide for your device](/installation/) or ask us to talk you through it.' },
      { q: 'Is a TV guide included?', a: 'Yes, the EPG comes with every plan and shows now and next in players that support it. If it stays empty, the [empty guide fix](/support/troubleshooting/#empty-guide) usually clears it up.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Choose a plan on the pricing page or in the [order form](/order/). The team confirms the payment steps and switches your line on in the chat. Nothing is paid on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and we cannot fix it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Playback problems',
    items: [
      { q: 'How fast does my internet need to be?', a: 'Plan on about 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable is steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through the checks in order.' },
      { q: 'One channel will not open. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More ideas are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'At any hour. A real person answers WhatsApp messages about setup, playback and your account day and night.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[3],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[3].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. No charge, no card. You only pay if you pick a [plan](/pricing/) afterwards.' },
  { q: 'What can I try during the trial?', a: 'Test access to the same line-up paying customers get, so you can check live channels, the TV guide and 4K playback on your own TV and internet.' },
  { q: 'How long does it run?', a: 'The team states the exact length in the WhatsApp chat when it sends the access. It is long enough to open your favourite channels and test your broadband.' },
  { q: 'What should I test?', a: 'Open the channels you watch most, play something in 4K, look at the TV guide and use the app on the device you will really use. If anything stutters, the [buffering guide](/blog/fix-iptv-buffering/) helps.' },
  { q: 'How do I ask for it?', a: 'Fill in the short form on this page. It opens WhatsApp with your answers already typed, and you just press send.' },
];

export const resellerFaq = [
  { q: 'How much is one credit?', a: 'One credit pays for one month of one client connection. A 12-month, one-screen line takes 12 credits, and a 3-month, two-screen line takes 6.' },
  { q: 'Who decides the retail price?', a: 'You do, based on your own market. The [profit calculator](/reseller/#calculator) gives a quick look at your margin.' },
  { q: 'How do I get panel access?', a: 'Choose a credit package and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are their first contact. NeocasterTV supports you, the reseller, on WhatsApp around the clock, and your customers can read the public [setup guides](/installation/).' },
];
