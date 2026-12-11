// What's different about getting work done in each live city: the kinds
// of home in each part of town, and local rules and conditions that change
// a job. Shown on the city's trade pages (/plumber/cardiff/) and area page
// (/areas/cardiff/), so pages for different cities don't read alike.
//
// Only facts that are true and checkable (council, water company, the law).
// Fixmet is pre-launch: never add reviews, job counts or named staff here.
//
// lead: one sentence for the top of the city's trade pages.
// homes: [part of town, what the homes there are like].
// facts: trades = trade slugs the fact is about (null = every trade). Each
//   trade page shows its own facts first, then general ones, up to 3.

export const townLocal = {
  london: {
    lead: 'Most London homes are Victorian and Edwardian terraces, mansion blocks, estates or new-build flats, so access, parking and who looks after which pipe or wall matter as much as the job itself.',
    homes: [
      ['Victorian and Edwardian terraces', 'Hackney, Islington, Lambeth and Wandsworth. Many are split into flats, with shared pipes, original sash windows and a hidden valley roof behind a flat front parapet.'],
      ['Mansion blocks and period flats', 'Marylebone, Maida Vale, Pimlico and Kensington. Expect porters, set working hours for contractors, lift bookings and shared risers for water and power.'],
      ['Council and housing association estates', 'All over inner London. Repairs to the building and shared areas are usually the landlord\'s job; inside your flat it depends on your tenancy or lease.'],
      ['New-build flats', 'Canary Wharf, Nine Elms, Stratford and King\'s Cross. Fob entry, concierge rules for contractors, and often communal or electric heating instead of a gas boiler.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Parking, ULEZ and the Congestion Charge',
        text: 'The Ultra Low Emission Zone covers every London borough, and the Congestion Charge applies in central London. Most streets are in a controlled parking zone. Say where a van can stop, or whether you have a visitor permit, because parking can add to the price.',
      },
      {
        trades: ['plumber', 'cleaner'],
        title: 'Hard water and limescale',
        text: 'Most of London gets hard water from Thames Water, so limescale builds up in taps, shower heads, toilet cisterns and around plugholes. A stiff or dripping tap often needs a new cartridge or washer, not a whole new tap. Descaling shower heads and taps is part of a deep clean.',
      },
      {
        trades: ['window-cleaner'],
        title: 'Hard water spots on glass',
        text: 'London\'s hard water leaves white spots if windows dry in the sun. That\'s why most window cleaners use purified water on long poles. In a flat above the ground floor, outside glass may only be reachable by pole, by the building\'s own cleaning contract or from a balcony.',
      },
      {
        trades: ['electrician'],
        title: 'Rented flats and electrical checks',
        text: 'In England, private landlords must have the electrics inspected and tested at least every 5 years and give tenants a copy of the report (EICR). If you rent and something electrical fails, tell your landlord first. For a power cut in your street, call 105; UK Power Networks runs the network across London.',
      },
      {
        trades: ['roofer', 'gutter-cleaning'],
        title: 'Hidden valley roofs',
        text: 'Many Victorian terraces have a "butterfly" or valley roof hidden behind a flat front parapet. The central valley gutter fills with leaves and silt, and when it backs up the water comes through the top-floor ceiling. Photos from a top window or the back garden help price it.',
      },
      {
        trades: ['builder', 'carpenter', 'painter-decorator', 'roofer', 'window-cleaner'],
        title: 'Party walls and conservation areas',
        text: 'Work on a shared wall in a terrace can need a party wall notice to your neighbours. Many London streets are conservation areas, where changing front windows, doors, walls or roofs may need council permission. Like-for-like repairs and repainting usually don\'t.',
      },
      {
        trades: ['builder', 'gardener', 'removals', 'handyman'],
        title: 'Getting rid of waste',
        text: 'Anyone who takes rubbish or garden waste away for you must be a registered waste carrier, and in England you can check them on the Environment Agency\'s public register. If waste you handed over is fly-tipped, you can be fined too.',
      },
      {
        trades: ['cleaner'],
        title: 'End of tenancy and your deposit',
        text: 'In England a tenancy deposit must be protected in a government-backed scheme. If your landlord wants money for cleaning, the scheme\'s free dispute service can decide, and photos of each room after the clean help your case.',
      },
      {
        trades: ['gardener'],
        title: 'Through-the-house gardens',
        text: 'In most London terraces the only way to the garden is through the house. Say if cuttings and tools have to go through a hallway, and whether you have a council garden waste bin, so the gardener knows what to take away.',
      },
      {
        trades: ['removals'],
        title: 'Parking bays for the van',
        text: 'In a controlled parking zone, a removal van may need a parking suspension or dispensation from the borough council, which usually has to be booked days ahead. In a block, book the lift and check loading times with the building manager.',
      },
      {
        trades: ['handyman', 'carpenter'],
        title: 'What your walls are made of',
        text: 'Victorian and Edwardian homes often have lath and plaster or solid brick walls, while new-build flats have plasterboard. Each needs different fixings for shelves, TVs and curtain poles, so say what the wall sounds like when you tap it, or add a photo of the edge of a socket.',
      },
    ],
  },
  croydon: {
    lead: 'Croydon runs from flats and towers in the town centre to Victorian terraces in Thornton Heath and Norbury and 1930s houses with big gardens in Purley, Coulsdon and Selsdon.',
    homes: [
      ['Central and East Croydon', 'Flats in tower blocks and converted office buildings. Book the lift, and say where a van can park: the centre is mostly paid parking.'],
      ['Thornton Heath, Norbury, Selhurst and South Norwood', 'Rows of Victorian and Edwardian terraces, many split into flats, with the kitchen and bathroom in a back extension.'],
      ['Addiscombe and Shirley', 'Edwardian and interwar houses with bay windows and side passages to the garden.'],
      ['Purley, Coulsdon, Sanderstead and Selsdon', 'Interwar semis and detached houses on the hills of the North Downs, with drives, garages, larger gardens and higher roofs.'],
      ['New Addington and Fieldway', 'A large estate built from the 1930s on, with many council and housing association homes, so check who is responsible for a repair first.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Parking and ULEZ in Croydon',
        text: 'Croydon is inside the London-wide Ultra Low Emission Zone. Parking is easy on most streets in the south of the borough but tight around the town centre and East Croydon station. Say if there\'s a drive or where a van can stop.',
      },
      {
        trades: ['plumber', 'cleaner', 'window-cleaner'],
        title: 'Hard water from chalk',
        text: 'Thames Water supplies most of Croydon and SES Water the south of the borough, and both supply hard water from chalk. Expect limescale on taps, shower screens and toilet bowls. Window cleaners use purified water so the glass dries without spots.',
      },
      {
        trades: ['roofer', 'gutter-cleaning', 'window-cleaner'],
        title: 'Bigger houses in the south of the borough',
        text: 'Houses in Purley, Coulsdon and Sanderstead are often detached, with taller roofs, trees close by and conservatories or extensions under the gutters. Say if there\'s a glass roof or a steep drive, because it changes the ladders and time needed.',
      },
      {
        trades: ['gardener'],
        title: 'Garden waste in Croydon',
        text: 'Croydon Council only collects garden waste from homes that pay for its garden waste service. If you don\'t have a bin, ask the gardener to take the cuttings away, and check they are a registered waste carrier.',
      },
      {
        trades: ['builder', 'carpenter', 'painter-decorator', 'roofer'],
        title: 'Conservation areas in Croydon',
        text: 'Croydon has conservation areas, including the Webb Estate and Upper Woodcote Village in Purley and the Upper Norwood Triangle. There, changes to windows, doors, roofs and front walls can need permission. Croydon Council\'s conservation area directory shows if your street is in one.',
      },
      {
        trades: ['electrician'],
        title: 'Renting in Croydon',
        text: 'Croydon has many rented flats and shared houses. In England, private landlords must have the electrics tested at least every 5 years (EICR) and fix anything the report finds. If you rent, tell your landlord first. For a power cut in your street, call 105.',
      },
      {
        trades: ['cleaner'],
        title: 'Moving out of a Croydon rental',
        text: 'Your deposit should be in a government-backed deposit scheme, which can settle disagreements about cleaning for free. Book the clean for after your things have gone, and take dated photos of each room once it\'s done.',
      },
      {
        trades: ['removals'],
        title: 'Moving in or out of a tower block',
        text: 'For flats in central Croydon, book the goods lift with the building manager and check where the van can load. For houses further south, say if the drive is steep or shared, so the team brings the right number of people.',
      },
      {
        trades: ['handyman', 'builder', 'removals'],
        title: 'Getting rid of bulky waste',
        text: 'Croydon Council collects bulky items for a fee, or you can take them to a council recycling centre. If someone else takes waste away for you, they must be a registered waste carrier on the Environment Agency\'s public register.',
      },
      {
        trades: ['handyman', 'carpenter', 'painter-decorator'],
        title: 'Garages, sheds and lofts',
        text: 'Many Croydon houses have a garage, shed or boarded loft as well as the main rooms. If the job is in one of them, add a photo of how to get in, and say whether there\'s light and power to work by.',
      },
    ],
  },
  cardiff: {
    lead: 'Cardiff is a city of Victorian terraces with back lanes, shared houses in Cathays and Roath, older suburbs to the north and apartments in Cardiff Bay, and it gets far more rain than London.',
    homes: [
      ['Cathays and Roath (Plasnewydd)', 'Tight Victorian terraces, many of them shared houses for students and young renters, with back lanes for bins and access.'],
      ['Canton, Pontcanna and Riverside', 'Larger Victorian houses around Cathedral Road, a conservation area, many split into flats.'],
      ['Splott, Adamsdown and Grangetown', 'Victorian terraces with small back yards and front doors onto the street, so parking is on the road.'],
      ['Llandaff, Whitchurch and Rhiwbina', 'Old village centres and interwar semis with drives and gardens. Llandaff and Rhiwbina Garden Village are conservation areas.'],
      ['Cardiff Bay', 'Apartment blocks with managing agents, fob entry and underground parking.'],
    ],
    facts: [
      {
        trades: ['plumber', 'electrician', 'handyman', 'carpenter', 'cleaner'],
        title: 'Renting under Welsh law',
        text: 'Wales has its own renting law. Under the Renting Homes (Wales) Act, tenants are "contract-holders", and landlords must keep the home fit to live in, including safe electrics and working smoke alarms. If you rent, report a repair to your landlord or agent before you book.',
      },
      {
        trades: ['electrician'],
        title: 'Electrical checks and smoke alarms',
        text: 'Since December 2022, landlords in Wales must have the electrics tested at least every 5 years and have mains-powered, linked smoke alarms on every floor. For a power cut in your street, call 105; National Grid runs the power network in South Wales.',
      },
      {
        trades: ['plumber', 'cleaner'],
        title: 'Soft water',
        text: 'Dŵr Cymru Welsh Water supplies soft water to Cardiff, so limescale is much less of a problem than in London. A dripping tap is more often a worn washer or cartridge than scale, and bathrooms are quicker to bring back to a shine.',
      },
      {
        trades: ['roofer', 'gutter-cleaning', 'window-cleaner'],
        title: 'A wet city',
        text: 'Cardiff is one of the wettest cities in Britain. Gutters on terraces fill with moss and leaves from autumn, and a blocked shared gutter can soak the wall of the house next door. Many Victorian roofs are Welsh slate, where a slipped slate is a common cause of leaks.',
      },
      {
        trades: ['builder', 'carpenter', 'painter-decorator', 'roofer', 'window-cleaner'],
        title: 'Conservation areas in Cardiff',
        text: 'Cardiff has many conservation areas, including Cathedral Road, Llandaff and Rhiwbina Garden Village. In parts of Llandaff, special rules mean even changing front windows or doors needs permission. Check Cardiff Council\'s conservation pages before changing how the front looks.',
      },
      {
        trades: ['handyman', 'carpenter', 'electrician'],
        title: 'Licensed shared houses',
        text: 'Cathays and Plasnewydd (Roath) have additional licensing for houses in multiple occupation, so shared houses there must meet licence conditions on safety and repair. Landlords getting ready for an inspection often need doors, locks and small repairs sorted first.',
      },
      {
        trades: ['cleaner', 'removals'],
        title: 'The summer move-out',
        text: 'Many student tenancies in Cathays and Roath end in early summer, when cleaners and vans get booked up. Book early, and take dated photos of each room after the clean for your deposit.',
      },
      {
        trades: ['gardener', 'builder', 'removals', 'handyman'],
        title: 'Waste carriers in Wales',
        text: 'Anyone who takes rubbish or garden waste away for you must be a registered waste carrier. In Wales you can check them on Natural Resources Wales\' public register. Waste you hand to an unregistered carrier that gets fly-tipped can lead to a fine for you.',
      },
      {
        trades: null,
        title: 'Back lanes and parking',
        text: 'Most Cardiff terraces have a back lane behind them, and many streets in Cathays, Roath and Canton have permit parking. Say whether the lane is open to vans and where a van can stop at the front.',
      },
      {
        trades: ['gardener'],
        title: 'Small yards and long gardens',
        text: 'Terraces in Splott, Grangetown and Cathays often have a small back yard, while houses in Whitchurch, Llandaff and Rhiwbina have long gardens. Say which you have and whether there\'s back-lane access, so the gardener brings the right tools.',
      },
    ],
  },
  birmingham: {
    lead: 'Birmingham runs from city-centre flats and Jewellery Quarter conversions to Victorian terraces in Balsall Heath and Kings Heath, Edwardian villas in Moseley and Harborne, and the garden village of Bournville.',
    homes: [
      ['City Centre and the Jewellery Quarter', 'Apartment blocks and converted workshops. The Jewellery Quarter is a conservation area, and blocks usually have managing agents, fob entry and loading rules.'],
      ['Balsall Heath, Sparkbrook, Small Heath and Handsworth', 'Long rows of Victorian terraces with small back yards and entries (shared passages) between pairs of houses.'],
      ['Moseley, Kings Heath and Harborne', 'Victorian and Edwardian villas and terraces, many with cellars, bay windows and long gardens. Parts of Moseley are conservation areas.'],
      ['Edgbaston and Selly Oak', 'Large villas on the Calthorpe Estate in Edgbaston, and student houses near the University of Birmingham in Selly Oak.'],
      ['Bournville', 'Cottages and semis in the garden village built around the Cadbury works, much of it a conservation area with its own rules on outside changes.'],
    ],
    facts: [
      {
        trades: null,
        title: 'The Clean Air Zone and parking',
        text: 'Birmingham\'s Clean Air Zone covers the roads inside the A4540 Middleway ring road, and older vehicles that don\'t meet its standards pay a daily charge. Say if your home is inside the ring road, and where a van can stop, because city-centre parking is mostly paid.',
      },
      {
        trades: ['plumber', 'cleaner', 'window-cleaner'],
        title: 'Soft Welsh water',
        text: 'Most of Birmingham gets soft water piped from the Elan Valley reservoirs in Wales, supplied by Severn Trent. Limescale is a much smaller problem than in London, so a dripping tap is usually a worn washer or cartridge, and glass and shower screens dry with fewer marks.',
      },
      {
        trades: ['plumber', 'handyman'],
        title: 'Cellars and old pipework',
        text: 'Many Victorian houses in Moseley, Kings Heath and Handsworth have a cellar, where the stopcock, gas meter and old lead or iron pipes often are. If the job is down there, say how to get in and whether there\'s a light, and check the steps are safe to carry tools down.',
      },
      {
        trades: ['electrician'],
        title: 'Rented homes and power cuts',
        text: 'Birmingham has a lot of rented and shared housing. In England, private landlords must have the electrics tested at least every 5 years (EICR) and fix what the report finds. For a power cut in your street, call 105; National Grid runs the power network in the West Midlands.',
      },
      {
        trades: ['builder', 'carpenter', 'painter-decorator', 'roofer', 'window-cleaner'],
        title: 'Conservation areas and Bournville',
        text: 'Birmingham has many conservation areas, including the Jewellery Quarter, Moseley, Edgbaston and Bournville Village. In Bournville extra planning rules cover even small outside changes, such as windows, doors and front walls. Check with Birmingham City Council before you change how the front looks.',
      },
      {
        trades: ['handyman', 'carpenter', 'cleaner'],
        title: 'Shared houses and the HMO rules',
        text: 'Since 2020, turning a family house into a small shared house in Birmingham needs planning permission, under a city-wide Article 4 direction. Existing shared houses, many around Selly Oak, often need locks, doors and small repairs sorted between tenancies.',
      },
      {
        trades: ['gardener', 'builder', 'removals', 'handyman'],
        title: 'Garden and bulky waste',
        text: 'Birmingham City Council only collects garden waste from homes that pay for its garden waste service, and charges to collect bulky items. Anyone who takes waste away for you must be a registered waste carrier, which you can check on the Environment Agency\'s public register.',
      },
      {
        trades: ['gutter-cleaning', 'roofer'],
        title: 'Terraces with shared gutters',
        text: 'On Victorian terraces the gutters run across several houses, so a blockage next door can overflow onto your wall. Back gutters are often only reachable through the entry between houses or from the yard, so say how a ladder can get round.',
      },
      {
        trades: ['removals'],
        title: 'Moving in Birmingham',
        text: 'Narrow terraced streets and permit-parking areas can make it hard to park a van outside. For a city-centre flat, book the lift and loading bay with the building manager, and check whether the van has to enter the Clean Air Zone.',
      },
      {
        trades: ['cleaner'],
        title: 'End of tenancy in Birmingham',
        text: 'Your deposit should be in a government-backed deposit scheme, which can settle arguments about cleaning for free. Student houses near the university often change over in summer, so book early and take dated photos of each room once the clean is done.',
      },
      {
        trades: ['gardener'],
        title: 'Long suburban gardens',
        text: 'Houses in Moseley, Kings Heath, Harborne and Hall Green often have long, narrow back gardens with access only through the house or a shared entry. Say how far the cuttings have to be carried and whether there\'s a side gate.',
      },
    ],
  },
  sheffield: {
    lead: 'Sheffield is built on steep hills, with stone and brick Victorian terraces in Crookes, Walkley and Hillsborough, big villas in Nether Edge and Broomhall, and new flats around Kelham Island.',
    homes: [
      ['Crookes, Walkley and Hillsborough', 'Rows of Victorian terraces on steep streets, many with cellars and long flights of steps up to the front door.'],
      ['Nether Edge, Broomhall and Ecclesall', 'Large Victorian villas, many now flats. Nether Edge and Broomhall are conservation areas.'],
      ['Broomhill, Crookesmoor and the universities', 'Shared student houses and flats, with tenancies that often change over in summer.'],
      ['City Centre and Kelham Island', 'New-build apartments and converted works buildings, with managing agents and fob entry.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Hills, steps and parking',
        text: 'Many Sheffield streets are steep, and plenty of houses have steps up from the road or sit above it. Say how many steps there are and where a van can park, because carrying tools and parts up a hill takes time.',
      },
      {
        trades: ['plumber'],
        title: 'Soft moorland water',
        text: 'Yorkshire Water supplies Sheffield with soft water from the Pennine moors, so limescale is rarely the cause of a problem. A dripping tap usually needs a new washer or cartridge, and a weak shower is more often a valve or pipe issue than scale.',
      },
      {
        trades: ['plumber'],
        title: 'Cellar stopcocks and frozen pipes',
        text: 'In many Victorian terraces the stopcock and the incoming pipe are in the cellar, and Sheffield\'s higher, colder streets see hard frosts. Find your stopcock before winter, and lag any pipes in a cold cellar or outside wall.',
      },
      {
        trades: ['plumber'],
        title: 'Renting in Sheffield',
        text: 'Sheffield has many student and shared houses. If you rent, report a leak or blockage to your landlord or agent first, because they are usually responsible for the pipes. Turn the water off at the stopcock if you can do so safely.',
      },
      {
        trades: null,
        title: 'The Clean Air Zone',
        text: 'Sheffield\'s Clean Air Zone covers the inner ring road and city centre. It charges older, more polluting vans, lorries, taxis and buses, but not private cars. City-centre parking is mostly paid, so say where a van can stop.',
      },
      {
        trades: null,
        title: 'Getting rid of waste',
        text: 'Sheffield\'s garden waste collection is a paid subscription. Anyone who takes waste away for you must be a registered waste carrier, which you can check on the Environment Agency\'s public register.',
      },
    ],
  },
};
