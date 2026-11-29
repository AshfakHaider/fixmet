// Content for the trade and town pages.
//
// Prices mirror the rate card in the admin panel (Prices page). If you change
// a rate there, change it here too and rebuild, so the pages never promise a
// price the app won't give. "From" = call-out fee + minimum hours x hourly rate.
//
// Job prices come from src/price-guides.json, the same price guides the app's
// pricing model uses (exported from the backend: npm run export:price-guides).
// guide: the app category id whose price guide a trade shows.

export const site = {
  name: 'Fixmet',
  baseUrl: 'https://www.fixmet.co.uk',
  // Customer app (Fixmet) and contractor app (Fixmet Contractors).
  appStoreUrl: 'https://apps.apple.com/gb/app/fixmet/id6762088071',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fixmet.app',
  contractorAppStoreUrl: 'https://apps.apple.com/gb/app/fixmet-contractors/id6762412056',
  contractorPlayStoreUrl: 'https://play.google.com/store/apps/details?id=com.fixmet_contractors.app',
  supportEmail: 'info@fixmet.co.uk',
  // Same as the admin "Instant job price" setting. London and Cardiff
  // prices come from each trade's price guide (cityPercent and job ranges).
  instantPercent: 125,
  guarantee:
    "If the work isn't right, tell us within 7 days and we'll send someone back to fix it or refund you.",
  company: {
    legalName: 'Fixmet Solutions Ltd',
    number: '17008216',
    address: '49 Gelligaer Street, Cardiff, Wales, CF24 4LD',
    street: '49 Gelligaer Street',
    city: 'Cardiff',
    postcode: 'CF24 4LD',
  },
  // Google Search Console ownership check (kept from the old site).
  googleVerification: 'google1bf61f721282718c',
};

/**
 * slug: URL part. name/plural: how people search ("plumber", "plumbers").
 * rate/callout/minHours: the rate card. guide: which price guide to show.
 */
export const trades = [
  {
    slug: 'plumber',
    guide: 'plumbing',
    name: 'Plumber',
    plural: 'plumbers',
    service: 'plumbing',
    rate: 47,
    callout: 40,
    minHours: 1,
    intro:
      'Leaks, blocked drains, dripping taps, toilets that won\'t stop running and new taps or showers fitted.',
    faqs: [
      [
        'Do your plumbers work on boilers or gas?',
        'No. By law, work on gas appliances and gas pipes must be done by a Gas Safe registered engineer, and Fixmet doesn\'t offer gas work. If your request is about a boiler, gas hob or gas fire, the app will tell you to contact a Gas Safe engineer.',
      ],
      [
        'Can a plumber come today?',
        'Choose "Instant" in the app and we offer the job to available plumbers near you straight away. Instant jobs cost 25% more. You can also pick a time that suits you.',
      ],
    ],
  },
  {
    slug: 'electrician',
    guide: 'electrician',
    name: 'Electrician',
    plural: 'electricians',
    service: 'electrical work',
    rate: 50,
    callout: 20,
    minHours: 1,
    intro:
      'Sockets, switches and lights that stopped working, new light fittings, ceiling fans and fault finding.',
    faqs: [
      [
        'What about bigger electrical work?',
        'New circuits, consumer units (fuse boxes) and work in bathrooms are notifiable under Part P of the Building Regulations and must be certified. Say so in your request so the job goes to an electrician who can certify it.',
      ],
    ],
  },
  {
    slug: 'cleaner',
    guide: 'cleaning',
    name: 'Cleaner',
    plural: 'cleaners',
    service: 'cleaning',
    rate: 24,
    callout: 0,
    minHours: 2,
    intro:
      'Regular and one-off cleans, deep cleans, end of tenancy cleans, ovens and sofas.',
    faqs: [
      [
        'Do I need to provide cleaning products?',
        'Tell us in your request. Cleaners usually bring their own products; anything special is added to the price before you book, so there are no surprises.',
      ],
    ],
  },
  {
    slug: 'handyman',
    guide: 'handy-man',
    name: 'Handyman',
    plural: 'handymen',
    service: 'handyman jobs',
    rate: 33,
    callout: 0,
    minHours: 2,
    intro:
      'Shelves, TV mounting, flat-pack furniture, curtain poles, small repairs and odd jobs around the home.',
    faqs: [],
  },
  {
    slug: 'painter-decorator',
    guide: 'painting',
    name: 'Painter and decorator',
    plural: 'painters and decorators',
    service: 'painting and decorating',
    rate: 30,
    callout: 0,
    minHours: 4,
    intro:
      'Walls, ceilings, woodwork, doors and wallpaper, from one room to a whole home.',
    faqs: [],
  },
  {
    slug: 'carpenter',
    guide: 'carpenter-joiner',
    name: 'Carpenter',
    plural: 'carpenters',
    service: 'carpentry',
    rate: 33,
    callout: 0,
    minHours: 2,
    intro:
      'Doors that stick or won\'t close, new internal doors, skirting, shelving, decking repairs and built-in storage.',
    faqs: [],
  },
  {
    slug: 'gardener',
    guide: 'gardener-landscaper',
    name: 'Gardener',
    plural: 'gardeners',
    service: 'gardening',
    rate: 30,
    callout: 0,
    minHours: 2,
    intro:
      'Lawn mowing, hedge trimming, weeding, garden tidy-ups and green waste removal.',
    faqs: [],
  },
  {
    slug: 'window-cleaner',
    guide: 'window-cleaner',
    name: 'Window cleaner',
    plural: 'window cleaners',
    service: 'window cleaning',
    rate: 25,
    callout: 0,
    minHours: 1,
    intro: 'Inside and outside window cleaning, frames, sills and conservatories.',
    faqs: [],
  },
  {
    slug: 'gutter-cleaning',
    guide: 'gutter-fixer',
    name: 'Gutter cleaning and repair',
    plural: 'gutter cleaners',
    person: 'gutter cleaner',
    service: 'gutter cleaning and repair',
    rate: 30,
    callout: 20,
    minHours: 2,
    intro:
      'Blocked and overflowing gutters, leaking joints, downpipes and small gutter repairs.',
    faqs: [],
  },
  {
    slug: 'removals',
    guide: 'removals',
    name: 'Removals',
    plural: 'removal teams',
    person: 'removal team',
    service: 'removals',
    rate: 62,
    callout: 0,
    minHours: 2,
    intro:
      'Man and van, small moves, furniture delivery and full house moves with a team.',
    faqs: [],
  },
  {
    slug: 'roofer',
    guide: 'roofer',
    name: 'Roofer',
    plural: 'roofers',
    service: 'roofing',
    rate: 40,
    callout: 30,
    minHours: 2,
    guidePrice: true,
    intro:
      'Slipped or missing tiles, leaks, flashing, flat roof repairs and roof inspections.',
    faqs: [],
  },
  {
    slug: 'builder',
    guide: 'builder',
    name: 'Builder',
    plural: 'builders',
    service: 'building work',
    rate: 36,
    callout: 0,
    minHours: 4,
    guidePrice: true,
    intro:
      'Brickwork, garden walls, plastering patches, small structural repairs and general building work.',
    faqs: [],
  },
];

/**
 * Towns. Keep only the places Fixmet actually covers, or customers will find
 * pages for areas where nobody can come.
 * districts: postcode districts shown on the page (local relevance for search).
 * partOf: a borough served as part of a bigger live city (Croydon is London).
 * live: Fixmet takes bookings here. Other towns show a "Coming soon" badge
 *   and expected prices, and keep their pages for search. When a city opens,
 *   also switch it on in Admin → Settings → Service area ("Live in ...").
 * priceLevel: rough price level against the UK figures (100 = the same),
 *   for towns without researched prices. An estimate from regional trade
 *   rates, to be checked against local firms before launch.
 * londonShare: for dearer towns near London (Bristol, Reading): how far
 *   prices sit between the UK figures (0) and each trade's London prices (1),
 *   so they never go above London.
 */
export const towns = [
  {
    slug: 'london',
    name: 'London',
    region: 'Greater London',
    london: true,
    live: true,
    districts: ['E1', 'E8', 'N1', 'N7', 'NW1', 'NW6', 'SE1', 'SE15', 'SW2', 'SW11', 'W2', 'W12'],
    areas: ['Hackney', 'Islington', 'Camden', 'Southwark', 'Lambeth', 'Wandsworth', 'Westminster', 'Tower Hamlets'],
    near: ['croydon', 'reading'],
  },
  {
    slug: 'croydon',
    name: 'Croydon',
    region: 'Greater London',
    london: true,
    live: true,
    partOf: 'London',
    districts: ['CR0', 'CR2', 'CR7', 'CR8', 'SE25'],
    areas: ['South Croydon', 'Thornton Heath', 'Purley', 'Addiscombe', 'Selhurst'],
    near: ['london'],
  },
  {
    slug: 'cardiff',
    name: 'Cardiff',
    region: 'Wales',
    live: true,
    districts: ['CF3', 'CF5', 'CF10', 'CF11', 'CF14', 'CF23', 'CF24'],
    areas: ['City Centre', 'Cathays', 'Roath', 'Canton', 'Pontcanna', 'Llandaff', 'Whitchurch', 'Splott'],
    near: ['bristol'],
  },
  {
    slug: 'manchester',
    name: 'Manchester',
    region: 'Greater Manchester',
    priceLevel: 100,
    districts: ['M1', 'M4', 'M14', 'M15', 'M16', 'M20', 'M21', 'M50'],
    areas: ['City Centre', 'Didsbury', 'Chorlton', 'Fallowfield', 'Salford Quays', 'Ancoats'],
    near: ['liverpool', 'leeds', 'sheffield'],
  },
  {
    slug: 'birmingham',
    name: 'Birmingham',
    region: 'West Midlands',
    priceLevel: 98,
    districts: ['B1', 'B5', 'B13', 'B15', 'B17', 'B29', 'B30'],
    areas: ['City Centre', 'Edgbaston', 'Moseley', 'Harborne', 'Selly Oak', 'Kings Heath'],
    near: ['leicester', 'nottingham'],
  },
  {
    slug: 'leeds',
    name: 'Leeds',
    region: 'West Yorkshire',
    priceLevel: 97,
    districts: ['LS1', 'LS2', 'LS6', 'LS7', 'LS8', 'LS11', 'LS17'],
    areas: ['City Centre', 'Headingley', 'Chapel Allerton', 'Roundhay', 'Kirkstall'],
    near: ['manchester', 'sheffield'],
  },
  {
    slug: 'liverpool',
    name: 'Liverpool',
    region: 'Merseyside',
    priceLevel: 95,
    districts: ['L1', 'L3', 'L8', 'L15', 'L17', 'L18'],
    areas: ['City Centre', 'Toxteth', 'Wavertree', 'Allerton', 'Aigburth'],
    near: ['manchester'],
  },
  {
    slug: 'sheffield',
    name: 'Sheffield',
    region: 'South Yorkshire',
    priceLevel: 95,
    districts: ['S1', 'S2', 'S7', 'S10', 'S11'],
    areas: ['City Centre', 'Ecclesall', 'Crookes', 'Nether Edge', 'Hillsborough'],
    near: ['leeds', 'manchester', 'nottingham'],
  },
  {
    slug: 'bristol',
    name: 'Bristol',
    region: 'South West',
    londonShare: 0.4,
    districts: ['BS1', 'BS3', 'BS6', 'BS7', 'BS8', 'BS16'],
    areas: ['City Centre', 'Clifton', 'Redland', 'Bedminster', 'Bishopston', 'Fishponds'],
    near: ['cardiff', 'reading'],
  },
  {
    slug: 'nottingham',
    name: 'Nottingham',
    region: 'East Midlands',
    priceLevel: 96,
    districts: ['NG1', 'NG2', 'NG5', 'NG7', 'NG9'],
    areas: ['City Centre', 'West Bridgford', 'Beeston', 'Sherwood', 'Lenton'],
    near: ['leicester', 'sheffield', 'birmingham'],
  },
  {
    slug: 'leicester',
    name: 'Leicester',
    region: 'East Midlands',
    priceLevel: 96,
    districts: ['LE1', 'LE2', 'LE3', 'LE4', 'LE5'],
    areas: ['City Centre', 'Clarendon Park', 'Stoneygate', 'Belgrave', 'Aylestone'],
    near: ['nottingham', 'birmingham'],
  },
  {
    slug: 'reading',
    name: 'Reading',
    region: 'Berkshire',
    londonShare: 0.6,
    districts: ['RG1', 'RG2', 'RG4', 'RG6', 'RG30'],
    areas: ['Town Centre', 'Caversham', 'Earley', 'Tilehurst', 'Whitley'],
    near: ['london', 'bristol'],
  },
];

/**
 * London boroughs with their own pages for the most-booked trades
 * (/plumber/camden/, /areas/camden/). Each needs real local detail (its
 * postcodes, neighbourhoods and homes), never just a swapped place name:
 * Google treats copy-and-paste place pages as spam. Prices are London prices.
 * trades: the trade pages built for the borough. near: neighbouring boroughs.
 */
export const boroughs = [
  {
    slug: 'camden',
    name: 'Camden',
    districts: ['NW1', 'NW3', 'NW5', 'NW6', 'WC1'],
    areas: ['Camden Town', 'Kentish Town', 'Hampstead', 'Belsize Park', 'Kilburn', 'Bloomsbury'],
    near: ['islington', 'westminster'],
    note: 'Camden is mostly Victorian and Georgian terraces, mansion blocks and houses split into flats, from Kentish Town to Hampstead. Older pipework, shared drains and original sash windows mean leaks, blockages and small repairs come up often, and many streets are conservation areas, so changes to the outside of a home can need council permission.',
  },
  {
    slug: 'islington',
    name: 'Islington',
    districts: ['N1', 'N4', 'N5', 'N7', 'N19', 'EC1'],
    areas: ['Angel', 'Highbury', 'Holloway', 'Archway', 'Canonbury', 'Clerkenwell'],
    near: ['camden', 'hackney'],
    note: 'Islington packs Georgian squares in Canonbury and Barnsbury, Victorian terraces in Highbury and Holloway, and a lot of converted flats. In converted houses one leak can reach the flat below, so a fast fix matters, and older wiring in period homes is a common reason to call an electrician.',
  },
  {
    slug: 'hackney',
    name: 'Hackney',
    districts: ['E2', 'E5', 'E8', 'E9', 'N16'],
    areas: ['Dalston', 'Hackney Central', 'Stoke Newington', 'Homerton', 'Clapton', 'Hoxton'],
    near: ['islington', 'tower-hamlets'],
    note: 'Hackney mixes Victorian terraces in Stoke Newington and Clapton with new-build flats around Dalston and Hoxton. Many homes are rented or shared, so quick fixes to taps, toilets, sockets and lights, and end-of-tenancy cleans, are among the jobs people need most.',
  },
  {
    slug: 'tower-hamlets',
    name: 'Tower Hamlets',
    districts: ['E1', 'E2', 'E3', 'E14'],
    areas: ['Whitechapel', 'Bethnal Green', 'Bow', 'Canary Wharf', 'Limehouse', 'Wapping'],
    near: ['hackney', 'southwark'],
    note: 'Tower Hamlets has many modern blocks and towers around Canary Wharf and the river, warehouse conversions in Wapping and Limehouse, and older terraces in Bow and Bethnal Green. In a block, add the entry code, concierge and parking details in the app\'s access notes so the pro gets in first time.',
  },
  {
    slug: 'southwark',
    name: 'Southwark',
    districts: ['SE1', 'SE5', 'SE15', 'SE16', 'SE22'],
    areas: ['Bermondsey', 'Peckham', 'Camberwell', 'East Dulwich', 'Rotherhithe', 'Borough'],
    near: ['lambeth', 'tower-hamlets'],
    note: 'Southwark runs from riverside flats and warehouse conversions in Bermondsey and Rotherhithe to Victorian family houses in Peckham, Camberwell and East Dulwich. Older houses often need drain, gutter and leak work, while flats call for quick plumbing and electrical fixes.',
  },
  {
    slug: 'lambeth',
    name: 'Lambeth',
    districts: ['SE11', 'SW2', 'SW4', 'SW8', 'SW9', 'SW16'],
    areas: ['Brixton', 'Clapham', 'Stockwell', 'Vauxhall', 'Kennington', 'Streatham'],
    near: ['southwark', 'wandsworth'],
    note: 'Lambeth is mostly Victorian and Edwardian houses, many split into flats, in Brixton, Clapham, Stockwell and Streatham, with newer flats by the river in Vauxhall. Shared plumbing in converted houses and older electrics are behind many of the call-outs here.',
  },
  {
    slug: 'wandsworth',
    name: 'Wandsworth',
    districts: ['SW11', 'SW12', 'SW15', 'SW17', 'SW18'],
    areas: ['Battersea', 'Balham', 'Clapham Junction', 'Putney', 'Tooting', 'Earlsfield'],
    near: ['lambeth', 'westminster'],
    note: 'Wandsworth has rows of Victorian and Edwardian family houses in Battersea, Balham, Tooting and Earlsfield, many with loft conversions and kitchen extensions, plus flats along the river at Putney. Jobs here range from leaking taps and tripping fuses to decorating and odd jobs after building work.',
  },
  {
    slug: 'westminster',
    name: 'Westminster',
    districts: ['W1', 'W2', 'W9', 'NW8', 'SW1'],
    areas: ['Marylebone', 'Paddington', 'Maida Vale', 'St John\'s Wood', 'Pimlico', 'Soho'],
    near: ['camden', 'wandsworth'],
    note: 'Westminster is largely mansion blocks, period houses and listed buildings in Marylebone, Maida Vale, Pimlico and St John\'s Wood. Parking is tight and blocks often have porters or set working hours, so put parking and access details in the app\'s access notes when you book.',
  },
];
/** Trades with a page in every borough above. */
export const boroughTrades = ['plumber', 'electrician', 'handyman', 'cleaner'];

/**
 * Emergency pages (/emergency-plumber/london/): Instant jobs for urgent
 * problems. Only for trades Fixmet can send straight away, in live cities.
 * jobKeys: price-guide jobs shown as typical emergencies. steps: what to do
 * while waiting. notCovered: who to call instead, for what Fixmet can't do.
 */
export const emergencies = [
  {
    slug: 'emergency-plumber',
    trade: 'plumber',
    towns: ['london', 'cardiff'],
    problems: 'a burst pipe, a leak through the ceiling, a blocked or overflowing toilet, or no water to a tap',
    jobKeys: ['burst-pipe', 'fix-leak', 'unblock-drain', 'toilet-repair', 'leak-detection', 'stopcock'],
    steps: [
      'Turn off the water at the stopcock. It is usually under the kitchen sink, or where the water pipe comes into your home.',
      'If water is near sockets, lights or the fuse box, switch the electricity off at the fuse box, but only if you can reach it without standing in water.',
      'Open the cold taps to drain the pipes, and catch drips with towels and buckets.',
      'Take photos of the leak or blockage. Send them in the app for your price, and keep them for your insurer.',
    ],
    notCovered: 'Smell gas? Leave the house, don\'t use light switches, and call the National Gas Emergency Service on 0800 111 999. Fixmet doesn\'t do gas or boiler work. No water in the whole street? Call your water company.',
  },
  {
    slug: 'emergency-electrician',
    trade: 'electrician',
    towns: ['london', 'cardiff'],
    problems: 'a fuse or trip switch that keeps tripping, no power to part of your home, or a sparking, scorched or buzzing socket',
    jobKeys: ['tripping-fuse', 'socket-switch', 'light-fitting', 'fuse-box', 'new-socket'],
    steps: [
      'If you smell burning or see sparks or scorch marks, switch off the main switch at the fuse box (consumer unit), if it is safe and dry to reach.',
      'If a trip switch keeps going off, unplug everything on that circuit and reset it. If it trips again with nothing plugged in, leave it off.',
      'Check whether your neighbours have power. If the whole street is dark, it\'s a power cut: call 105, free, for your network operator.',
      'Don\'t touch damaged cables or a wet socket, and keep children and pets away.',
    ],
    notCovered: 'Someone has had an electric shock, or there is a fire: call 999. A power cut in your street: call 105.',
  },
];

/**
 * Cardiff districts, built like the London boroughs (/plumber/roath/,
 * /areas/roath/) at Cardiff prices, for the same trades (boroughTrades).
 * Each needs its own postcodes, neighbourhoods and a note on local homes.
 */
export const cardiffDistricts = [
  {
    slug: 'roath',
    name: 'Roath',
    districts: ['CF24', 'CF23'],
    areas: ['Roath Park', 'Penylan', 'Albany Road', 'Plasnewydd', 'Adamsdown'],
    near: ['cathays', 'cardiff-bay'],
    note: 'Roath is mostly Victorian and Edwardian terraces around Albany Road and City Road, with bigger family houses near Roath Park and Penylan. Many are shared or rented, so dripping taps, blocked sinks, faulty sockets and lights, and cleans between tenants are everyday jobs here.',
  },
  {
    slug: 'cathays',
    name: 'Cathays',
    districts: ['CF24', 'CF10', 'CF14'],
    areas: ['Cathays Park', 'Maindy', 'Gabalfa', 'Crwys Road', 'Woodville Road'],
    near: ['roath', 'whitchurch'],
    note: 'Cathays is packed with Victorian terraces near Cardiff University, and many are student houses. Landlords and tenants need quick repairs during the year and end-of-tenancy cleans and fixes over the summer, when most tenancies change.',
  },
  {
    slug: 'canton',
    name: 'Canton and Pontcanna',
    districts: ['CF5', 'CF11'],
    areas: ['Canton', 'Pontcanna', 'Victoria Park', 'Cowbridge Road East', 'Leckwith'],
    near: ['llandaff', 'cardiff-bay'],
    note: 'Canton has rows of Victorian terraces off Cowbridge Road East, and Pontcanna has larger townhouses near Llandaff Fields, many split into flats. Older plumbing, original fireplaces and high ceilings mean leaks, electrics and decorating jobs come up often.',
  },
  {
    slug: 'llandaff',
    name: 'Llandaff',
    districts: ['CF5'],
    areas: ['Llandaff Village', 'Llandaff North', 'Danescourt', 'Fairwater'],
    near: ['canton', 'whitchurch'],
    note: 'Llandaff mixes old stone cottages and Victorian villas around the cathedral, which is a conservation area, with post-war and newer family homes in Danescourt and Fairwater. Gardens, gutters and general repairs are common jobs alongside plumbing and electrics.',
  },
  {
    slug: 'whitchurch',
    name: 'Whitchurch and Rhiwbina',
    districts: ['CF14'],
    areas: ['Whitchurch', 'Rhiwbina', 'Heath', 'Birchgrove', 'Coryton'],
    near: ['llandaff', 'cathays'],
    note: 'Whitchurch, Rhiwbina and Heath are mostly 1920s to 1960s semi-detached family houses with gardens, including the Rhiwbina garden village. Typical jobs are bathroom and kitchen plumbing, extra sockets and lights, handyman fixes and regular cleaning.',
  },
  {
    slug: 'cardiff-bay',
    name: 'Cardiff Bay',
    districts: ['CF10', 'CF11'],
    areas: ['Butetown', 'Atlantic Wharf', 'Grangetown', 'Cardiff Bay waterfront', 'Ocean Park'],
    near: ['roath', 'canton'],
    note: 'Cardiff Bay is mostly modern apartment blocks along the waterfront, with older terraces in Grangetown and Butetown. In a block, add the entry code, concierge and parking details in the app\'s access notes so the pro can get in first time.',
  },
];
