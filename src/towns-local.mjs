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
        text: 'In England, private landlords must have the electrics inspected and tested at least every 5 years and give tenants a copy of the report (EICR). If you rent and something electrical fails, tell your landlord first. For a power cut in your street, call 105 (free). UK Power Networks covers most of London, and SSEN covers parts of west London.',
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

  // ---------- London boroughs ----------

  camden: {
    lead: 'Camden stretches from Bloomsbury squares and King\'s Cross apartments to Georgian terraces in Kentish Town and hillside period villas in Hampstead and Belsize Park.',
    homes: [
      ['Hampstead and Belsize Park (NW3)', 'Large Victorian villas, red-brick mansion blocks and period conversions on hilly streets, much of it within conservation areas.'],
      ['Camden Town and Kentish Town (NW1, NW5)', 'Tall terraced houses divided into multiple flats, with basement kitchens, shared soil stacks and narrow street parking.'],
      ['Bloomsbury and Fitzrovia (WC1)', 'Georgian listed terraces and university-quarter flats inside the Congestion Charge zone, often with porterage or strict daytime access.'],
      ['Kilburn and West Hampstead (NW6)', 'Mansion flats and Victorian terraces where loft conversions and older plumbing runs are common.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Camden parking zones and Congestion Charge',
        text: 'Camden operates controlled parking zones (CA-C through CA-X) across almost every residential street, and southern postcodes like WC1 sit inside the Congestion Charge zone. Mention if you can supply a Camden visitor e-permit, because paid bays and charges can raise a job price.',
      },
      {
        trades: ['plumber', 'cleaner'],
        title: 'Basement flats, shared stacks and Thames Water',
        text: 'Converted Camden townhouses often put bathrooms above living rooms and run waste into one shared stack. When sinks gurgle across two floors, the blockage is usually in the shared run. Hard Thames Water supply also leaves stubborn scale on shower glass and cistern valves.',
      },
      {
        trades: ['electrician'],
        title: 'Converted townhouse wiring and Camden HMOs',
        text: 'Camden operates borough-wide additional licensing for most shared houses and converted flats occupied by three or more unrelated people. Landlords need an up-to-date five-year EICR and safe communal fire-alarm wiring. For a street power cut, ring 105 (UK Power Networks).',
      },
      {
        trades: ['handyman'],
        title: 'Fragile period plaster and Camden conservation rules',
        text: 'More than half of Camden falls inside a conservation area, and many Bloomsbury and Hampstead properties are listed. Inside, crumbling lath-and-plaster walls require timber-stud or heavy cavity fixings for shelves and TVs; outside, check Camden Council rules before fitting vents, aerials or brackets.',
      },
      {
        trades: ['cleaner'],
        title: 'Check-out cleans in Camden flat conversions',
        text: 'Tenancy agreements in converted NW1 and NW5 flats normally cover only your private rooms, leaving communal stairs to the freeholder. High Georgian ceilings, sash-window sills and hard-water lime deposits in en-suites are the spots inventory clerks inspect most closely.',
      },
    ],
  },

  islington: {
    lead: 'Islington packs Georgian townhouses in Canonbury and Barnsbury, dense Victorian terraces around Highbury and Holloway, and modern flats near Angel and Clerkenwell.',
    homes: [
      ['Angel, Barnsbury and Canonbury (N1)', 'Grade II listed Georgian squares and stucco terraces, many split into garden and upper maisonettes with basement vaults.'],
      ['Highbury and Finsbury Park (N5, N4)', 'Broad Victorian villas and four-storey terraces with bay fronts, deep gardens and loft rooms.'],
      ['Holloway and Archway (N7, N19)', 'Mixed Victorian conversions, council estates and high-street flats above shops along Holloway Road.'],
      ['Clerkenwell and Bunhill (EC1)', 'Converted printworks, loft apartments and modern residential blocks right beside the City, inside the Congestion Charge boundary.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Matchday restrictions and Islington parking',
        text: 'Islington enforces strict matchday parking controls around Emirates Stadium in N5 and N7 alongside borough-wide controlled parking zones, and EC1 sits inside the Congestion Charge. Check Arsenal home fixtures before booking an afternoon visit and share any visitor voucher code.',
      },
      {
        trades: ['plumber'],
        title: 'Georgian pipe runs and basement pumps',
        text: 'Lower-ground flats in Barnsbury and Canonbury frequently sit below street sewer level and rely on macerators or sump pumps. Mention any pumped drainage before booking, and note where your individual isolation valve sits if the main stopcock is in a communal hallway.',
      },
      {
        trades: ['electrician'],
        title: 'Old meter cupboards and listed interior surfaces',
        text: 'In N1 conversions, electric meters are often grouped in a cramped basement cupboard while consumer units sit inside each flat. Chasing cables into historic lime plaster or listed panelling needs extra care; UK Power Networks runs the street supply (call 105 in an outage).',
      },
      {
        trades: ['handyman'],
        title: 'Flats above shops and loft-style Clerkenwell walls',
        text: 'Exposed brickwork and concrete columns in EC1 warehouse apartments need masonry bits and resin or sleeve anchors, whereas Victorian partitions in Holloway are often thin lath-and-plaster. Send a photo of the wall surface and say if entry is via a rear stairway.',
      },
      {
        trades: ['cleaner'],
        title: 'Dense rental turnover around Angel and Holloway',
        text: 'Islington has one of the highest proportions of private renters in north London. When vacating a flat in N1 or N7, remove all belongings first, defrost the freezer, and photograph the oven, extractor hood and bathroom grout for your deposit scheme.',
      },
    ],
  },

  hackney: {
    lead: 'Hackney blends Victorian terraces in Stoke Newington and Clapton with new-build apartment blocks around Dalston, Hackney Wick and Hoxton.',
    homes: [
      ['Stoke Newington and Clapton (N16, E5)', 'Victorian family terraces and split-level conversions along tree-lined streets, often with back extensions and garden studios.'],
      ['Dalston and Hackney Central (E8)', 'High-density modern blocks, flats above Kingsland Road shops and Georgian pockets around London Fields.'],
      ['Hoxton and Shoreditch (E2, N1)', 'Converted workshops, former warehouse lofts and post-war estates close to the City fringe.'],
      ['Homerton and Hackney Wick (E9)', 'Waterside new-builds beside the Lea Navigation alongside terraced streets near Victoria Park.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Hackney low-traffic neighbourhoods and CPZs',
        text: 'Hackney uses camera-enforced low-traffic filters and school streets across N16, E8 and E5, plus borough-wide permit zones. Give clear approach directions and mention if you hold a Hackney visitor parking voucher so the tradesperson does not get caught in restricted turns.',
      },
      {
        trades: ['plumber'],
        title: 'Hard water and compact loft conversions',
        text: 'Thames Water supplies hard water across Hackney, clogging mixer-tap aerators and electric-shower heating cans. In E5 and N16 Victorian terraces with added loft showers, low upstairs pressure is common — say which floor the bathroom is on when taking photos.',
      },
      {
        trades: ['electrician'],
        title: 'Shared flats, selective licensing and communal heating',
        text: 'Hackney enforces selective and additional HMO licensing in designated wards, requiring valid five-year EICRs and working smoke alarms. Many E8 and E9 new-builds run electric-only heating and HIU heat-interface units; photograph the consumer unit labels so circuits are clear.',
      },
      {
        trades: ['handyman'],
        title: 'Stud walls in new builds vs solid brick in N16',
        text: 'Dalston and Hackney Wick apartments typically have metal-stud plasterboard walls that need spring toggles or timber battens for heavy mirrors and TVs. Older Clapton and Stoke Newington terraces are solid Victorian brick behind soft lime plaster.',
      },
      {
        trades: ['cleaner'],
        title: 'Flat-share move-outs and balcony glass',
        text: 'In E8 and E2 flat shares, kitchen grease, limescale on dark bathroom tiles and dusty Juliet balconies are the biggest time-sinks during an end-of-tenancy clean. Confirm whether the oven, fridge and balcony doors are included before booking.',
      },
    ],
  },

  'tower-hamlets': {
    lead: 'Tower Hamlets runs from high-rise Canary Wharf and Isle of Dogs towers to riverside warehouse conversions in Wapping and Limehouse and terraced streets in Bow and Bethnal Green.',
    homes: [
      ['Canary Wharf and Isle of Dogs (E14)', 'High-rise residential towers with 24-hour concierges, service lifts, fob-only doors and underground loading bays.'],
      ['Wapping and Limehouse (E1, E14)', 'Converted dockside warehouses and gated marina blocks with thick brick walls, timber beams and strict managing-agent rules.'],
      ['Whitechapel and Spitalfields (E1)', 'Historic Georgian weavers\' houses in conservation areas alongside dense modern blocks and flats above commercial units.'],
      ['Bethnal Green and Bow (E2, E3)', 'Victorian terraces around Roman Road, ex-local-authority blocks and canalside flats near Victoria Park.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Concierge sign-in, loading bays and E14 access',
        text: 'Most E14 and riverside blocks require contractors to sign in with building security, present photo ID and book a loading bay or service lift in advance. Always check your development\'s permitted working hours (usually weekdays only) and add concierge phone numbers in the access notes.',
      },
      {
        trades: ['plumber'],
        title: 'Boosted water systems and concealed cisterns',
        text: 'Modern flats in Canary Wharf, Limehouse and Bow almost always have concealed toilet cisterns behind tiled panels and building-wide boosted water pumps. If every tap in the block loses pressure, contact your managing agent; for a running concealed toilet, photograph the flush plate and any access hatch.',
      },
      {
        trades: ['electrician'],
        title: 'All-electric towers and Tower Hamlets landlord rules',
        text: 'High-rise flats in E14 rarely have gas, relying on electric immersion heaters, induction hobs and mechanical ventilation (MVHR). Tower Hamlets also runs selective landlord licensing in specific wards alongside England\'s mandatory five-year EICR rule. Street outages go to 105.',
      },
      {
        trades: ['handyman'],
        title: 'Thick concrete cores and warehouse masonry',
        text: 'Partition walls in E14 towers are hollow drywall, while external and party walls are reinforced concrete that needs hammer-drilling within strict weekday noise windows. In Wapping warehouses, avoid drilling near concealed sprinkler lines.',
      },
      {
        trades: ['cleaner'],
        title: 'Floor-to-ceiling glass and high-turnover E14 lets',
        text: 'Canary Wharf and Limehouse apartments feature large internal windows, integrated appliances and glass shower enclosures that mark quickly in London\'s hard water. Check if your building allows cleaners to pick up keys from the concierge.',
      },
    ],
  },

  southwark: {
    lead: 'Southwark spans riverside warehouse conversions in Bermondsey and Rotherhithe, historic flats near Borough, and Victorian family terraces across Peckham, Camberwell and East Dulwich.',
    homes: [
      ['Borough, Bankside and Bermondsey (SE1)', 'Converted spice and tea warehouses, modern riverfront blocks and Georgian terraces close to London Bridge.'],
      ['Rotherhithe and Canada Water (SE16)', '1980s riverside developments, modern high-rise apartments and quiet cul-de-sacs around Greenland Dock.'],
      ['Peckham and Camberwell (SE15, SE5)', 'Victorian terraces and villas, many converted into flats, plus large post-war council and housing-association estates.'],
      ['East Dulwich and Dulwich Village (SE22)', 'Bay-fronted Victorian and Edwardian family homes with loft extensions and generous back gardens; Dulwich Estate schemes govern outside changes in parts of SE21/SE22.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Southwark CPZs and the Dulwich Estate',
        text: 'Controlled parking zones cover SE1, SE16 and large stretches of SE5 and SE15, while parts of East Dulwich remain unrestricted outside peak hours. In Dulwich, the Dulwich Estate Scheme of Management applies on top of council planning for external alterations.',
      },
      {
        trades: ['plumber'],
        title: 'Tree roots in SE22 drains and shared SE1 ducts',
        text: 'Mature street and garden trees in East Dulwich and Camberwell regularly push roots into older clay outside drains. In SE1 and SE16 converted warehouses, soil and water risers often sit behind locked communal service panels controlled by the managing agent.',
      },
      {
        trades: ['electrician'],
        title: 'Garden studios, extensions and selective licensing',
        text: 'Southwark operates selective and additional HMO licensing across multiple wards, requiring valid five-year EICRs. In SE22 and SE15 family homes, tripping circuits often trace back to garden lighting, summerhouses or older kitchen extensions.',
      },
      {
        trades: ['handyman'],
        title: 'Warehouse brick, concrete ceilings and period bays',
        text: 'Hanging heavy fixtures in Bermondsey loft conversions calls for masonry anchors and cable detectors, whereas bay-fronted homes in East Dulwich often need custom-bent curtain tracks and solid fixings into timber battens above sash boxes.',
      },
      {
        trades: ['cleaner'],
        title: 'Open-plan lofts and multi-storey family houses',
        text: 'Large open-plan living rooms in SE1 and SE16 collect dust along exposed beams and tall glazing, while three-storey SE22 houses with kitchen extensions and loft en-suites take longer than standard flat cleans. Count every bathroom and oven cavity when booking.',
      },
    ],
  },

  lambeth: {
    lead: 'Lambeth stretches from new riverside towers in Vauxhall and Georgian terraces in Kennington to Victorian conversions in Brixton, Clapham and Stockwell and leafy semis in Streatham.',
    homes: [
      ['Vauxhall and Nine Elms edge (SW8)', 'Modern high-rise residential towers with concierges, fob access, underground deliveries and district heating systems.'],
      ['Kennington and Waterloo (SE11)', 'Georgian conservation-area terraces, mansion blocks and housing estates inside or bordering the Congestion Charge zone.'],
      ['Brixton, Clapham and Stockwell (SW2, SW4, SW9)', 'Victorian and Edwardian terraces widely divided into flat shares and garden flats, with high rental demand.'],
      ['Streatham and West Norwood (SW16)', 'Broader Edwardian semis, 1930s family houses and mansion flats along Streatham High Road.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Lambeth parking zones and Congestion Charge border',
        text: 'SE11 sits right on the Congestion Charge boundary, and Lambeth enforces tight controlled parking zones across Clapham, Brixton, Stockwell and Kennington (many running until 20:30). Mention whether you can issue a Lambeth visitor parking permit.',
      },
      {
        trades: ['plumber'],
        title: 'Shared stopcocks in Victorian splits vs Vauxhall pumps',
        text: 'Many SW2, SW4 and SW9 conversions still share one incoming cold main, so turning off the water may affect upstairs or downstairs neighbours. In SW8 towers, whole-building water pressure is controlled by communal booster pumps maintained by the estate.',
      },
      {
        trades: ['electrician'],
        title: 'Builder warranties in SW8 and older wiring in SW2/SW16',
        text: 'Recent Vauxhall developments may still have developer snagging or NHBC warranty cover for wiring defects — check before paying privately. In Victorian conversions across Brixton and Streatham, mixed old and new circuits often show up during five-year landlord EICRs.',
      },
      {
        trades: ['handyman'],
        title: 'Hollow new-build walls vs solid Streatham brickwork',
        text: 'Internal walls in SW8 apartments are almost always plasterboard over metal studs, needing hollow-wall anchors for TVs and floating shelves. Older terraces in Clapham and Kennington have solid brick party walls and soft lime plaster.',
      },
      {
        trades: ['cleaner'],
        title: 'Busy flat-share kitchens in Clapham and Brixton',
        text: 'Multi-sharer flats in SW4, SW9 and SW2 see heavy wear on ovens, hobs, fridges and shared bathrooms. If moving out of a joint tenancy, book the clean after every housemate\'s furniture is cleared and photograph the rooms against the check-in inventory.',
      },
    ],
  },

  wandsworth: {
    lead: 'Wandsworth combines Victorian family terraces in Battersea, Balham, Tooting and Earlsfield with riverside developments along Putney and Nine Elms.',
    homes: [
      ['Battersea and Clapham Junction (SW11)', 'Victorian cottages and three-storey terraces around Northcote Road alongside large modern apartment blocks by Battersea Power Station.'],
      ['Balham and Tooting (SW12, SW17)', 'Edwardian family terraces ("Between the Commons" and Heaver Estate) and two-bed maisonettes with their own front doors.'],
      ['Putney and Roehampton (SW15)', 'Riverside apartment blocks, large detached Victorian villas on Putney Hill and 1930s suburban streets.'],
      ['Earlsfield and Southfields (SW18)', 'Grid-plan Victorian terraces, many expanded with side-return kitchens and rear-dormer loft conversions.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Wandsworth parking zones and weekday windows',
        text: 'Some Wandsworth residential zones operate only for a single peak hour (such as 10:00–11:00 or 14:00–15:00) while town centres like Clapham Junction and Putney High Street restrict parking all day. Sharing your street\'s zone times can save parking costs.',
      },
      {
        trades: ['plumber'],
        title: 'Loft en-suites, side-return kitchens and hard water',
        text: 'Extended SW11, SW12 and SW18 houses often tie brand-new bathroom pipework into narrow Victorian cold mains, leading to weak flow on the top floor and joints hidden behind kitchen units. Hard Thames Water supply also accelerates scale on shower cartridges.',
      },
      {
        trades: ['electrician'],
        title: 'Extended circuits, EV chargers and garden power',
        text: 'Many Wandsworth houses have been extended twice (side return and loft), leaving two consumer units or heavily loaded kitchen rings. Where properties have front off-street parking in Putney or Balham, an electrician checks main fuse capacity before fitting an EV charger.',
      },
      {
        trades: ['handyman'],
        title: 'Multi-floor family homes and Edwardian maisonettes',
        text: 'Upper-floor maisonettes in Tooting and Earlsfield have steep narrow staircases that matter when carrying large flat-pack wardrobes or heavy mirrors. Group small jobs — curtain poles, blinds, shelf brackets and stairgates — into one half-day list.',
      },
      {
        trades: ['cleaner'],
        title: 'Multi-bathroom houses and bifold glazing',
        text: 'Extended family homes in SW11, SW12 and SW18 frequently have three bathrooms, a utility room and large rear bifold doors. Mention every floor and bathroom so enough time is allowed for a deep or end-of-tenancy clean.',
      },
    ],
  },

  westminster: {
    lead: 'Westminster is dominated by portered mansion blocks, Grade II listed stucco terraces and period apartments across Marylebone, Maida Vale, Pimlico, Paddington and St John\'s Wood.',
    homes: [
      ['Marylebone and Soho (W1)', 'Georgian townhouses, mansion flats above shops and listed apartments inside the central Congestion Charge zone.'],
      ['Pimlico and Belgravia (SW1)', 'White-stucco Cubitt terraces split into grand flats and basement apartments, almost entirely within conservation areas.'],
      ['Maida Vale and Paddington (W9, W2)', 'Red-brick Victorian mansion blocks with wide communal staircases, service lifts and tall sash windows.'],
      ['St John\'s Wood (NW8)', 'Stucco villas, portered post-war blocks and quiet residential avenues north of Regent\'s Park.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Westminster parking, Congestion Charge and block hours',
        text: 'Almost every street in W1, SW1 and W2 has strict permit or paid parking (and most lie inside the Congestion Charge zone). Mansion blocks in Marylebone, Maida Vale and NW8 typically restrict noisy contractor work to weekdays (often 09:00–17:00) and require sign-in at the porter\'s desk.',
      },
      {
        trades: ['plumber'],
        title: 'Communal risers and porter-controlled stopcocks',
        text: 'In Westminster mansion blocks, hot water or heating is often supplied centrally and isolation valves sit in locked communal risers. Ask the porter or managing agent whether your flat has its own stopcock before booking a tap swap or valve repair.',
      },
      {
        trades: ['electrician'],
        title: 'Listed interiors and shared meter rooms',
        text: 'Westminster has over 11,000 listed buildings. Internal like-for-like repairs rarely need consent, but surface trunking or altering original plasterwork can breach lease or listed-building rules. Check with your managing agent where the flat\'s main fuse and meter live.',
      },
      {
        trades: ['handyman'],
        title: 'Tall period walls, picture rails and porter rules',
        text: 'High ceilings and heavy mirrors in Pimlico and Maida Vale flats need solid brick or stud fixings rather than lightweight plugs. Confirm drilling hours with your building manager before choosing an evening or Saturday slot.',
      },
      {
        trades: ['cleaner'],
        title: 'Delicate stone, parquet and concierge key handover',
        text: 'Westminster apartments frequently feature marble bathrooms, unsealed limestone or original herringbone parquet that can be etched by acidic descalers. Flag delicate surfaces in your booking notes, and check if the porter can sign keys over to the cleaner.',
      },
    ],
  },

  // ---------- Cardiff districts ----------

  roath: {
    lead: 'Roath (Plasnewydd and Penylan) mixes tight Victorian brick-and-stone terraces around Albany Road and City Road with wider Edwardian family homes beside Roath Park.',
    homes: [
      ['Plasnewydd, Albany Road and City Road (CF24)', 'Compact Victorian terraces, many licensed shared houses or flats, with narrow rear lanes and on-street permit bays.'],
      ['Roath Park and Penylan (CF23)', 'Larger Edwardian semis and bay-fronted family terraces with loft rooms, long gardens and driveways.'],
      ['Adamsdown edge (CF24)', 'Two-up two-down Victorian streets close to the city centre, often with kitchens and bathrooms in single-storey rear offshoots.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Roath permit bays and gated rear lanes',
        text: 'Streets off Albany Road, Wellfield Road and City Road rely heavily on resident-permit bays and short-stay shopping zones. Many terraces have gated back lanes — say whether a van can park outside the front and if rear-lane access is unlocked.',
      },
      {
        trades: ['plumber'],
        title: 'Soft Welsh water and rear-extension pipe runs',
        text: 'Dŵr Cymru Welsh Water supplies soft water across Roath, so limescale is rarely the culprit behind a dripping tap. In CF24 terraces, long pipe runs out to a cold rear kitchen or downstairs bathroom are prone to joint drips and winter chills.',
      },
      {
        trades: ['electrician'],
        title: 'Plasnewydd HMO licensing and Welsh alarm rules',
        text: 'Plasnewydd is a designated Cardiff additional HMO licensing area. Under the Renting Homes (Wales) Act, rented homes in Wales must hold a valid five-year EICR and mains-powered, interlinked smoke alarms on every floor. Street power cuts go to 105 (National Grid).',
      },
      {
        trades: ['handyman'],
        title: 'Old stone/brick walls and summer turnover lists',
        text: 'Older CF24 terraces mix soft lime plaster over Pennant sandstone or brick, while converted bedsits often add hollow stud partitions. Landlords preparing between June and August tenancies usually save time by bundling handles, sealant, blinds and locks into one visit.',
      },
      {
        trades: ['cleaner'],
        title: 'Shared-house kitchens and student move-outs',
        text: 'Shared homes near Wellfield Road and City Road see heavy wear on ovens, extractors and downstairs bathrooms. Under Welsh law, tenants (contract-holders) should check their occupation contract and photograph every cleaned room before handing back keys.',
      },
    ],
  },

  cathays: {
    lead: 'Cathays sits right beside Cardiff University, packed with dense Victorian terraced streets around Crwys Road and Woodville Road where student houses and rented flats turn over every summer.',
    homes: [
      ['Woodville Road, Senghennydd and Salisbury Road (CF24)', 'Dense rows of 4-to-8-bedroom Victorian student terraces with rear offshoot kitchens, small yards and back lanes.'],
      ['Crwys Road and Maindy (CF24, CF14)', 'Two- and three-bed Victorian terraces, flats above shops and family homes near Maindy Park.'],
      ['Cathays Park edge and Gabalfa (CF10, CF14)', 'Period conversions near the civic centre alongside interwar semis further north towards Gabalfa interchange.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Cathays resident parking and peak summer bookings',
        text: 'Almost every residential street in Cathays is resident-permit only, and parking is tightest during university term time. Late June and early July are the busiest weeks of the year for repairs and move-out cleans as student occupation contracts end together.',
      },
      {
        trades: ['plumber'],
        title: 'Heavy-use toilets, showers and Welsh Water',
        text: 'Shared CF24 student houses often run two or three bathrooms off one Victorian supply pipe, putting extra wear on cistern valves, shower hoses and trap seals. If you are a contract-holder, report leaks to your landlord or letting agent first and note where the stopcock sits.',
      },
      {
        trades: ['electrician'],
        title: 'Cathays HMO standards and Welsh electrical law',
        text: 'Cathays is covered by Cardiff Council\'s additional HMO licensing scheme. Landlords must keep a valid five-year electrical test (EICR) and interlinked mains smoke alarms on every floor under Welsh law. Overloaded extension leads in student bedrooms are a frequent cause of tripped circuits.',
      },
      {
        trades: ['handyman'],
        title: 'Pre-inspection fixes for shared houses',
        text: 'Fire-door closers, bedroom locks, loose banisters, resealing shower trays and replacing broken blinds are the most common handyman jobs in Cathays terraces. Book repairs before painting or cleaning so drilling dust is cleared afterwards.',
      },
      {
        trades: ['cleaner'],
        title: 'End-of-year student cleans in CF24',
        text: 'Most Cathays tenancies change over in early summer. Empty every bedroom and fridge first, agree whether the oven and carpets are included, and take dated photos once the clean is finished to protect your deposit.',
      },
    ],
  },

  canton: {
    lead: 'Canton and Pontcanna pair bustling Victorian terraced streets off Cowbridge Road East with broad tree-lined townhouses around Cathedral Road and Victoria Park.',
    homes: [
      ['Pontcanna and Cathedral Road (CF11)', 'Grand three- and four-storey Victorian townhouses in a conservation area, many divided into spacious flats with high ceilings.'],
      ['Canton and Victoria Park (CF5, CF11)', 'Classic bay-fronted Victorian family terraces with stone fronts, rear lanes and compact walled gardens.'],
      ['Leckwith and Riverside edge (CF11)', 'Tighter two-bedroom terraces and newer infill apartments close to Cardiff City Stadium.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Stadium matchdays and Pontcanna conservation rules',
        text: 'Event days at Cardiff City Stadium and the Principality Stadium bring heavy traffic and temporary road closures around Cowbridge Road East and Leckwith. Pontcanna and Cathedral Road sit in a Cardiff conservation area, so check council rules before altering front doors, windows or masonry.',
      },
      {
        trades: ['plumber'],
        title: 'Tall Pontcanna conversions and old garden drains',
        text: 'Three-storey conversions off Cathedral Road can suffer low water pressure on top-floor bathrooms and shared waste runs that cross ceilings below. Older clay drains behind Victoria Park terraces also collect leaves and silt after heavy Cardiff rain.',
      },
      {
        trades: ['electrician'],
        title: 'High-ceiling lighting and converted-flat supplies',
        text: 'Pontcanna townhouses often have original ceiling roses over three-metre rooms and older sub-mains feeding split flats. Landlords in Wales need a five-year EICR and mains-linked smoke alarms on each storey; call 105 (National Grid) for street power cuts.',
      },
      {
        trades: ['handyman'],
        title: 'Original woodwork, alcoves and high bay windows',
        text: 'Victorian homes around Victoria Park and Pontcanna are full of alcoves beside chimney breasts, heavy sash boxes and picture rails. Say if you need shelving fitted into solid brick chimney breasts or tall bay curtain tracks.',
      },
      {
        trades: ['cleaner'],
        title: 'Large period flats and family terraces',
        text: 'High ceilings, tall bay windows and wood floors in Pontcanna flats take longer to dust and mop than compact modern apartments. Soft Welsh Water keeps limescale light, letting cleaners focus on kitchens, ovens and woodwork.',
      },
    ],
  },

  llandaff: {
    lead: 'Llandaff combines historic stone cottages and Victorian villas around Llandaff Cathedral with family terraces in Llandaff North and post-war semis across Danescourt and Fairwater.',
    homes: [
      ['Llandaff Village and Cathedral Green (CF5)', 'Historic stone cottages, Georgian houses and large Victorian villas inside a strict Cardiff conservation area.'],
      ['Llandaff North (CF14, CF5)', 'Victorian and Edwardian terraces near the River Taff and Taff Trail, plus interwar family semis.'],
      ['Danescourt and Fairwater (CF5)', '1960s to 1990s semi-detached and detached estate homes with drives, garages and modern cavity walls.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Llandaff conservation area and Article 4 rules',
        text: 'Parts of Llandaff Village are covered by an Article 4 direction, meaning even minor changes to front windows, doors, roofs or boundary walls can require planning permission from Cardiff Council. Parking is easier on Danescourt and Fairwater drives than around the High Street.',
      },
      {
        trades: ['plumber'],
        title: 'Older stone-cottage pipework vs Danescourt cavity homes',
        text: 'Period houses near Cathedral Green can have irregular pipe layouts under stone floors, while 1970s–80s homes in Danescourt and Fairwater often have loft cold-water tanks or ageing bathroom isolation valves. Dŵr Cymru Welsh Water supplies soft water throughout CF5.',
      },
      {
        trades: ['electrician'],
        title: 'Older fuse boards, garages and garden power',
        text: 'Post-war homes in Fairwater and Danescourt frequently still have dated consumer units or detached garage supplies that trip in wet weather. Notifiable work such as a new consumer unit must comply with Part P Building Regulations.',
      },
      {
        trades: ['handyman'],
        title: 'Mixed wall types across CF5',
        text: 'Cottages in Llandaff Village have thick random-stone walls that require specialist drill bits and anchors, whereas modern Danescourt houses use plasterboard stud walls internally. Mention your home\'s age so the handyman brings the right fixings.',
      },
      {
        trades: ['cleaner'],
        title: 'Larger family homes and conservatories',
        text: 'Three- and four-bedroom semis in Danescourt, Fairwater and Llandaff North often include conservatories, utility rooms and downstairs WCs. Count every bathroom and extra room when requesting a deep or regular clean.',
      },
    ],
  },

  whitchurch: {
    lead: 'Whitchurch, Rhiwbina and Heath are leafy north-Cardiff suburbs of 1920s to 1960s semi-detached family houses, garden-village cottages and spacious detached homes with drives.',
    homes: [
      ['Rhiwbina Garden Village (CF14)', 'Distinctive 1910s–1920s arts-and-crafts cottages and semis in a protected conservation area with strict exterior rules.'],
      ['Whitchurch Village and Coryton (CF14)', 'Interwar bay-fronted semis, modern cul-de-sacs and family houses with side garages and long back gardens.'],
      ['Heath and Birchgrove (CF14)', '1930s family semis and terraces near University Hospital of Wales, with a mix of owner-occupiers and rented sharer homes.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Rhiwbina Garden Village rules and hospital-area parking',
        text: 'Rhiwbina Garden Village is a conservation area with Article 4 protections covering exterior alterations. Most Whitchurch and Rhiwbina homes have driveways, though streets near University Hospital of Wales in Heath have daytime parking controls — note where a van can park.',
      },
      {
        trades: ['plumber'],
        title: 'Outdoor taps, downstairs loos and mature-tree drains',
        text: 'Large back gardens in Whitchurch and Rhiwbina make outside taps, utility-room plumbing and kitchen extensions popular jobs. Mature hedges and trees along CF14 boundaries can also invade older outside drainage runs; Welsh Water handles shared sewers.',
      },
      {
        trades: ['electrician'],
        title: 'Garage supplies, EV chargers and home offices',
        text: 'Driveways across CF14 make home EV chargers, garden-office power and outdoor security lighting common electrical requests. For rented homes near Heath Hospital, Welsh law requires five-year EICRs and interlinked mains smoke alarms.',
      },
      {
        trades: ['handyman'],
        title: '1930s picture rails, lofts and garden-side jobs',
        text: 'Interwar semis in Whitchurch and Birchgrove typically have solid brick or clinker-block internal walls, bay windows and separate garages or sheds. Grouping small interior jobs with weatherproofing or lock swaps works well for a half-day visit.',
      },
      {
        trades: ['cleaner'],
        title: 'Regular cleans for busy north-Cardiff family homes',
        text: 'Three- and four-bedroom semis with rear kitchen-diners and utility rooms are the norm in CF14. Regular weekly or fortnightly cleans focus on kitchens, bathrooms and floors; add oven cleaning or inside conservatory glass separately if needed.',
      },
    ],
  },

  'cardiff-bay': {
    lead: 'Cardiff Bay pairs modern waterfront apartment complexes around Mermaid Quay and Atlantic Wharf with Victorian terraced streets in neighbouring Grangetown and Butetown.',
    homes: [
      ['Cardiff Bay Waterfront and Century Wharf (CF10)', 'Gated apartment blocks with 24-hour concierges, fob-only doors, lifts and allocated undercroft parking.'],
      ['Atlantic Wharf and Schooner Way (CF10)', '1990s–2000s town houses and low-rise waterside flats set around former dock basins.'],
      ['Grangetown and Butetown (CF11, CF10)', 'Victorian brick terraces with narrow street parking and modern social and private infill blocks.'],
    ],
    facts: [
      {
        trades: null,
        title: 'Gated blocks, visitor permits and concierge access',
        text: 'Waterfront developments like Century Wharf and Celestia use barrier entry, fob lifts and strict contractor sign-in. Ask your concierge about visitor parking passes and permitted weekday working hours before picking a slot.',
      },
      {
        trades: ['plumber'],
        title: 'Communal risers, electric cylinders and concealed loos',
        text: 'Most CF10 waterfront flats have no gas, using electric hot-water cylinders (unvented or Economy 7) and concealed toilet cisterns behind boxed panels. Find out whether your main stopcock is inside the utility cupboard or in a locked corridor riser.',
      },
      {
        trades: ['electrician'],
        title: 'All-electric apartments and Welsh landlord compliance',
        text: 'Cardiff Bay apartments rely heavily on electric panel heaters, immersion switches, extractor fans and cooker circuits. Many CF10 flats are rented out, requiring a valid five-year EICR and mains-linked smoke alarms under Welsh law. Street power cuts go to 105.',
      },
      {
        trades: ['handyman'],
        title: 'Plasterboard stud walls and balcony access',
        text: 'Internal walls in modern Cardiff Bay blocks are lightweight plasterboard over metal or timber studs, so heavy TVs and shelves require proper cavity anchors or fixing into studs. In Grangetown terraces, expect older solid brick behind lime plaster.',
      },
      {
        trades: ['cleaner'],
        title: 'Apartment check-outs and waterside glazing',
        text: 'High rental turnover in CF10 means end-of-tenancy cleans are frequent. Sea breeze and dockside dust collect quickly on balcony doors and sills, while integrated ovens and glass showers are the top items letting agents inspect at check-out.',
      },
    ],
  },
};
