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
  // Business phone, the same on every listing (Google, Bing, directories).
  // tel is for links and schema; phoneDisplay is how pages show it.
  phone: '+44 7901 107697',
  phoneDisplay: '07901 107697',
  // The one way general pages, schema and llms.txt say where Fixmet works. It
  // doesn't list cities, because more keep opening (owner, 1 Jan 2027). Keep it
  // the same as the description on Google, Bing and directory listings.
  areaLine: 'a growing number of UK cities',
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
    companiesHouseUrl: 'https://find-and-update.company-information.service.gov.uk/company/17008216',
  },
  // Verified official social profiles (used in Organization.sameAs and footer).
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/fixmet-solution/' },
    { name: 'Instagram', url: 'https://www.instagram.com/fixmetuk/' },
    { name: 'Facebook', url: 'https://www.facebook.com/fixmetuk/' },
  ],
  // Directory and review profiles (used in Organization.sameAs and in the footer).
  profiles: [
    { name: 'Trustpilot', url: 'https://uk.trustpilot.com/review/fixmet.co.uk' },
    { name: 'Yell', url: 'https://www.yell.com/biz/fixmet-cardiff-11074403/' },
  ],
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
        'Yes, if one is free nearby. Choose "Instant" in the app and we offer the job to available plumbers near you straight away. Instant jobs cost 5% more in London and 15% more in Cardiff. You can also pick a time that suits you.',
      ],
    ],
  },
  {
    slug: 'electrician',
    guide: 'electrician',
    name: 'Electrician',
    plural: 'electricians',
    service: 'electrical work',
    rate: 48,
    callout: 20,
    minHours: 1,
    intro:
      'Sockets, switches and lights that stopped working, new light fittings, ceiling fans and fault finding.',
    faqs: [
      [
        'What about bigger electrical work?',
        'New circuits, consumer units (fuse boxes) and work in bathrooms are notifiable under Part P of the Building Regulations and must be certified. Describe this in your request, and before work starts ask the electrician to confirm how it will be certified.',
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
    soon: true,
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
    // Site search: any postcode in these London postal areas matches London.
    postcodeAreas: ['E', 'EC', 'N', 'NW', 'SE', 'SW', 'W', 'WC'],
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
    // Site search only matches these districts (CR3, CR4 and CR6 are outside Croydon).
    searchPostcodes: ['CR0', 'CR2', 'CR5', 'CR7', 'CR8', 'SE25'],
    areas: ['South Croydon', 'Thornton Heath', 'Purley', 'Addiscombe', 'Selhurst', 'Selsdon'],
    near: ['london'],
  },
  {
    slug: 'cardiff',
    name: 'Cardiff',
    region: 'Wales',
    live: true,
    districts: ['CF3', 'CF5', 'CF10', 'CF11', 'CF14', 'CF23', 'CF24'],
    // Site search only matches Cardiff's own districts (CF45, CF62 etc. are other towns).
    searchPostcodes: ['CF3', 'CF5', 'CF10', 'CF11', 'CF14', 'CF15', 'CF23', 'CF24'],
    areas: ['City Centre', 'Cathays', 'Roath', 'Canton', 'Pontcanna', 'Llandaff', 'Whitchurch', 'Splott'],
    near: ['bristol'],
  },
  {
    slug: 'birmingham',
    name: 'Birmingham',
    region: 'West Midlands',
    live: true,
    priceLevel: 98,
    districts: ['B1', 'B5', 'B13', 'B15', 'B17', 'B29', 'B30'],
    areas: ['City Centre', 'Edgbaston', 'Moseley', 'Harborne', 'Selly Oak', 'Kings Heath'],
    near: ['leicester', 'nottingham'],
  },
  {
    slug: 'sheffield',
    name: 'Sheffield',
    region: 'South Yorkshire',
    live: true,
    // Only plumbing is open in Sheffield so far (backend "Trades open in Sheffield").
    liveTrades: ['plumber'],
    priceLevel: 95,
    districts: ['S1', 'S2', 'S7', 'S10', 'S11'],
    areas: ['City Centre', 'Ecclesall', 'Crookes', 'Nether Edge', 'Hillsborough'],
    near: ['leeds', 'manchester', 'nottingham'],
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
 * London boroughs, each with one page covering the most-booked trades
 * (/areas/camden/). Each needs real local detail (its
 * postcodes, neighbourhoods and homes), never just a swapped place name:
 * Google treats copy-and-paste place pages as spam. Prices are London prices.
 * There are no separate trade pages per borough: they were merged into the
 * area page in January 2027. near: neighbouring boroughs.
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
/** Trades covered on every borough and district page. */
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
    towns: ['london', 'croydon', 'cardiff', 'birmingham', 'sheffield'],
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
    towns: ['london', 'croydon', 'cardiff', 'birmingham'],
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
 * Cardiff districts, built like the London boroughs
 * (/areas/roath/) at Cardiff prices, for the same trades (boroughTrades).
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

/**
 * Job pages (/plumber/london/blocked-drain/): one common job in a live city,
 * for searches like "blocked drain London". Prices come from the price
 * guide (jobKeys); everything else is written per job so no two pages read
 * alike. Only jobs people search for by name; add more when Search Console
 * shows demand.
 * towns: cities with this page, when not just London and Cardiff.
 * name: as people search it. what: what the job is. included: what the
 * price covers. time: usual time on site. factors: what moves the price.
 * tryFirst: safe checks before booking. faqs: questions for this job only.
 */
export const jobPages = [
  {
    slug: 'blocked-drain', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], guides: ['toilet-running-leaking-or-blocked'], jobKeys: ['unblock-drain', 'external-drain'],
    local: {
      birmingham: {
        heading: 'Blocked drains in Birmingham terraces',
        text: [
          'Many Birmingham terraces share a drain run along the backs of the houses, so a blockage further down can back up into several homes. If your neighbours\' drains are slow too, call Severn Trent: shared sewers are usually theirs to clear.',
          'Clearing a blocked sink, bath or toilet in Birmingham is usually {range:unblock-drain}, and an outside drain {range:external-drain}.',
        ],
      },
      sheffield: {
        heading: 'Blocked drains in Sheffield homes',
        text: [
          'On steep Sheffield streets the drain from a terrace can run a long way downhill to the sewer, often under the yard or a shared path. If several houses back up at once, call Yorkshire Water before you book, because a shared sewer may be blocked.',
          'Clearing a blocked sink, bath or toilet in Sheffield is usually {range:unblock-drain}, and an outside drain {range:external-drain}.',
        ],
      },
    },
    name: 'Blocked drain or toilet',
    what: 'A sink, bath, shower or toilet that drains slowly or not at all, or an outside drain that is backing up.',
    included: ['Clearing the blockage with plungers, augers or drain rods', 'Checking the water runs away freely afterwards', 'Advice if the problem is further down the pipe'],
    time: 'Usually 30 to 90 minutes.',
    factors: ['Whether the blockage is inside (a sink or toilet) or in an outside drain', 'How far down the pipe it is', 'Whether a camera survey is needed to find a collapsed or root-blocked pipe'],
    tryFirst: ['Use a plunger on sinks and toilets, with the overflow covered by a damp cloth', 'Pour hot (not boiling) water down a greasy kitchen sink', 'Never mix drain cleaners, and don\'t use them on a fully blocked toilet'],
    faqs: [['Who pays for a blocked shared drain?', 'Inside your boundary the pipe is usually yours to fix. Shared sewers and drains outside your property are usually the water company\'s. If several homes back up at once, call your water company first.']],
  },
  {
    slug: 'leak-repair', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], guides: ['hidden-water-leak', 'burst-pipe-what-to-do', 'frozen-pipes-prevent-and-thaw'], jobKeys: ['fix-leak', 'burst-pipe', 'leak-detection'],
    local: {
      cardiff: {
        heading: 'Leaks in Cardiff terraces and flats',
        text: [
          'In Cathays, Roath and Canton terraces the kitchen and bathroom are often in a back extension, so the pipes run a long way from where the water comes in, and the stopcock can be at the front of the house. In Cardiff Bay apartments, the main valve may be in a hall cupboard or a locked service area.',
          'Fixing a leak you can see in Cardiff is usually {range:fix-leak}. If the whole street has no water or low pressure, check with Dŵr Cymru Welsh Water before you book, because the problem may not be in your home.',
        ],
        faqs: [['Who do I call if my Cardiff street has no water?', 'Check with Dŵr Cymru Welsh Water first. If your neighbours have water and you don\'t, check your stopcock, then book a plumber.']],
      },
      birmingham: {
        heading: 'Leaks in Birmingham terraces and flats',
        text: [
          'In Victorian terraces in Moseley, Kings Heath and Handsworth the water often comes in through the cellar, where old lead or iron pipe can still be in use. A leak there may go unnoticed until the cellar floor is wet, so check it if your bill or water pressure changes.',
          'Fixing a leak you can see in Birmingham is usually {range:fix-leak}. If the whole street has no water or low pressure, check with Severn Trent first.',
        ],
        faqs: [['Is old lead pipe a problem in a Birmingham house?', 'Lead supply pipes are still found in some older homes, often in the cellar or under the front path. A plumber can tell you if yours is lead; the part inside your boundary is usually yours to replace, and Severn Trent can advise on the rest.']],
      },
      sheffield: {
        heading: 'Leaks and frozen pipes in Sheffield',
        text: [
          'On Sheffield\'s higher, colder streets, pipes in a cellar, loft or outside wall are the first to freeze, and a split pipe often only starts leaking once it thaws. Find your stopcock, usually in the cellar of a terrace, before the first hard frost.',
          'Fixing a leak you can see in Sheffield is usually {range:fix-leak}, and a burst pipe {range:burst-pipe}. If the whole street has no water, check with Yorkshire Water first.',
        ],
        faqs: [['What should I do when a frozen pipe thaws and leaks?', 'Turn the water off at the stopcock straight away, switch off electrics near the leak if it is safe to reach the fuse box, and catch the water. Then book a plumber to replace the split section.']],
      },
    },
    name: 'Leak repair',
    what: 'A dripping pipe joint, a leak under the sink, a tap that won\'t stop, or water coming through a ceiling.',
    included: ['Finding where the water is coming from', 'Repairing or replacing the leaking joint, valve or short length of pipe', 'Testing the repair with the water back on'],
    time: 'Usually 1 to 2 hours. Hidden leaks behind walls or under floors take longer.',
    factors: ['Whether the leak is visible or hidden', 'Access: under floors, behind tiles or in a ceiling', 'Parts: valves, fittings and pipe are added at trade prices'],
    tryFirst: ['Turn off the water at the stopcock', 'If water is near electrics, switch off at the fuse box if it is safe and dry to reach', 'Photograph the leak for your price and your insurer'],
    faqs: [['Is a leak from the flat upstairs my job to fix?', 'Usually not. Tell your neighbour or the building\'s managing agent straight away. You can still book a plumber to stop damage on your side.']],
  },
  {
    slug: 'toilet-repair', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], guides: ['toilet-running-leaking-or-blocked'], jobKeys: ['toilet-repair', 'toilet-fit'],
    local: {
      cardiff: {
        heading: 'Toilet repairs in Cardiff homes and student lets',
        text: [
          'Many Cardiff terraces have the toilet in a back extension or a downstairs bathroom, and shared student houses in Cathays and Roath often have two or three toilets in heavy use. A cistern that keeps running wastes water and can raise a metered bill.',
          'Fixing a running or leaking toilet in Cardiff is usually {range:toilet-repair}. If you rent, tell your landlord or agent first: toilet repairs are usually theirs to arrange.',
        ],
        faqs: [['Should a student or the landlord book a toilet repair in Cardiff?', 'Usually the landlord or agent, as they are responsible for the plumbing. Tell them in writing, with photos. If it is leaking, turn off the isolating valve on the pipe to the cistern.']],
      },
    },
    name: 'Toilet repair',
    what: 'A toilet that keeps running, won\'t flush, leaks at the base or refills slowly.',
    included: ['Repairing or replacing the flush valve, fill valve or seals', 'Fixing leaks at the cistern or pan connector', 'Checking it flushes and refills properly'],
    time: 'Usually 45 minutes to 1.5 hours.',
    factors: ['The type of cistern (close-coupled, concealed or back-to-wall)', 'Whether parts are standard or need ordering', 'Replacing the whole toilet instead of repairing it'],
    tryFirst: ['Lift the cistern lid and check the float is not stuck', 'Turn off the isolating valve on the pipe to the cistern to stop a constant run'],
    faqs: [['Can you fix a concealed cistern?', 'Yes, if there is an access panel. Without one, the panel or boxing may need to be opened, which takes longer and is shown in your price.']],
  },
  {
    slug: 'tap-replacement', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], guides: ['dripping-tap-fix-or-replace'], jobKeys: ['replace-tap', 'outside-tap'],
    local: {
      london: {
        heading: 'Leaking and dripping taps in London',
        text: [
          'Most of London has hard water, and limescale wears out the washer or cartridge inside a tap. A drip from the spout is often a repair, not a new tap. Repairing a leaking tap in London is usually {range:fix-leak}, and fitting a new one that you supply is usually {range:replace-tap}.',
          'Send a photo of the whole tap and one of the pipes underneath to see a fixed price in about a minute. In a flat, find out whether your stopcock or isolating valves turn off only your home.',
        ],
        faqs: [['How much does it cost to fix a leaking tap in London?', 'Usually {range:fix-leak} with Fixmet, plus any parts such as a cartridge. Replacing the tap is usually {range:replace-tap} for labour, and you supply the tap.']],
      },
    },
    name: 'Tap replacement',
    what: 'Swapping a kitchen or bathroom tap, or fitting a new outside tap.',
    included: ['Removing the old tap', 'Fitting your new tap and connecting it', 'Checking for leaks'],
    time: 'Usually 1 to 2 hours.',
    factors: ['Access under the sink or basin', 'Old, seized fittings that need cutting out', 'New isolating valves if there are none'],
    tryFirst: ['Buy the tap before booking, and check its tails fit your sink or basin', 'Clear the cupboard under the sink'],
    faqs: [['Do I supply the tap?', 'Yes, the price is for labour. The plumber brings small fittings, added at trade prices.']],
  },
  {
    slug: 'radiator-fitting', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], jobKeys: ['fit-radiator', 'power-flush'],
    name: 'Radiator fitting',
    what: 'Replacing an old radiator, moving one, or fitting a new one on existing pipes.',
    included: ['Draining the system as needed', 'Fitting the radiator and valves', 'Refilling, bleeding and checking for leaks'],
    time: 'Usually 2 to 4 hours for one radiator.',
    factors: ['Whether the new radiator fits the old pipe positions', 'Moving or extending pipes', 'System type (combi or tank)'],
    tryFirst: ['Measure the distance between the old valves before buying a new radiator'],
    faqs: [['Do you work on boilers?', 'No. Fixmet doesn\'t do gas or boiler work. Radiators and pipework on the water side are fine.']],
  },
  {
    slug: 'eicr', trade: 'electrician', guides: ['eicr-landlords-guide'], jobKeys: ['eicr-flat', 'eicr'],
    local: {
      london: {
        heading: 'EICR certificate cost and rules for London landlords',
        text: [
          'Private landlords across London must hold a satisfactory Electrical Installation Condition Report (EICR) at least every five years under the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020, and give new tenants a copy before they move in.',
          'An EICR certificate cost in London is typically {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed home. Any C1 or C2 faults found must be repaired within 28 days, priced separately with your approval.',
        ],
        faqs: [['How much does an EICR certificate cost in London?', 'Typically {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed house or flat, with your exact fixed price shown in the app before booking.']],
      },
      cardiff: {
        title: 'EICR certificate cost in Cardiff from {from} | Fixmet',
        description: 'EICR certificates in Cardiff: {range:eicr-flat} for a studio or 1-bed flat, {range:eicr} for a 2–3 bed home. Fixed price before you book; pay when it\'s done.',
        heading: 'EICR certificate cost and rules for Cardiff landlords',
        // Extra sections under the local advice: [heading, HTML].
        more: [
          ['What the report tells you', '<p>Each fault gets a code. C1 means danger now, C2 means potentially dangerous, and FI means it needs further investigation. Any one of those makes the report unsatisfactory. C3 is only a recommendation, so a report with nothing but C3s still passes.</p><p>Once repairs are done, get written confirmation from the electrician and give the contract-holder a copy within 14 days. Our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a> goes through the codes.</p>'],
          ['Letting without a valid EICR', '<p>In Wales this is part of the fitness for human habitation rules, so a rented home without a valid report can count as unfit to live in. The report lasts five years, or less if the electrician sets an earlier date. Look for the next inspection date on your last one.</p>'],
          ['EICR, EIC or fixed wire testing?', '<p>"Fixed wire testing" is another name for the inspection behind an EICR, used mostly by offices and shops. An EIC is different: it covers new work, such as a new fuse box. Rent Smart Wales expects a full EICR for a rented home unless it\'s a new build.</p>'],
          ['Who can do the test', '<p>It has to be someone qualified to inspect and test. Ask which scheme the electrician is registered with, such as NICEIC or NAPIT, and look them up on that scheme\'s website before the visit.</p>'],
        ],
        text: [
          'In Wales, the Renting Homes (Wales) Act requires landlords to have the electrics tested at least every five years and to give the contract-holder a copy of the report within 14 days. Landlords also need to be registered with Rent Smart Wales.',
          'An EICR certificate cost in Cardiff is usually {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed home. Large shared student houses in Cathays and Roath have more circuits and take longer, so give the number of bedrooms and consumer units when you book.',
        ],
        faqs: [
          ['How much does an EICR certificate cost in Cardiff?', 'Typically {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed home. Bigger houses and HMOs in Cathays and Roath cost more, because they have more circuits. Repairs are priced separately.'],
          ['How often does a Cardiff rental need an EICR?', 'At least every five years under the Renting Homes (Wales) Act, or sooner if the last report says so. Give the contract-holder a copy of the report.'],
          ['When do I have to give my tenant the EICR in Wales?', 'Within 14 days of the day they can move in. If the test is done during the contract, it\'s within 14 days of the inspection.'],
          ['Is an EIC enough instead of an EICR?', 'Usually not for a rented home in Wales. An EIC covers new electrical work. Rent Smart Wales expects a full EICR unless the home is a new build.'],
        ],
      },
    },
    name: 'EICR electrical safety certificate',
    short: 'EICR certificate',
    faqName: 'an EICR certificate',
    noParts: true, // a test and a report, so no parts are added
    what: 'An Electrical Installation Condition Report: a full test of a home\'s wiring. Landlords in England and Wales need one at least every 5 years.',
    included: ['Inspecting and testing each circuit, the fuse box and a sample of sockets and lights', 'A written report with any faults coded C1, C2, C3 or FI', 'Advice on what needs fixing'],
    time: 'Usually 2 to 4 hours, depending on the size of the home.',
    factors: ['Number of bedrooms and circuits', 'Access to the fuse box and loft', 'Repairs found during the test are priced separately'],
    tryFirst: ['Make sure the electrician can reach the fuse box and every room', 'Tell tenants the power will be off for short periods'],
    faqs: [['Do I need an EICR as a landlord?', 'Yes. Private landlords in England and Wales must have the electrics tested at least every 5 years and give tenants a copy of the report.']],
  },
  {
    slug: 'socket-installation', trade: 'electrician', jobKeys: ['new-socket', 'socket-switch'],
    local: {
      london: {
        heading: 'Electrical socket installation cost in London',
        text: [
          'Replacing a broken, loose or scorched socket or switch in London is usually {range:socket-switch}, while adding a brand-new double socket spurred off an existing ring circuit is usually {range:new-socket}. Chasing cable into Victorian brick or lath-and-plaster walls takes longer than surface trunking or hollow plasterboard.',
          'Send a photo of the wall and the nearest existing socket, plus a closed-cover photo of your consumer unit, to see a fixed London price in about a minute.',
        ],
        faqs: [['How much does electrical socket installation cost in London?', 'Swapping an existing socket or switch is typically {range:socket-switch}, and installing a new socket on an existing circuit is usually {range:new-socket} before parts.']],
      },
      cardiff: {
        heading: 'Socket installation in Cardiff terraces and flats',
        text: [
          'Older terraces in Roath, Cathays and Canton often have only one single socket per bedroom, leading to overloaded extension leads. Adding a new double socket in Cardiff is usually {range:new-socket}, and replacing an existing socket or switch {range:socket-switch}.',
          'Say whether the wall is solid stone/brick or plasterboard, and photograph your consumer unit so the electrician can see whether the circuit has RCD protection.',
        ],
      },
    },
    name: 'Socket installation',
    what: 'Adding a new socket, or replacing a broken, loose or scorched socket or switch.',
    included: ['Fitting the socket or switch', 'Running cable from the nearest circuit for a new socket', 'Testing the circuit afterwards'],
    time: 'Usually 1 to 2 hours.',
    factors: ['Surface or chased-in cable', 'Distance from the nearest circuit', 'Upgrading to USB or double sockets'],
    tryFirst: ['Stop using a socket that is warm, scorched or crackling, and switch off its circuit'],
    faqs: [['Can you add a socket in a kitchen or bathroom?', 'Kitchens yes. Bathrooms have strict rules about distance from water; the electrician will tell you what is allowed.']],
  },
  {
    slug: 'fuse-box-replacement', trade: 'electrician', guides: ['electricity-keeps-tripping'], jobKeys: ['fuse-box', 'tripping-fuse'],
    local: {
      cardiff: {
        heading: 'Consumer unit replacement in Cardiff',
        text: [
          'Upgrading an old fuse box to a modern 18th Edition consumer unit with RCD or RCBO protection in Cardiff is usually {range:fuse-box}. Older Victorian terraces in Roath, Cathays and Canton, and 1970s–80s homes in Danescourt and Fairwater, often upgrade their consumer unit after an EICR highlights missing RCD protection.',
          'Consumer unit replacement is notifiable under Part P of the Building Regulations in Wales. Ask your electrician to confirm NICEIC or NAPIT registration and certification before work begins.',
        ],
        faqs: [['How much does a consumer unit replacement cost in Cardiff?', 'Typically {range:fuse-box} in Cardiff, including fitting the new board, testing every circuit and certification, before any extra remedial repairs found on old circuits.']],
      },
      london: {
        heading: 'Consumer unit replacement in London',
        text: [
          'Replacing a fuse box with a modern consumer unit in London is usually {range:fuse-box}. In converted Victorian flats across Camden, Islington, Lambeth and Southwark, the main switch and meter are sometimes in a shared hallway — include photos of both your consumer unit and meter cupboard when booking.',
          'Full replacements are notifiable under Part P of the Building Regulations; confirm your electrician\'s NICEIC or NAPIT registration before work starts.',
        ],
      },
    },
    name: 'Fuse box replacement',
    titleName: 'Fuse box & consumer unit replacement',
    what: 'Replacing an old fuse box with a modern consumer unit with RCD protection, or finding why the electrics keep tripping.',
    included: ['Fitting a new consumer unit', 'Testing every circuit', 'Building regulations notification and a certificate for a full replacement'],
    time: 'Usually a full day for a replacement. Finding a trip fault takes 1 to 3 hours.',
    factors: ['Faults found on circuits during testing', 'Moving the fuse box', 'Home size and number of circuits'],
    tryFirst: ['If something trips, unplug everything on that circuit and reset it to find the faulty appliance'],
    faqs: [['Is a consumer unit the same as a fuse box?', 'Yes. Consumer unit is the electricians\' name for a fuse box. Modern ones have circuit breakers and RCD protection instead of rewireable fuses.'], ['Is my old fuse box dangerous?', 'Not always, but boxes without RCD protection don\'t meet today\'s standards. An EICR will show whether it needs replacing.']],
  },
  {
    slug: 'end-of-tenancy-cleaning', trade: 'cleaner', guides: ['end-of-tenancy-cleaning-checklist', 'landlord-checklist-between-tenants'], towns: ['london', 'cardiff', 'birmingham'], onTradePage: ['croydon'], jobKeys: ['eot-1bed', 'eot-2bed', 'eot-3bed', 'eot-4bed', 'oven-clean'],
    name: 'End of tenancy cleaning',
    what: 'A full clean when you move out, to the standard letting agents check against the inventory.',
    included: ['Kitchen, including inside cupboards, the hob and the outside of appliances', 'Bathrooms descaled', 'Skirting, doors, switches and inside windows', 'Floors vacuumed and mopped'],
    time: 'Usually 4 to 8 hours, with one or two cleaners.',
    factors: ['Number of bedrooms and bathrooms', 'Oven clean, carpets or windows outside', 'How much needs doing (heavy grease, limescale or mould)'],
    tryFirst: ['Book for after you have moved out, with the home empty', 'Have your inventory to hand to show what the agent will check'],
    faqs: [['Will this get my deposit back?', 'A thorough clean is the most common way to avoid deposit deductions, but the decision is the landlord\'s. If something is missed, tell us within 7 days.']],
  },
  {
    slug: 'oven-cleaning', trade: 'cleaner', jobKeys: ['oven-clean', 'oven-double', 'range-cooker'],
    local: {
      cardiff: {
        heading: 'Oven cleaning in Cardiff homes and rentals',
        text: [
          'A dirty oven is one of the most common reasons for deductions at the end of a tenancy. In shared student houses in Cathays and Roath, the oven is often used by several people all year, so book the oven clean with the end of tenancy clean, after everyone has moved out.',
          'Cleaning a single oven in Cardiff is usually {range:oven-clean}, and a range cooker {range:range-cooker}. Send a photo of the oven with the door open so the cleaner can judge how much build-up there is.',
        ],
        faqs: [['Is oven cleaning included in an end of tenancy clean in Cardiff?', 'Often, but check the quote. If it isn\'t, add it: a dirty oven is a common reason for deposit deductions.']],
      },
    },
    name: 'Oven cleaning',
    what: 'A deep clean of the oven inside and out, including racks, trays and the door glass.',
    included: ['Racks and trays soaked and cleaned', 'Inside, door glass and seals', 'Hob and extractor filters if asked'],
    time: 'Usually 1.5 to 3 hours.',
    factors: ['Single, double or range cooker', 'How heavy the grease is'],
    tryFirst: ['Let the oven cool fully before the cleaner arrives'],
    faqs: [['Do you use harsh chemicals?', 'Cleaners use oven-safe products and air the kitchen. Tell them about allergies or pets when you book.']],
  },
  {
    slug: 'deep-cleaning', trade: 'cleaner', jobKeys: ['deep-clean-2bed', 'regular-clean'],
    name: 'Deep cleaning',
    what: 'A top-to-bottom clean for a home that needs more than a regular tidy, before guests, after illness or before a regular clean starts.',
    included: ['Kitchen and bathrooms descaled and degreased', 'Dusting high and low, skirting and doors', 'Floors vacuumed and mopped'],
    time: 'Usually 5 to 7 hours for a 2-bed flat.',
    factors: ['Size of the home', 'Extras like the oven, fridge or inside windows'],
    tryFirst: ['Clear surfaces and floors so the cleaner can reach everything'],
    faqs: [['Do I need to provide cleaning products?', 'Add a note when you book saying whether you\'d like the cleaner to bring products, or use yours.']],
  },
  {
    slug: 'tv-mounting', trade: 'handyman', jobKeys: ['tv-mount', 'tv-mount-hidden'],
    name: 'TV wall mounting',
    what: 'Fixing your TV to the wall on a bracket, with the cables tidied or hidden.',
    included: ['Fixing the bracket level and secure for your wall type', 'Hanging the TV', 'Cable tidy, or hidden cables if you book that'],
    time: 'Usually 1 to 2 hours.',
    factors: ['Wall type (brick, plasterboard or stud)', 'Hiding cables in the wall', 'TV size and bracket type'],
    tryFirst: ['Buy a bracket rated for your TV\'s size and weight', 'Choose the height before the handyman arrives'],
    faqs: [['Can you mount a TV on plasterboard?', 'Often yes, with the right fixings or into the studs. The handyman checks the wall first and tells you if it isn\'t safe.']],
  },
  {
    slug: 'flat-pack-assembly', trade: 'handyman', jobKeys: ['flat-pack', 'half-day'],
    name: 'Flat-pack furniture assembly',
    what: 'Building wardrobes, beds, desks and drawers from IKEA and other flat-pack brands.',
    included: ['Assembling the furniture', 'Fixing tall units to the wall', 'Taking the packaging to your bins'],
    time: 'Around 1 hour for a small item; a wardrobe can take 2 to 3 hours.',
    factors: ['Number and size of items', 'Wardrobes with sliding doors', 'Wall fixing'],
    tryFirst: ['Unbox and check all the parts are there', 'Clear space in the room it goes in'],
    faqs: [['Can you do several items in one visit?', 'Yes. Book half a day of odd jobs for several items, and list them in the app.']],
  },
  {
    slug: 'door-repair', trade: 'carpenter', jobKeys: ['ease-door', 'hang-door-softwood'],
    name: 'Door repair and hanging',
    what: 'Fixing a door that sticks, drops or won\'t close, or hanging a new internal door.',
    included: ['Easing, planing or rehanging the door', 'Adjusting or replacing hinges', 'Fitting a new door with hinges and handle for a new hang'],
    time: 'Usually 1 to 3 hours per door.',
    factors: ['Easing an old door or hanging a new one', 'Fire doors and hardwood doors', 'Frames that are out of square'],
    tryFirst: ['Tighten the hinge screws; a dropped door is often just loose hinges'],
    faqs: [['Do you supply the door?', 'For a new softwood door the price includes it; for other doors you supply it and the carpenter fits it.']],
  },
  {
    slug: 'gutter-repair', trade: 'gutter-cleaning', guides: ['gutter-leaking-at-the-joint', 'blocked-gutters-signs-and-risks'], towns: [], onTradePage: ['london', 'croydon', 'cardiff', 'birmingham'], jobKeys: ['gutter-joint', 'repair-upvc-m', 'repair-cast-iron-m', 'downpipe-m'],
    name: 'Gutter repair',
    what: 'A gutter that drips at a join, sags or has come loose, or a cracked downpipe.',
    included: ['Labour for the repair in your booking', 'Work on the joint, gutter or downpipe you describe', 'Advice if more of the gutter needs replacing'],
    time: 'A single joint usually takes 1 to 2 hours. Longer lengths and cast iron take more time.',
    factors: ['How many joints or metres need repair', 'Plastic or cast-iron gutters', 'Height, and anything below such as a conservatory', 'Rotten fascia boards behind the gutter'],
    tryFirst: ['Check from the ground whether the gutter is blocked: a clean may be all it needs', 'Photograph the leak while it rains, if you can', 'Measure the damaged length from the ground, and don\'t climb up to it'],
    faqs: [
      ['Do I need a gutter repair or a clean?', 'Water pouring over the edge usually means a blockage. Drips from a join, a sagging length or a crack usually need a repair. If you\'re not sure, send photos of both.'],
      ['Can one joint be replaced without a new gutter?', 'Often, yes, if the gutter on each side is sound and a matching part is available. Old or unusual shapes can be harder to match.'],
    ],
  },
  {
    slug: 'roof-leak-repair', trade: 'roofer', towns: ['london', 'croydon', 'cardiff', 'birmingham'], jobKeys: ['roof-leak', 'slipped-tiles', 'make-safe', 'roof-inspection'],
    name: 'Roof leak repair',
    what: 'Water coming through a ceiling or into the loft, slipped or broken tiles, or a leak you need made safe before a full repair.',
    included: ['Finding where the water gets in, from the loft and the roof', 'Replacing slipped or broken tiles, or repairing the flashing or valley at fault', 'A temporary make-safe if a full repair has to wait'],
    time: 'Small tile repairs usually take 1 to 3 hours. Finding a hidden leak can take longer.',
    factors: ['Height and access: scaffold or a tower adds cost', 'Tiles, slate or a flat roof', 'Whether the leak is at a chimney, valley or flashing'],
    tryFirst: ['Put a bucket under the drip and move anything valuable', 'Check the loft with a torch for wet patches, and photograph them', 'Don\'t go on the roof yourself'],
    guides: ['roof-leaking-in-rain', 'leaking-garage-roof'],
    faqs: [['Is the price fixed for a roof repair?', 'Roofing prices are guides. Your photos give a guide price, and the roofer confirms it when they can see the roof, before any work starts.']],
  },
  {
    slug: 'flat-roof-repair', trade: 'roofer', towns: ['london', 'croydon', 'cardiff', 'birmingham'], jobKeys: ['roof-leak', 'flat-roof-m2', 'lead-flashing-m', 'roof-inspection'],
    name: 'Flat and garage roof repair',
    short: 'Flat roof repair',
    what: 'A leaking garage roof, extension or dormer: split or blistered felt, a failed patch, or flashing that has come away from the wall.',
    included: ['Finding the split, blister or failed joint', 'Patching felt, rubber (EPDM) or GRP, or re-dressing the flashing', 'Advice if the deck underneath is rotten and the roof needs replacing'],
    time: 'A patch repair is usually 2 to 4 hours. Replacing a whole garage roof is a bigger job, priced separately.',
    factors: ['How many square metres need patching', 'The roof covering: felt, rubber or GRP', 'Whether the boards underneath are sound', 'Old corrugated sheet roofs may contain asbestos and need a specialist'],
    tryFirst: ['Photograph the ceiling stain and, if safe from a ladder, the roof surface', 'Sweep leaves and standing water off the roof edge if you can do it safely from the ground', 'Note when it leaks: during rain, or only in heavy, wind-driven rain'],
    guides: ['leaking-garage-roof'],
    local: {
      croydon: {
        heading: 'Garage and flat roofs in Croydon',
        text: [
          'Many semi-detached and detached homes in Croydon, Selsdon, Sanderstead and Purley have a garage or rear extension with a felt flat roof. Felt usually lasts 10 to 20 years, so older roofs often split or blister at the joins and where the roof meets the house wall.',
          'Patching a flat roof in Croydon is usually {range:flat-roof-m2} per square metre, and finding and fixing a leak {range:roof-leak}. Croydon is priced at London rates.',
        ],
        faqs: [['Can a felt garage roof be patched, or does it need replacing?', 'A small split or blister can usually be patched. If the roof is soft underfoot, leaks in several places, or the felt is cracked all over, replacing it is often better value. The roofer will tell you which, with photos.']],
      },
    },
    faqs: [['Is the price fixed for a flat roof repair?', 'Roofing prices are guides. Your photos give a guide price, and the roofer confirms it on site before any work starts.']],
  },
  {
    slug: 'man-and-van', trade: 'removals', towns: ['london', 'cardiff', 'birmingham'], onTradePage: ['croydon'], jobKeys: ['few-items', 'move-1bed', 'move-2bed'],
    name: 'Man and van',
    what: 'A van and removal help for moving a few items, a studio or flat move, furniture collection or a student move.',
    included: ['Loading, transport and unloading for the items you list', 'Blankets and straps to protect furniture in transit', 'One or two people depending on the size of your move'],
    time: 'Minimum 2 hours for small moves; a 1-bed or 2-bed flat usually takes 3 to 6 hours.',
    factors: ['Number of heavy items, flights of stairs and lift access', 'Distance and travel time between addresses', 'Extra stops or dismantling large furniture'],
    tryFirst: ['Pack boxes and tape them shut before the van arrives', 'Check parking and lift bookings at both addresses', 'Photograph large furniture and tight staircases for an accurate price'],
    faqs: [
      ['Is a man and van cheaper than a full removal team?', 'For a few items, a student move or a 1-bed flat, yes — a 2-hour man and van booking is much cheaper than a full house move.'],
      ['Do you help carry items up stairs?', 'Yes. Tell us how many floors there are and whether there is a lift so the right team size is sent.'],
    ],
  },
  {
    slug: 'light-fitting', trade: 'electrician', towns: ['london', 'cardiff', 'birmingham'], jobKeys: ['light-fitting', 'fan-install'],
    name: 'Light fitting installation',
    short: 'Light fitting',
    what: 'Swapping a ceiling pendant, fitting a new chandelier or wall light, or replacing a bathroom extractor fan.',
    included: ['Safely isolating the circuit and removing the old fitting', 'Connecting and securing your new light fitting or extractor fan', 'Testing the switch and circuit afterwards'],
    time: 'Usually 45 minutes to 1.5 hours per fitting.',
    factors: ['Heavy chandeliers needing extra ceiling-joist support', 'High ceilings or stairwell access', 'Bathroom zones requiring IP-rated fittings'],
    tryFirst: ['Have your new light fitting unboxed and check all brackets and bulbs are included', 'Photograph the existing light and the ceiling height'],
    faqs: [
      ['Do I need to buy the light fitting first?', 'Yes, the price covers labour and small fixings. Check the fitting is suitable for the room (especially IP-rated lights for bathrooms).'],
      ['Can an electrician fit a heavy chandelier?', 'Yes — send a photo of the room and the chandelier\'s weight so they bring the right ladder and ceiling fixings.'],
    ],
  },
  {
    slug: 'outside-tap', trade: 'plumber', towns: ['london', 'cardiff', 'birmingham', 'sheffield'], jobKeys: ['outside-tap', 'replace-tap'],
    name: 'Outside tap installation',
    short: 'Outside tap',
    what: 'Fitting a new garden tap with an internal isolation valve and double check valve, or replacing a leaking outdoor tap.',
    included: ['Drilling cleanly through the outside wall from the nearest cold pipe', 'Fitting a double check valve (non-return valve) and internal shut-off valve', 'Connecting, sealing and testing for leaks'],
    time: 'Usually 1 to 2 hours.',
    factors: ['Distance from the nearest cold water pipe (usually under the kitchen sink)', 'Thick stone or rendered walls', 'Replacing an existing tap versus a brand-new installation'],
    tryFirst: ['Photograph under the kitchen sink and the outside wall directly behind it', 'Clear the cupboard under the sink before the plumber arrives'],
    faqs: [
      ['Does an outside tap need a check valve?', 'Yes. Under UK Water Supply (Water Fittings) Regulations, an outdoor tap must have a double check valve to stop garden hose water syphoning back into drinking water.'],
      ['How do I stop an outside tap freezing in winter?', 'Turn off the internal isolation valve inside, open the outside tap to drain it, and fit an insulated tap cover during hard frosts.'],
    ],
  },
  {
    slug: 'garden-clearance', trade: 'gardener', towns: ['london', 'cardiff', 'birmingham'], onTradePage: ['croydon'], jobKeys: ['overgrown', 'garden-tidy', 'mow-lawn'],
    name: 'Garden clearance',
    what: 'Cutting back an overgrown garden, clearing brambles and weeds, strimming long grass and tidying beds before a tenancy check or sale.',
    included: ['Strimming, cutting back overgrowth, weeding and edging', 'Bagging up green waste ready for your council bin or agreed removal', 'Leaving paths and patios swept clean'],
    time: 'Usually 2 to 6 hours depending on garden size and how overgrown it is.',
    factors: ['Size of the garden and height of brambles or hedges', 'Whether green waste is taken away or left in your council garden bin', 'Access: side gate, rear lane or through the house'],
    tryFirst: ['Send wide photos from the back door and the far end of the garden', 'Say whether you have a council garden waste bin and how to reach the garden'],
    faqs: [
      ['Will the gardener take the green waste away?', 'Say in your request if you need green waste removed — waste removal is priced in, and anyone carrying waste away must be a registered waste carrier.'],
      ['Can I book a one-off tidy before moving out of a rental?', 'Yes. A one-off garden tidy or clearance is a common end-of-tenancy job to help avoid deposit deductions.'],
    ],
  },
];
