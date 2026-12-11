// Local advice for the trade pages in live cities (/gutter-cleaning/croydon/).
// Each entry is written for that trade in that place, so no two city pages
// read alike. Add one only with something true and useful to say: never copy
// an entry and swap the place name.
//
// {range:job-key} becomes that job's price range for the town, from the price
// guide, so prices here never go out of date. Per-metre and per-m² jobs need
// the unit written after the token.
// text: paragraphs. tips: what helps before booking. faqs: local questions.

export const localGuides = {
  'gutter-cleaning': {
    london: {
      heading: 'Gutter cleaning in London homes',
      text: [
        'London terraces often have two sets of gutters: one at the front, sometimes hidden behind a low parapet wall, and one at the back above a kitchen extension. The back one is easy to forget and harder to reach. Count both when you send photos.',
        'Height matters most. A small terraced house is usually {range:clean-terrace}. A three-storey house, common in inner London, is {range:clean-three-storey} with a gutter vacuum, which clears leaves from the ground through long poles.',
      ],
      tips: ['Photograph the front and back gutters, from far enough away to show every storey', 'Say if the only way to the back is through the house', 'Tell us about a parapet, a glass roof or a conservatory below the gutter'],
      faqs: [
        ['Who cleans the gutters on a London block or converted flat?', 'It depends on your lease. The freeholder or managing agent usually looks after shared gutters, so ask them before you book.'],
        ['Can gutters be cleaned without scaffolding on a three-storey house?', 'Often, yes, with a gutter vacuum used from the ground. Scaffolding or a cherry picker isn\'t included in the price. If one is needed, any new price needs your approval.'],
      ],
    },
    croydon: {
      heading: 'Gutter cleaning and repairs in Croydon',
      text: [
        'Homes near mature trees need the most attention, because leaves and seeds wash into the gutter and settle at the outlet above the downpipe. If water spills over at one spot in heavy rain, that outlet is the first place to check, whether you\'re in Purley, Selsdon, Addiscombe or South Croydon.',
        'Cleaning a semi-detached house is usually {range:clean-semi}, and a four-bed detached house {range:clean-detached}. If the gutter still drips once it\'s clear, the joint is the likely cause: replacing one is usually {range:gutter-joint}. Cleaning and repairs are priced separately, so show both in your photos.',
      ],
      tips: ['Look from a window or the ground while it rains, and note where the water comes out', 'Photograph the joint, the bracket and the downpipe below it', 'Say if the gutter is plastic or cast iron, and if there are trees close by'],
      faqs: [
        ['Is my Croydon gutter blocked or leaking?', 'Water coming over the front edge usually means a blockage. Water dripping from underneath, at a join, usually means a worn seal or a cracked joint. A sagging length may need new brackets.'],
        ['Do you clear blocked downpipes in Croydon?', 'Yes. Clearing downpipes and checking the flow is part of a gutter clean. A badly blocked downpipe that needs rodding can raise the price, so mention it when you book.'],
      ],
    },
    cardiff: {
      heading: 'Gutter cleaning in Cardiff homes',
      text: [
        'In terraces in Roath, Cathays, Canton and Splott, one gutter often runs past several houses. A blockage next door can make water spill over on your side, so check with your neighbours. Clearing a few houses at once can fix the cause instead of moving it along.',
        'A small terraced house in Cardiff is usually {range:clean-terrace}. The semis in Whitchurch, Rhiwbina and Heath are usually {range:clean-semi}. Older cast-iron gutters take more care than plastic ones and can raise the price.',
      ],
      tips: ['Send one photo of the whole front and another of the back', 'Ask next door whether their side overflows too', 'Show any plants growing in the gutter and any damp patch on the wall below'],
      faqs: [
        ['Who pays to clean a shared gutter on a Cardiff terrace?', 'Each owner usually looks after their own length, but your deeds may say something different. If the blockage is next door, speak to your neighbour first, because the contractor needs their permission to work there.'],
        ['When is the best time to clean gutters in Cardiff?', 'Late autumn, once most leaves have fallen. Homes near parks or big trees may need another clean in spring. Don\'t wait if water is already running down a wall.'],
      ],
    },
    birmingham: {
      heading: 'Gutters on Birmingham terraces and semis',
      text: [
        'On Birmingham\'s Victorian terraces the gutters run across several houses, so a blockage next door can overflow onto your wall, and back gutters are often only reachable through the entry or the yard. Many interwar semis in the suburbs have trees close by that fill gutters every autumn.',
        'Clearing the gutters of a terrace in Birmingham is usually {range:clean-terrace}, and a semi {range:clean-semi}. Fixing a leaking gutter joint is usually {range:gutter-joint}.',
      ],
      tips: ['Photograph where the water overflows', 'Say how a ladder can get to the back', 'Ask the neighbours if they want theirs done too'],
      faqs: [
        ['My neighbour\'s gutter overflows onto my wall. What can I do?', 'Talk to them first: on a terrace the gutter is often shared, and clearing the whole run is usually quicker and cheaper than doing one house.'],
      ],
    },
  },

  'window-cleaner': {
    london: {
      heading: 'Window cleaning in London flats and houses',
      text: [
        'For a London flat, the first question is who can reach the glass. Many blocks arrange outside cleaning for the whole building, so you may only need the inside done. In a house with no side gate, the back windows may have to be reached through the hall.',
        'Outside cleaning for a terraced house is usually {range:outside-terrace}. Inside and outside for a three-bed house is usually {range:inside-outside-3bed}. Windows above the second floor, and sash windows with lots of small panes, can cost more.',
      ],
      tips: ['Count the windows and say which floor each one is on', 'Ask your building manager what the service charge covers', 'Say how to reach the back, and if there\'s an outside tap'],
      faqs: [
        ['Can you clean the outside windows of a London flat?', 'It depends on the floor, the access and your building\'s rules. Windows above the second floor can cost more, and some can\'t be reached safely with a pole or ladder. Add photos from outside before you book.'],
        ['Do you clean sash windows?', 'Yes. Lots of small panes take longer, so send a close photo. Old paint and loose putty should be mentioned too, because strong scrubbing can damage them.'],
      ],
    },
    croydon: {
      heading: 'Window cleaning around Croydon',
      text: [
        'The right clean depends on your home. Flats in central Croydon often need the building\'s permission for outside work, while houses in Purley, Selsdon and Addiscombe may have side access, bay windows and a conservatory to include.',
        'Outside cleaning for a semi is usually {range:outside-semi}, or {range:outside-detached} for a detached house. A conservatory is priced separately, usually {range:conservatory}. Its roof isn\'t part of a normal window clean.',
      ],
      tips: ['Include bay, porch and garage windows in your photos', 'Say if the conservatory needs its sides, its roof or both', 'Leave the side gate unlocked, or add the code to the access notes'],
      faqs: [
        ['Is a conservatory roof included in a Croydon window clean?', 'No. A normal clean covers the glass, frames and sills on the outside of the house. Describe the conservatory roof separately and add photos.'],
        ['Can a window cleaner work while I\'m out?', 'Usually, for outside windows, if they can reach them safely. Add gate codes and any pets to the access notes. Someone needs to be in for an inside clean.'],
      ],
    },
    cardiff: {
      heading: 'Window cleaning in Cardiff, from the Bay to Whitchurch',
      text: [
        'In Cardiff Bay apartment blocks, the managing agent may already arrange outside cleaning, so check before you book. In terraces in Cathays, Roath and Canton, the question is usually how to reach the back, through a rear lane or the house itself.',
        'Outside cleaning for a terraced house is usually {range:outside-terrace}, or {range:outside-semi} for a semi. For a three-bed house cleaned inside and out, it\'s usually {range:inside-outside-3bed}. These are prices per visit. A one-off clean can cost up to twice as much as one on a regular round.',
      ],
      tips: ['Tell us if there is a rear lane and whether its gate is locked', 'Send a photo of the highest window you want cleaned', 'For a rental, say if you need the inside cleaned between tenants'],
      faqs: [
        ['Who cleans the outside windows of a Cardiff Bay apartment?', 'Often the managing agent, through the service charge. Check with them first. You can still book an inside clean.'],
        ['Do you clean conservatory windows in Cardiff?', 'Yes. A conservatory clean is usually {range:conservatory}. Its roof isn\'t part of a normal window clean, so describe that separately.'],
      ],
    },
    birmingham: {
      heading: 'Window cleaning in Birmingham',
      text: [
        'Victorian terraces have tall sash windows at the front and smaller ones at the back, often only reachable through the entry between houses. Birmingham\'s soft water dries with fewer spots, but most window cleaners use purified water on poles for a streak-free finish.',
        'Cleaning the outside windows of a terrace in Birmingham is usually {range:outside-terrace}, and a semi {range:outside-semi}. A conservatory is usually {range:conservatory}.',
      ],
      tips: ['Say how to reach the back of the house', 'Mention a conservatory or extension roof', 'Leave a side gate unlocked if you won\'t be in'],
      faqs: [
        ['Do I need to be in for a window clean?', 'Not for outside windows, as long as the cleaner can reach the back. For inside windows, someone needs to be home.'],
      ],
    },
  },

  roofer: {
    london: {
      heading: 'Roof repairs on London homes',
      text: [
        'Many London terraces have a pitched roof at the front and a flat roof over the back extension. A stain near the join doesn\'t show which one is leaking: the problem could be a slipped slate, the lead flashing or the flat roof. Water can also travel along the timbers, so the leak may not be directly above the stain.',
        'Replacing a few slipped tiles from a ladder is usually {range:slipped-tiles}. Finding and fixing a leak is usually {range:roof-leak}. Scaffolding is extra, and a three-storey house is more likely to need it. All roofing prices are guide prices until the roofer sees the job.',
      ],
      tips: ['Never climb onto the roof: take photos from the ground or a window', 'Photograph the damp patch inside and the roof above it', 'Say how many storeys there are and how to reach the back'],
      faqs: [
        ['Who pays for a roof repair on a converted London house?', 'Your lease decides. The freeholder often arranges roof repairs, with the cost shared between the flats. Tell them or the managing agent before you book.'],
        ['Do I need permission for a roof repair in a London conservation area?', 'Like-for-like repairs often don\'t need planning permission, but different materials might. Listed buildings have stricter rules and may need consent. Check with your borough council first.'],
      ],
    },
    croydon: {
      heading: 'Roof and garage roof repairs in Croydon',
      text: [
        'A leaking garage roof needs different checks from a house roof. On a flat garage roof, look for standing water, splits in the felt, and lifted edges where the garage meets the house. On a tiled roof, a tile out of line or pieces in the garden are common signs of damage.',
        'A patch on a felt, rubber or GRP (fibreglass) flat roof is usually {range:flat-roof-m2} per m². Finding and fixing a leak on a house roof is usually {range:roof-leak}. If much of the covering has failed, a patch may not last and you may need a new roof, which these repair prices don\'t cover.',
      ],
      tips: ['Measure the garage inside and send its length and width', 'Photograph the leak, the roof edges and any join with the house', 'Put a container under the leak, but don\'t walk on the roof'],
      faqs: [
        ['Can a leaking garage roof be patched?', 'Often, if the damage is small and the boards underneath are sound. Soft boards, or splits across most of the roof, usually mean it needs replacing. The roofer checks before work starts.'],
        ['What if my Croydon garage roof might contain asbestos?', 'Older corrugated cement garage roofs can contain asbestos. Don\'t drill, scrape or break it, and say so in your request. Our guide prices don\'t cover asbestos work, so you may need a specialist.'],
      ],
    },
    cardiff: {
      heading: 'Slate and tile roof repairs in Cardiff',
      text: [
        'Many of Cardiff\'s older terraces have slate roofs, while later houses are more likely to have clay or concrete tiles. It\'s worth checking which you have, because natural slate is thinner and costs more to repair. In a terrace, also look where your roof meets next door\'s and around any shared chimney.',
        'Repairing natural slate is usually {range:slate-m2} per m², compared with {range:concrete-tiles-m2} per m² for concrete tiles. If you only need a few slipped tiles replaced from a ladder, it\'s usually {range:slipped-tiles}. Slates that are hard to match, scaffolding and rotten timber underneath can raise the price.',
      ],
      tips: ['Photograph the roof from across the street, including the houses on each side', 'Keep any fallen slate, so its size and colour can be matched', 'After a storm, stay away from the house until loose slates are safe'],
      faqs: [
        ['Can one slipped slate be replaced on a Cardiff terrace?', 'Often, yes, without replacing the whole roof. The roofer also checks the nearby slates, because several slipping together can mean their fixings are failing.'],
        ['Who pays if the leak is where two Cardiff terraces join?', 'It depends on where the damage is and what your deeds say. Talk to your neighbour and share photos before work starts. Any new price still needs your approval.'],
      ],
    },
    birmingham: {
      heading: 'Roof repairs in Birmingham',
      text: [
        'Victorian terraces in Birmingham often have slate roofs with long shared ridges and chimney stacks between houses, while interwar semis usually have clay or concrete tiles. A leak can come from a slipped slate, worn flashing round the chimney, or a blocked gutter.',
        'Fixing a roof leak in Birmingham is usually {range:roof-leak}, and replacing slipped tiles {range:slipped-tiles}. A roof inspection is usually {range:roof-inspection}.',
      ],
      tips: ['Photograph the stain inside and the roof from outside', 'Say whether the roof is slate or tile', 'In a conservation area, keep repairs like-for-like'],
      faqs: [
        ['Do I need permission to repair my roof in Bournville or another conservation area?', 'Like-for-like repairs usually don\'t. Changing the roof material or adding roof windows may need permission, so check with Birmingham City Council first.'],
      ],
    },
  },

  handyman: {
    london: {
      heading: 'Booking a handyman in London',
      text: [
        'In London, getting to the flat can take as long as a small job. Parking, a booked lift, a concierge or a long walk from the van all add time. The easiest way to get more from the visit is to put your small jobs on one list.',
        'Half a day of odd jobs is usually {range:half-day}. For single jobs, a curtain pole or blind is usually {range:curtain-pole}, and putting a TV on the wall is usually {range:tv-mount}. Parking or congestion zone charges can raise the price, so include your parking details.',
      ],
      tips: ['List every small job, with the most important first', 'Tap the wall: say if it sounds solid or hollow', 'Check your building\'s working hours and whether you need to book the lift'],
      faqs: [
        ['Can I drill into the walls of a rented London flat?', 'Check your tenancy agreement and get your landlord\'s permission in writing first. You may have to fill the holes when you leave, so ask about that too.'],
        ['Do you cover central London?', 'Yes. Book with your postcode and add parking details. Parking or congestion zone charges can raise the price, and the app tells you why before you book.'],
      ],
    },
    westminster: {
      heading: 'Handyman jobs in Westminster flats and period homes',
      text: [
        'In Westminster mansion blocks and period conversions, building rules often set when drilling is allowed, and some blocks ask contractors to sign in with the porter. Walls vary: solid brick and lath-and-plaster in older buildings, plasterboard in refitted flats.',
        'Half a day of odd jobs is usually {range:half-day}, and putting a TV on the wall {range:tv-mount}. Permit parking is tight across Marylebone, Pimlico and Maida Vale, so add parking details when you book.',
      ],
      tips: ['Check your block\'s working hours for drilling', 'Tap the wall: say if it sounds solid or hollow', 'Put every small job on one list to make the visit worth it'],
      faqs: [
        ['Can a handyman drill into walls in a listed Westminster building?', 'Small fixings inside usually aren\'t a problem, but anything that changes the building\'s character may need listed building consent. Check your lease and the building rules first.'],
        ['When can a handyman work in my Westminster block?', 'It depends on the building. Many blocks only allow noisy work on weekdays during set hours. Ask your porter or managing agent and tell us when you book.'],
      ],
    },
    camden: {
      heading: 'Handyman jobs in Camden homes',
      text: [
        'Many Camden homes are Victorian and Georgian houses split into flats, from Kentish Town to Hampstead. Old lath-and-plaster walls can crumble when drilled, so heavy items like TVs and shelves often need longer fixings or a fixing into the studs.',
        'Putting up a few shelves is usually {range:shelves-few}, and a curtain pole or blind {range:curtain-pole}. Half a day of odd jobs is usually {range:half-day}.',
      ],
      tips: ['Say what the item weighs, especially for TVs and mirrors', 'Photograph the wall and any cracks near where you want to fix', 'List all your small jobs together'],
      faqs: [
        ['Can a handyman put shelves on old plaster in Camden?', 'Usually, with the right fixings. Lath-and-plaster walls need fixing into the timber behind or special anchors. Say how heavy the load will be.'],
        ['Can I book a handyman for a Camden rental between tenants?', 'Yes. Send one list with photos of each job and say when the flat will be empty. Book repairs before the end of tenancy clean.'],
      ],
    },
    lambeth: {
      heading: 'Handyman jobs in Lambeth homes',
      text: [
        'Lambeth ranges from Victorian conversions in Brixton, Clapham and Streatham to new-build flats in Vauxhall. In new builds, most internal walls are plasterboard, so TVs and shelves need cavity fixings or fixing into the metal or timber studs.',
        'Putting a TV on the wall is usually {range:tv-mount}, or {range:tv-mount-hidden} with the cables hidden. Building flat-pack furniture is usually {range:flat-pack}.',
      ],
      tips: ['In a new-build, check the developer\'s rules before drilling', 'Say if the TV bracket is supplied and its weight rating', 'Add parking or concierge details'],
      faqs: [
        ['Can you mount a TV on a plasterboard wall in Lambeth?', 'Yes, with the right fixings or by fixing into the studs. For a large TV, send a photo of the wall and the bracket.'],
        ['Can a handyman hide TV cables in a Lambeth flat?', 'Often, by running them in the wall or in a neat cover. It takes longer and is priced as a separate job.'],
      ],
    },
    southwark: {
      heading: 'Handyman jobs in Southwark homes',
      text: [
        'Southwark has warehouse conversions in Bermondsey and Rotherhithe, with brick and concrete walls, and Victorian houses in Peckham, Camberwell and East Dulwich. Brick and concrete need the right drill and fixings, so say what the wall is made of if you know.',
        'Half a day of odd jobs is usually {range:half-day}, and resealing a bath or shower {range:reseal}. Putting up a few shelves is usually {range:shelves-few}.',
      ],
      tips: ['Say if your walls are exposed brick or concrete', 'List every small job, with the most important first', 'Add access details for converted blocks'],
      faqs: [
        ['Can a handyman drill into exposed brick in a Bermondsey flat?', 'Yes, with a masonry drill and fixings. Say where you want things fixed and send a photo, so the handyman can avoid pipes and cables.'],
        ['How long does resealing a bath take?', 'Usually one to two hours, plus time for the sealant to cure before you use the bath or shower.'],
      ],
    },
    wandsworth: {
      heading: 'Handyman jobs in Wandsworth family homes',
      text: [
        'Wandsworth\'s Victorian and Edwardian houses in Battersea, Balham, Tooting and Earlsfield often have loft rooms and kitchen extensions, and family homes bring a steady list of small jobs: flat-pack furniture, curtain poles, shelves and child safety fittings.',
        'Building flat-pack furniture is usually {range:flat-pack}, and putting up a curtain pole or blind {range:curtain-pole}. Half a day of odd jobs is usually {range:half-day}.',
      ],
      tips: ['Unbox flat-pack furniture and check all the parts are there', 'Say which room each job is in, including loft rooms', 'Put all your small jobs on one list'],
      faqs: [
        ['Can a handyman build a wardrobe in a Wandsworth loft room?', 'Yes. Say the size and check it fits up the stairs in pieces. Tall wardrobes should be fixed to the wall.'],
        ['Can a handyman fit child safety gates and cupboard locks?', 'Yes. Send photos of where they go and say whether you have bought them already.'],
      ],
    },
    croydon: {
      heading: 'Handyman and home maintenance in Croydon',
      text: [
        'Home maintenance in Croydon is often a list of small jobs: a lock that sticks, sealant that has gone black, a loose shelf and curtains still to go up. Book them together, unless one needs a specialist trade.',
        'Resealing a bath or shower is usually {range:reseal}, changing a door lock {range:lock-change}, and half a day of odd jobs {range:half-day}. If the handyman finds something that legally needs a qualified electrician or a Gas Safe engineer, they can\'t include it.',
      ],
      tips: ['Walk through the home and put all the jobs on one list', 'Send a close photo and one of the whole area for each job', 'Have locks, blinds or other items ready, and check that they fit'],
      faqs: [
        ['Can one person do all my home maintenance in Croydon?', 'A handyman can do many small jobs in one visit. Wiring, roof repairs, gas work and bigger plumbing jobs need the right trade. Fixmet doesn\'t do gas work, but you can book the other trades separately.'],
        ['Can I book a handyman for a Croydon rental?', 'Yes. If you can\'t be there, agree a time with your tenant and put their access details in the booking. Photos from the tenant help you get the right price.'],
      ],
    },
    cardiff: {
      heading: 'Handyman jobs in Cardiff homes and rentals',
      text: [
        'Summer is a busy time for landlords in Cathays and Roath, when many student tenancies change. The gap can be short, so list the curtain poles, loose handles, worn sealant and furniture before the old tenants leave. Repairs should usually come before the final clean, because drilling and filling make dust.',
        'Half a day of odd jobs in Cardiff is usually {range:half-day}. Building flat-pack furniture is usually {range:flat-pack}, and putting up a few shelves {range:shelves-few}. In older terraces, plaster can be fragile. In newer flats, hollow plasterboard walls can need special fixings.',
      ],
      tips: ['For a rental, label your photos by room', 'Book the repairs first, then the clean', 'In Cardiff Bay, add the concierge, entry code and visitor parking details'],
      faqs: [
        ['Can a handyman help between student lets in Cardiff?', 'Yes. Send one list with photos of each job, and say when the home will be empty. Check whether each job is the landlord\'s or the tenant\'s responsibility first.'],
        ['Can you fix shelves to old plaster in Cardiff?', 'Often, yes. It depends on the wall behind the plaster and how much weight the shelf will hold. Send photos and say what will go on it. The handyman checks the wall before drilling.'],
      ],
    },
    birmingham: {
      heading: 'Odd jobs in Birmingham houses and flats',
      text: [
        'Victorian terraces in Birmingham often have lath and plaster or solid brick walls, while newer city-centre flats have plasterboard. Each needs different fixings for TVs, shelves and curtain poles, so add a photo of the wall and say what it sounds like when you tap it.',
        'Mounting a TV in Birmingham is usually {range:tv-mount}, and building flat-pack furniture {range:flat-pack}. A half day of odd jobs is usually {range:half-day}, which suits a list of small repairs before a tenancy starts.',
      ],
      tips: ['Write a list of every job, with a photo of each', 'Say whether you have the fixings, or need them supplied', 'In a flat, check the building\'s rules on drilling hours'],
      faqs: [
        ['Can a handyman fix things before a tenancy check in Birmingham?', 'Yes. Small repairs such as loose handles, sticking doors, sealant and shelves suit a half-day booking. Anything involving gas, wiring or plumbing needs the right trade.'],
        ['Can you mount a TV on a Victorian wall?', 'Usually, with the right fixings. Lath and plaster needs fixing into the timber studs or through to the brick behind, so photos of the wall help.'],
      ],
    },
  },

  plumber: {
    london: {
      heading: 'Plumbing in London flats and older houses',
      text: [
        'When a London house is split into flats, the pipes may not follow the new layout. A leak in your ceiling could come from another flat, a shared pipe or a pipe of your own. The stopcock may also turn off more than one home, so find out what it controls before you need it.',
        'Fixing a leak you can see is usually {range:fix-leak}. Finding a hidden one takes longer and is usually {range:leak-detection}. London\'s hard water can also leave limescale on taps and shower parts, so mention a stiff tap or weak shower when you send photos.',
      ],
      tips: ['Find your stopcock, and ask your building manager about shared valves', 'If water comes through the ceiling, tell the flat above straight away', 'Photograph the leak and the pipes around it before anything is moved'],
      faqs: [
        ['What should I do if water is coming from the flat above?', 'Tell the neighbour and the building manager straight away. Keep away from wet lights and sockets, and take photos. If it\'s safe to reach your fuse box, switch off the power to the wet area. Your plumber usually can\'t work on pipes in another flat without permission.'],
        ['Why has my London shower gone weak?', 'Limescale in the shower head is one possible cause, because London\'s water is hard. A partly closed valve, a leak or low water pressure can do the same. If every tap is weak, ask your neighbours and check with your water company first.'],
      ],
    },
    westminster: {
      heading: 'Plumbing in Westminster mansion blocks and period homes',
      text: [
        'Much of Westminster is mansion blocks and period houses in Marylebone, Maida Vale, Pimlico and St John\'s Wood. In a mansion block, risers and stopcocks are often shared, and the porter or managing agent may need to isolate the water. Many blocks only allow work at set hours, so check before you book.',
        'Fixing a leak you can see is usually {range:fix-leak}, and clearing a blocked sink or toilet {range:unblock-drain}. In a listed building or a conservation area, visible pipework outside may need consent, but repairs inside the flat usually don\'t.',
      ],
      tips: ['Ask the porter or managing agent where your stopcock is and what it turns off', 'Check the block\'s working hours and whether contractors must sign in', 'Add parking details: most Westminster streets are permit-only'],
      faqs: [
        ['Can a plumber turn off the water in my Westminster mansion block?', 'Only for your own supply. If the stopcock serves several flats, the porter or managing agent usually has to agree and tell your neighbours first.'],
        ['Is there parking for a plumber in Westminster?', 'Most streets are permit or pay-by-phone only. Tell us if your block has visitor parking. Any parking charge is shown in the app before you book.'],
      ],
    },
    camden: {
      heading: 'Plumbing in Camden terraces and converted flats',
      text: [
        'Camden is mostly Victorian and Georgian terraces, many split into flats, from Kentish Town and Camden Town to Hampstead and Kilburn. Pipes in a conversion often run through other flats, so a leak in your ceiling may start upstairs. Old lead or iron pipework is still found in some houses.',
        'Fixing a leak you can see is usually {range:fix-leak}, and a running or leaking toilet {range:toilet-repair}. If several flats have blocked drains at once, the shared drain may be blocked, and Thames Water or the freeholder may be responsible.',
      ],
      tips: ['If water comes through your ceiling, tell the flat above first', 'Ask neighbours if their sinks drain slowly too', 'Photograph old grey or dull pipes; they may be lead'],
      faqs: [
        ['Who fixes a shared drain in a Camden conversion?', 'Usually the freeholder for drains inside the boundary that serve several flats, and Thames Water for public sewers. Check your lease, and tell the other flats.'],
        ['Should I replace lead pipes in my Camden home?', 'Lead pipes can affect drinking water. A plumber can tell you if you have them and price replacing the pipes inside your home. Thames Water looks after the pipe up to your property boundary.'],
      ],
    },
    lambeth: {
      heading: 'Plumbing in Lambeth houses and flats',
      text: [
        'Lambeth is mostly Victorian and Edwardian houses in Brixton, Clapham, Stockwell and Streatham, many converted into flats, with newer blocks by the river in Vauxhall. In a converted house, one stopcock can turn off every flat, and waste pipes are often shared.',
        'Fixing a leak you can see is usually {range:fix-leak}, and clearing a blocked sink or toilet {range:unblock-drain}. In newer Vauxhall blocks, water often comes through a building pump, so low pressure in every flat is a building problem, not a plumbing one.',
      ],
      tips: ['Find out what your stopcock controls before you need it', 'In a new-build block, check whether neighbours have low pressure too', 'Send photos of under the sink and the pipes around the leak'],
      faqs: [
        ['Why is my water pressure low in a Vauxhall flat?', 'In many newer blocks the water is pumped up the building. If every flat is affected, contact the managing agent. If it\'s only your flat or one tap, a plumber can check the valves.'],
        ['Who pays for a leak between two Lambeth flats?', 'Usually the owner of the pipe that leaked. Check your lease, tell your neighbour and take photos. Your insurer may want them.'],
      ],
    },
    southwark: {
      heading: 'Plumbing in Southwark homes, from Bermondsey to Dulwich',
      text: [
        'Southwark runs from riverside flats and warehouse conversions in Bermondsey and Rotherhithe to Victorian family houses in Peckham, Camberwell and East Dulwich. Older houses often have long runs of pipe to a back extension, and outside drains that block with leaves and roots.',
        'Fixing a leak you can see is usually {range:fix-leak}, and unblocking an outside drain {range:external-drain}. In a warehouse conversion, pipes can run in shared ducts, so the managing agent may need to give access.',
      ],
      tips: ['Lift the drain cover and photograph it if it is safe to do so', 'Ask next door whether their drain is backing up too', 'In a converted block, ask the managing agent about access to shared ducts'],
      faqs: [
        ['Who fixes a blocked drain shared with my Southwark neighbours?', 'Thames Water usually looks after drains shared with neighbours once they leave your property. Pipes that serve only your home are usually yours.'],
        ['Can a plumber reach pipes in a Bermondsey warehouse flat?', 'Usually, but shared ducts may need the managing agent to open them. Tell us how to get access when you book.'],
      ],
    },
    wandsworth: {
      heading: 'Plumbing in Wandsworth family homes',
      text: [
        'Wandsworth has rows of Victorian and Edwardian family houses in Battersea, Balham, Tooting and Earlsfield, many with loft conversions and kitchen extensions, plus riverside flats in Putney. A loft bathroom or new kitchen often has newer pipes joined to older ones, and the joins are a common place for leaks.',
        'Fixing a leak you can see is usually {range:fix-leak}, and replacing a tap {range:replace-tap}. Fitting a radiator in an extension is usually {range:fit-radiator}, before parts.',
      ],
      tips: ['Say if the leak is near a loft bathroom or kitchen extension', 'Photograph the pipe joins, not just the drip', 'Check whether the stopcock is in the kitchen extension or the old front room'],
      faqs: [
        ['Why does my Wandsworth loft bathroom have low pressure?', 'Water has further to climb, and older supply pipes can be narrow. A plumber can check valves and pipes; if the whole street is affected, ask Thames Water.'],
        ['Can a plumber fit a radiator in my Wandsworth extension?', 'Yes. Fitting a radiator is usually priced as one job. Fixmet doesn\'t do boiler or gas work, so anything on the boiler needs a Gas Safe engineer.'],
      ],
    },
    croydon: {
      heading: 'Plumbing and water supply in Croydon',
      text: [
        'Thames Water supplies most of Croydon, while SES Water supplies the south of the borough. If your water is off, check your bill for your supplier and look for a local problem before you book a plumber. If your neighbours have water and only your home or one tap doesn\'t, the cause may be a valve or pipe in your home.',
        'Fixing a leak you can see is usually {range:fix-leak}, and replacing a tap {range:replace-tap}. Clearing a blocked sink or toilet is usually {range:unblock-drain}. If several homes are backing up, call Thames Water, because a shared sewer may be blocked.',
      ],
      tips: ['Check every tap, hot and cold, before you book', 'Ask a neighbour if their water or drains have the same problem', 'Find your inside stopcock and make sure nothing blocks it'],
      faqs: [
        ['Who supplies my water in Croydon?', 'Thames Water supplies most of the borough and SES Water supplies the south. Your bill shows which one you have. Their websites can also confirm it from your address or postcode.'],
        ['Who deals with a blocked sewer in Croydon?', 'Thames Water usually deals with shared sewers and sewers outside your property boundary. Pipes inside your boundary that serve only your home are usually yours to fix.'],
      ],
    },
    cardiff: {
      heading: 'Plumbing in Cardiff terraces, family homes and flats',
      text: [
        'In Cathays and Roath terraces, kitchens and bathrooms are often in a back extension, away from where the water comes in. That makes it useful to know where your stopcock is. In a Cardiff Bay apartment, the main valve may be in a hall cupboard or a locked service area, so ask the managing agent.',
        'Fixing a leak you can see in Cardiff is usually {range:fix-leak}, and a toilet repair {range:toilet-repair}. Replacing a tap is usually {range:replace-tap}. Dŵr Cymru Welsh Water supplies the city, so check with them first if the whole street has no water.',
      ],
      tips: ['In a shared house, show every tenant where the stopcock is', 'For a toilet, photograph the inside of the cistern as well as the outside', 'In an apartment block, find out who can open the service cupboard'],
      faqs: [
        ['Who should I call if my whole Cardiff street has no water?', 'Check for a problem with Dŵr Cymru Welsh Water first. If your neighbours have water and you don\'t, check your stopcock before booking a plumber.'],
        ['Should a student or the landlord book the plumber in Cardiff?', 'If you\'re renting, report the problem to your landlord or agent first. They are usually responsible for the pipes. If water is leaking, turn it off at the stopcock if you can do so safely, then call them straight away.'],
      ],
    },
    birmingham: {
      heading: 'Plumbing in Birmingham terraces, villas and flats',
      text: [
        'In a Birmingham Victorian terrace the stopcock is often in the cellar or under the front-room floor, and the kitchen and bathroom are at the back, so a long run of old pipe sits between them. In a city-centre apartment, the main valve may be in a riser cupboard that only the managing agent can open.',
        'Fixing a leak you can see in Birmingham is usually {range:fix-leak}, and clearing a blocked sink or toilet {range:unblock-drain}. Replacing a tap is usually {range:replace-tap}. Severn Trent supplies the city, so check with them first if the whole street has no water or the drains of several houses are backing up.',
      ],
      tips: ['Find your stopcock, and check whether it\'s in the cellar', 'In a terrace, ask the neighbours if their drains are slow too', 'In an apartment, find out who holds the key to the riser cupboard'],
      faqs: [
        ['Who do I call if my whole Birmingham street has no water?', 'Check for a problem with Severn Trent first. If your neighbours have water and you don\'t, check your stopcock and any valves under the sinks before booking a plumber.'],
        ['Who fixes a blocked drain shared by several Birmingham houses?', 'Severn Trent usually deals with shared sewers and drains outside your property boundary. A pipe that only serves your home and sits inside your boundary is usually yours to fix.'],
      ],
    },
    sheffield: {
      heading: 'Plumbing in Sheffield terraces and student houses',
      text: [
        'Sheffield terraces often have the stopcock and incoming pipe in the cellar, and on the city\'s higher streets a cold cellar or outside wall is where pipes freeze first. In shared student houses around Broomhill and Crookes, make sure everyone knows where the stopcock is before anything goes wrong.',
        'Fixing a leak you can see in Sheffield is usually {range:fix-leak}, and a toilet repair {range:toilet-repair}. Clearing a blocked sink or toilet is usually {range:unblock-drain}. Yorkshire Water supplies the city, so check with them first if the whole street has no water.',
      ],
      tips: ['Find the stopcock in the cellar before winter', 'Photograph the pipe or tap and the area around it', 'In a shared house, agree who will meet the plumber'],
      faqs: [
        ['Who do I call if my whole Sheffield street has no water?', 'Check for a problem with Yorkshire Water first. If your neighbours have water and you don\'t, check your stopcock before booking a plumber.'],
        ['What should I do about a frozen pipe in Sheffield?', 'Turn off the water at the stopcock, open the cold tap the pipe feeds, and warm the pipe gently with a hairdryer or warm cloths, never a flame. If the pipe has split, keep the water off and book a plumber.'],
      ],
    },
  },

  electrician: {
    london: {
      heading: 'Electrical work in London homes',
      text: [
        'Many London homes have been rewired, extended or split into flats at different times. A modern fuse box doesn\'t always mean all the wiring is new. If one room keeps losing power, note which switch trips, what was plugged in, and whether the problem started after other work.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}. Replacing a socket or switch is usually {range:socket-switch}, while adding a new socket is usually {range:new-socket}. Getting cables through solid walls or finished rooms can take longer.',
      ],
      tips: ['Photograph the whole fuse box, including its labels, with the cover closed', 'Write down which rooms lost power', 'If shared lights are off too, call the building manager'],
      faqs: [
        ['Who fixes the electrics in the shared parts of a London block?', 'Usually the freeholder or managing agent, including hall lights and shared supplies. Wiring inside your flat is often yours to look after, but check your lease.'],
        ['Does a new fuse box mean my London home has been rewired?', 'No. A new fuse box can be connected to older cables. Inspecting and testing the wiring (an EICR) is how to find out its condition.'],
      ],
    },
    westminster: {
      heading: 'Electrical work in Westminster mansion blocks and period homes',
      text: [
        'In Westminster mansion blocks, the meter and main switch are often in a shared cupboard, and the building may have rules on when work can happen. Period houses in Marylebone, Pimlico and St John\'s Wood can have wiring from several decades mixed together.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}. An electrical safety certificate (EICR) for a studio or 1-bed flat is usually {range:eicr-flat}. Landlords in England need one at least every five years.',
      ],
      tips: ['Ask the porter where your meter and main switch are', 'Check the block\'s working hours and sign-in rules', 'For a listed building, mention it: surface wiring may not be allowed'],
      faqs: [
        ['Do I need consent for electrical work in a listed Westminster flat?', 'Repairs inside usually don\'t, but changes that alter the building\'s character, like new surface trunking on period walls, may need listed building consent. Check with Westminster council first.'],
        ['Who looks after the lights in my Westminster block\'s corridors?', 'Usually the freeholder or managing agent. Wiring inside your flat is often yours, but check your lease.'],
      ],
    },
    camden: {
      heading: 'Electrical work in Camden conversions and older homes',
      text: [
        'Many Camden homes are Victorian and Georgian houses split into flats, in Kentish Town, Camden Town, Belsize Park and Hampstead. Wiring was often added flat by flat, so circuits, meters and fuse boxes don\'t always match the layout you see.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}, and replacing a socket or switch {range:socket-switch}. A full EICR for a 2–3 bed home is usually {range:eicr}.',
      ],
      tips: ['Photograph your fuse box and meter, and say where they are', 'Note which rooms lost power and what was switched on', 'If hall lights are off too, tell the freeholder'],
      faqs: [
        ['Do I need an EICR for my Camden rental?', 'Yes. Private landlords in England need an EICR at least every five years, and must give a copy to tenants.'],
        ['Why does a socket in my Camden flat run off another fuse box?', 'In converted houses, wiring was sometimes extended from the old house supply. An electrician can trace it and tell you which board each circuit is on.'],
      ],
    },
    lambeth: {
      heading: 'Electrical work in Lambeth homes',
      text: [
        'Lambeth has Victorian and Edwardian houses in Brixton, Clapham, Stockwell and Streatham, many converted into flats, and newer blocks by the river in Vauxhall. In older conversions, old and new wiring often meet. In new-build flats, faults are more often in appliances, extractor fans or outdoor lights.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}, and adding a new socket {range:new-socket}. An EICR for a studio or 1-bed flat is usually {range:eicr-flat}.',
      ],
      tips: ['Unplug everything on the tripping circuit and see if it still trips', 'Photograph the fuse box with its labels', 'In a new-build, check if the fault is covered by the developer\'s warranty'],
      faqs: [
        ['Is my new-build Vauxhall flat still under warranty for electrics?', 'Many new homes come with a builder\'s warranty for the first years. Check your documents before booking a repair you might not need to pay for.'],
        ['Do I need an EICR for my Lambeth rental?', 'Yes. Private landlords in England need an EICR at least every five years, and must give a copy to tenants.'],
      ],
    },
    southwark: {
      heading: 'Electrical work in Southwark homes',
      text: [
        'Southwark ranges from riverside flats and warehouse conversions in Bermondsey and Rotherhithe to Victorian houses in Peckham, Camberwell and East Dulwich. Older houses often have outdoor lights, sheds and extensions wired at different times; in conversions, the fuse box may be in a shared hall.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}, and replacing a light fitting {range:light-fitting}. Replacing an old fuse box is usually {range:fuse-box}.',
      ],
      tips: ['Say if the tripping started after rain: outdoor lights and sockets are a common cause', 'Photograph the fuse box and say where it is', 'List any garden, shed or extension wiring'],
      faqs: [
        ['Why does my Southwark electricity trip when it rains?', 'Water getting into an outdoor light, socket or cable is a common cause. Switch the outdoor circuit off if you can and book an electrician to find the fault.'],
        ['Do I need a new fuse box in my older Southwark house?', 'Not always. An electrician can test the existing one and tell you if it needs replacing.'],
      ],
    },
    wandsworth: {
      heading: 'Electrical work in Wandsworth family homes',
      text: [
        'Wandsworth\'s Victorian and Edwardian houses in Battersea, Balham, Tooting and Earlsfield often have loft conversions and kitchen extensions wired years after the rest of the house. When a circuit trips, it is often on the newer extension, with more appliances on it.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}. Adding a new socket is usually {range:new-socket}, and an EV charger, with the charger, {range:ev-charger}.',
      ],
      tips: ['Say which part of the house lost power: loft, extension or original rooms', 'Note what was running when it tripped', 'For an EV charger, photograph the fuse box and where the car parks'],
      faqs: [
        ['Can I get an EV charger at my Wandsworth home?', 'Usually, if you have off-street parking. The electrician checks your fuse box and supply first. Without a driveway, ask Wandsworth council about on-street charging.'],
        ['Why does my kitchen extension keep tripping?', 'A faulty appliance is the most common cause, then a damp outdoor socket or an overloaded circuit. Unplug appliances one by one, and if it still trips, book an electrician.'],
      ],
    },
    croydon: {
      heading: 'Finding an electrical problem in Croydon',
      text: [
        'First, work out if the problem is in one circuit, your whole home or the street. If your neighbours have no power either, call 105. If only your garage or extension is off, tell the electrician when it was added and which switch controls it. That helps narrow the search.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}, and fitting a light is usually {range:light-fitting}. If the fuse box needs replacing, that is usually {range:fuse-box}. An old fuse box doesn\'t always need replacing, so ask what the tests show first.',
      ],
      tips: ['Check whether your neighbours and the street lights still have power', 'Say which extension, garage or outdoor circuit is affected', 'Find any certificates for earlier electrical work'],
      faqs: [
        ['Should I call an electrician or 105 in Croydon?', 'Call 105, free, if the whole street has no power. If your neighbours have power and yours is off, look for a tripped switch if it\'s safe. If it trips again, leave it off and book an electrician. Call 999 if there is a fire.'],
        ['Can an electrician check my Croydon garage or extension?', 'Yes. Send photos of its sockets, lights and any separate fuse box, and say what isn\'t working. Keep away from damaged cables, and don\'t touch anything that is wet.'],
      ],
    },
    cardiff: {
      heading: 'Electricians for Cardiff homes and landlords',
      text: [
        'Student houses in Cathays and Roath can have several heaters, kettles and chargers running at once. If the same switch keeps tripping, make a note of what was on. One faulty appliance, too many on one circuit or a wiring fault can look the same at first.',
        'Finding out why a circuit keeps tripping in Cardiff is usually {range:tripping-fuse}. An electrical safety report (EICR) is usually {range:eicr-flat} for a flat and {range:eicr} for a house. Any repairs it finds are priced separately. If you\'re a landlord, leave time for those before new tenants move in.',
      ],
      tips: ['Ask each tenant what they had switched on when the power went off', 'For an EICR, make sure the electrician can reach every room and the fuse box', 'Have the last report ready if you are a landlord'],
      faqs: [
        ['When should a Cardiff landlord book an EICR?', 'Before the current report runs out, and early enough to fix any problems it finds. Don\'t wait until the day new tenants move in. The report must be done at least every five years, or sooner if it says so.'],
        ['Who should tenants call if the power goes off in Cardiff?', 'Call 105 if the whole street is off. If it\'s only your home, tell your landlord or agent. If a switch keeps tripping, leave it off. Keep away from any burning smell or damaged cable, and call 999 if there is a fire.'],
      ],
    },
    birmingham: {
      heading: 'Electrical work in Birmingham homes',
      text: [
        'Birmingham\'s Victorian and Edwardian houses in Moseley, Kings Heath and Handsworth have often been rewired in stages, so a modern fuse box can sit in front of older cables, sometimes running down into the cellar. Shared houses around Selly Oak have more circuits and more appliances, which makes tripping more common.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}. Replacing a socket or switch is usually {range:socket-switch}, and a new light fitting {range:light-fitting}. An EICR for a 2–3 bed home is usually {range:eicr}.',
      ],
      tips: ['Photograph the fuse box and its labels, and say where it is (often the cellar or under the stairs)', 'Note which rooms lose power and what was switched on', 'In a rented home, tell your landlord first'],
      faqs: [
        ['How often does a Birmingham landlord need an EICR?', 'At least every 5 years for a private rented home in England, or sooner if the last report says so. Tenants should get a copy.'],
        ['Who do I call in a Birmingham power cut?', 'Call 105, free. National Grid runs the power network in the West Midlands. If only your home is off, check the fuse box first.'],
      ],
    },
  },

  cleaner: {
    london: {
      heading: 'Booking a cleaner for a London flat or house',
      text: [
        'A small London flat can take as long to clean as a bigger one if the shower has heavy limescale or the oven hasn\'t been cleaned for months. London\'s water is hard, so show the shower screen, taps and tiles in your photos, not just the size of each room.',
        'A regular three-hour clean is usually {range:regular-clean}, and a deep clean of a two-bed flat {range:deep-clean-2bed}. If you\'re moving out, an end of tenancy clean is usually {range:eot-1bed} for a studio or one-bed, and {range:eot-2bed} for a two-bed.',
      ],
      tips: ['Send close photos of the oven, shower screen and any mould', 'Say how the cleaner gets in: concierge, key safe or someone at home', 'Say if you need inside the fridge, cupboards or balcony cleaned, because extras can raise the price'],
      faqs: [
        ['Can my London landlord make me pay for a professional clean?', 'No. In England, a landlord or agent can\'t make you pay for a professional clean. You can still lose some of your deposit if you leave the home less clean than when you moved in. Check it against your inventory, and clean it yourself or book a cleaner.'],
        ['Can a cleaner remove limescale from a London shower?', 'Often, yes, but heavy limescale takes longer and some marks on glass are permanent. Send a close photo, and say if there is natural stone, because some limescale removers damage it.'],
      ],
    },
    westminster: {
      heading: 'Cleaning in Westminster flats',
      text: [
        'Many Westminster homes are mansion-block and period flats in Marylebone, Maida Vale, Pimlico and St John\'s Wood, with high ceilings, tall windows and original features. Blocks often have rules on when cleaners can come and where rubbish goes.',
        'A regular three-hour clean is usually {range:regular-clean}. An end of tenancy clean is usually {range:eot-1bed} for a studio or 1-bed and {range:eot-2bed} for a 2-bed.',
      ],
      tips: ['Tell us the floor, and whether there\'s a lift', 'Check the block\'s rules on access times and rubbish', 'Say if anything needs special care, like marble or original wood floors'],
      faqs: [
        ['Can a cleaner get into my Westminster block when I\'m out?', 'Often, if the porter can let them in. Tell us how access works when you book, and leave instructions with the porter.'],
        ['How much is an end of tenancy clean in Westminster?', 'It depends on size. Studio and 1-bed flats are the most common, and the app shows a fixed price for your home before you book.'],
      ],
    },
    camden: {
      heading: 'Cleaning in Camden homes and rentals',
      text: [
        'Camden has many rented flats in converted houses, from Kentish Town and Camden Town to Kilburn and Belsize Park. End of tenancy cleans are common, and shared stairs and halls are usually the freeholder\'s to clean, not yours.',
        'An end of tenancy clean is usually {range:eot-1bed} for a studio or 1-bed and {range:eot-2bed} for a 2-bed. A single oven clean is usually {range:oven-clean}.',
      ],
      tips: ['Check your inventory for what must be cleaned', 'Book the clean after you have moved everything out', 'Add the oven clean if it isn\'t included'],
      faqs: [
        ['Do I need to clean the shared hallway when I leave a Camden flat?', 'Usually not. Shared parts are normally the freeholder\'s or managing agent\'s to clean. Check your tenancy agreement.'],
        ['Is oven cleaning part of an end of tenancy clean?', 'Often, but check. A dirty oven is a common reason for deposit deductions.'],
      ],
    },
    lambeth: {
      heading: 'Cleaning in Lambeth homes',
      text: [
        'Lambeth has Victorian conversions in Brixton, Clapham and Stockwell, with many young renters and flat shares, plus new-build flats in Vauxhall. Flat shares often need a deep clean of the kitchen and bathroom when someone moves out.',
        'A regular three-hour clean is usually {range:regular-clean}, and a deep clean of a 2-bed flat {range:deep-clean-2bed}. An end of tenancy clean for a 2-bed is usually {range:eot-2bed}.',
      ],
      tips: ['In a flat share, agree who is paying before you book', 'Say how many bathrooms and fridges there are', 'Add concierge or entry details for new-build blocks'],
      faqs: [
        ['How much is a deep clean of a Lambeth flat?', 'A deep clean of a 2-bed flat is a fixed price in the app, based on the number of rooms and how much build-up there is.'],
        ['Can a cleaner come weekly to my Clapham flat?', 'Yes. Book a regular clean and choose a time that suits you.'],
      ],
    },
    southwark: {
      heading: 'Cleaning in Southwark homes',
      text: [
        'Southwark has warehouse conversions in Bermondsey and Rotherhithe with large open-plan rooms and big windows, and Victorian family houses in Peckham, Camberwell and East Dulwich. Open-plan living spaces and family kitchens usually take the most time.',
        'A regular three-hour clean is usually {range:regular-clean}. An end of tenancy clean for a 3-bed is usually {range:eot-3bed}, and cleaning a 3-seater sofa {range:sofa-clean}.',
      ],
      tips: ['Say how big the open-plan room is', 'Photograph the kitchen, bathroom and oven', 'Say if you want the sofa or carpets done too'],
      faqs: [
        ['How long does a regular clean of a Southwark family home take?', 'Most are booked for three hours. Larger homes or deep cleans take longer.'],
        ['Can a cleaner clean my sofa as well?', 'Yes. A sofa clean is priced as a separate job. Send a photo and say what it is made of.'],
      ],
    },
    wandsworth: {
      heading: 'Cleaning in Wandsworth family homes',
      text: [
        'Wandsworth\'s family houses in Battersea, Balham, Tooting and Earlsfield are often bigger than a typical London flat, with loft rooms and kitchen extensions. A regular clean usually focuses on the kitchen, bathrooms and living space.',
        'A regular three-hour clean is usually {range:regular-clean}. An end of tenancy clean is usually {range:eot-3bed} for a 3-bed and {range:eot-4bed} for a 4–5 bed house.',
      ],
      tips: ['Count the bathrooms, including loft and downstairs toilets', 'Say which rooms matter most for a regular clean', 'For a move-out clean, book it after the removals'],
      faqs: [
        ['How much is an end of tenancy clean for a Wandsworth house?', 'It depends on the number of bedrooms and bathrooms. Larger houses cost more, and the app shows a fixed price before you book.'],
        ['Do cleaners bring their own products?', 'Yes. Anything special is added to the price before you book.'],
      ],
    },
    croydon: {
      heading: 'House and flat cleaning in Croydon',
      text: [
        'Choose the clean by what the home needs. A regular clean keeps on top of a family house in Purley or Selsdon. After decorating or building work, fine dust settles on every surface, so a normal clean isn\'t enough. Moving out of a flat in central Croydon calls for an end of tenancy clean.',
        'A clean after building work is usually {range:after-builders} per hour. An end of tenancy clean is usually {range:eot-3bed} for a three-bed home, or {range:eot-4bed} for a four or five-bed house. A single oven on its own is usually {range:oven-clean}.',
      ],
      tips: ['Wait until all the building work is finished and the rubbish has gone', 'Count the bathrooms as well as the bedrooms', 'Mention pets, so the cleaner can allow for hair on floors and sofas'],
      faqs: [
        ['Which clean do I need after building work in Croydon?', 'Choose a clean after building work, not a regular clean. It\'s priced by the hour, because the time depends on how far the dust has spread. Cleaners don\'t take away rubble or rubbish, so ask your builder to remove it first.'],
        ['Can I book just an oven clean in Croydon?', 'Yes. A single oven is usually {range:oven-clean} and a double {range:oven-double}. Let it cool completely before the cleaner arrives.'],
      ],
    },
    cardiff: {
      heading: 'Cleaning for Cardiff homes and student lets',
      text: [
        'In Cathays and Roath, many student houses change tenants in the summer. Shared kitchens usually need the most work, so agree who is cleaning what before anyone moves out. If each person has their own contract, check which rooms each of you must clean.',
        'A regular three-hour clean in Cardiff is usually {range:regular-clean}. An end of tenancy clean is usually {range:eot-2bed} for a two-bed home and {range:eot-3bed} for a three-bed. For a larger shared house, give the number of bedrooms, bathrooms and fridges.',
      ],
      tips: ['Agree one move-out date, so the clean happens once the house is empty', 'Finish repairs and painting before the clean', 'Photograph every shared room, and the oven and fridges with their doors open'],
      faqs: [
        ['Who cleans a shared student house in Cardiff at the end of the year?', 'Check your contract and inventory. Housemates on one contract are often responsible together. With separate contracts, you may only be responsible for your room and a share of the kitchen and bathrooms. Ask your landlord or agent if it isn\'t clear.'],
        ['Is an oven clean separate from a regular clean in Cardiff?', 'Yes. A regular clean covers the outside of kitchen appliances. Cleaning inside a single oven is usually {range:oven-clean}, so add it to your request if you need it.'],
      ],
    },
    birmingham: {
      heading: 'Cleaning Birmingham homes and rentals',
      text: [
        'Many Birmingham homes are rented, from city-centre apartments to shared student houses in Selly Oak and family terraces across the south of the city. End-of-tenancy cleans peak in the summer, when student houses change over, so book early if your move is in June or July.',
        'An end-of-tenancy clean for a 2-bed home in Birmingham is usually {range:eot-2bed}, and a deep clean {range:deep-clean-2bed}. An oven clean on its own is usually {range:oven-clean}. Birmingham\'s soft water means less limescale on taps and screens than in harder-water cities.',
      ],
      tips: ['List every room, including any cellar or loft room', 'Say if the oven, fridge or windows need doing', 'For a flat, add the entry code and where to park'],
      faqs: [
        ['When should I book an end-of-tenancy clean in Birmingham?', 'After your things have gone and a few days before the check-out. In summer, when student houses change over, book a week or two ahead.'],
        ['Do cleaners bring their own products?', 'Usually, yes. Say in your request if you want particular products used.'],
      ],
    },
  },

  'painter-decorator': {
    london: {
      heading: 'Painting and decorating London period homes',
      text: [
        'High ceilings, cornices and sash windows make a London period room slower to paint than its floor size suggests. Getting the walls ready often takes longest, especially when there are old cracks, flaking paint or several layers of wallpaper. Show the ceiling edges and woodwork in your photos, as well as the walls.',
        'Painting the walls and ceiling of one room is usually {range:paint-room}. The skirting and door in a room are usually {range:paint-woodwork-room}, and a whole two-bed flat {range:flat-2bed}. Stripping wallpaper and repairing more than small cracks cost extra. Paint isn\'t included unless you agree it.',
      ],
      tips: ['Measure the ceiling height as well as the length and width of the room', 'Photograph cracks, flaking paint and the cornice close up', 'Ask your building manager about working hours and lift bookings'],
      faqs: [
        ['Could old paint in my London home contain lead?', 'Yes, especially in older layers. Don\'t sand or scrape it, because the dust is harmful. Say how old the home is when you book, and ask how the paint will be tested and made safe before work starts.'],
        ['Can I paint the outside of my London flat?', 'Check your lease first. The freeholder often looks after the outside, including windows. Listed buildings and some conservation areas also limit changes, so ask your borough council before choosing a new colour.'],
      ],
    },
    croydon: {
      heading: 'Decorating rooms, hallways and house fronts in Croydon',
      text: [
        'In a Croydon family home, the hall, stairs and landing are often the hardest part to decorate. The wall above the stairs is high and awkward to reach, and people still need to get past. Decide whether the bedrooms come first, so wet paint doesn\'t block the only way through.',
        'A hall, stairs and landing is usually {range:hall-stairs}. Painting the outside of a three-bed semi is usually {range:exterior-semi}, and the inside of a whole three-bed house {range:house-3bed}. Bare wood, loose render or a high gable can add preparation and access costs.',
      ],
      tips: ['Photograph the stairwell from both the bottom and the top', 'For outside work, show all the walls that need painting and any loose render', 'Move small furniture and pictures out before the decorator arrives'],
      faqs: [
        ['How much does it cost to paint a hallway in Croydon?', 'A hall, stairs and landing is usually {range:hall-stairs}, not including paint. High walls, lots of spindles and old wallpaper can raise the price.'],
        ['Should I repair damp before decorating in Croydon?', 'Yes. Find and fix the cause, then let the wall dry. Paint over a damp wall can bubble and peel, and stain-blocking paint doesn\'t stop a leak.'],
      ],
    },
    cardiff: {
      heading: 'Decorating Cardiff terraces and rentals',
      text: [
        'Plaster in older Cardiff terraces can be uneven or loose behind wallpaper. You may not see it until the paper comes off, so decide what finish you want before you choose a colour. Smooth paint in a bright room shows more bumps than lining paper or a matt finish.',
        'Painting the walls and ceiling of one room in Cardiff is usually {range:paint-room}, and wallpapering a room {range:wallpaper-room}, not including the paper. Painting only a ceiling is usually {range:ceiling-only}. Removing old wallpaper is extra.',
      ],
      tips: ['Tap the plaster gently: a hollow sound can mean it\'s loose', 'For a rental, keep the paint name and colour code for touch-ups', 'Book outside painting for a dry spell, and allow for rain delays'],
      faqs: [
        ['When is the best time to paint the outside of a Cardiff house?', 'Late spring and summer usually give you the best chance of dry, mild weather. Walls need to be dry before painting starts, so the date may need to move if it rains.'],
        ['Can a Cardiff rental be painted between tenants?', 'Yes. Do repairs first, then painting, then cleaning. Leave time for the paint to dry, and say whether you need touch-ups or whole walls, because new paint may not match the old colour.'],
      ],
    },
    birmingham: {
      heading: 'Decorating Birmingham homes',
      text: [
        'High ceilings, picture rails and original cornices in Moseley, Edgbaston and Harborne villas take longer to paint than a modern room. In conservation areas such as Moseley and Bournville, repainting is usually fine, but changing the colour or material of front doors and windows may need checking first.',
        'Painting a room in Birmingham is usually {range:paint-room}, and a hall, stairs and landing {range:hall-stairs}. Painting the outside of a semi is usually {range:exterior-semi}.',
      ],
      tips: ['Give the room sizes and ceiling height', 'Say if there are cracks, damp marks or old wallpaper', 'Buy the paint or ask for it to be supplied'],
      faqs: [
        ['Do I need permission to paint my house in a Birmingham conservation area?', 'Repainting in the same colour is usually fine. In Bournville and some other areas, extra rules can cover outside changes, so check with Birmingham City Council before changing how the front looks.'],
      ],
    },
  },

  carpenter: {
    london: {
      heading: 'Carpentry and doors in London homes',
      text: [
        'A door in an older London house may have been trimmed many times to fit a frame that isn\'t square. A new door may need more than new hinges. In a flat, check whether your front door is a fire door before anyone cuts it, adds a lock or changes the closer, because this can stop it working safely.',
        'Easing a sticking door is usually {range:ease-door}. Hanging an internal door is usually {range:hang-door-softwood} with a softwood door included, or {range:hang-door-hardwood} with hardwood. Fire doors need certified fitting, which can raise the price.',
      ],
      tips: ['Measure the opening at the top, middle and bottom', 'Photograph the gap around the closed door and all the hinges', 'For a flat\'s front door, get written permission from your building manager'],
      faqs: [
        ['Can I change the front door of my London flat?', 'Ask the freeholder or managing agent first. The door may belong to them, and it may need to be a fire door with matching parts. Get their rules in writing before you order one.'],
        ['Why has my door started sticking?', 'Loose hinges, damp, layers of paint or a frame that has moved can all make a door stick. If cracks are growing near it too, ask for the building to be checked, because trimming the door won\'t fix movement.'],
      ],
    },
    croydon: {
      heading: 'Doors, decking and skirting in Croydon',
      text: [
        'On garden decking, a soft board may be the only problem, or a sign that the timber frame below is rotting. Check any posts and joints you can see without lifting the boards. Indoors, if you\'re replacing floors, agree how the floor and skirting will meet before either is fitted.',
        'Repairing a section of decking is usually {range:decking-repair}. Fitting new skirting in one room is usually {range:skirting-room}, and an external door {range:external-door}. A rotten frame or an unusual size can raise the price.',
      ],
      tips: ['Keep people off soft or springy decking until it has been checked', 'Photograph the top of the decking and any gaps that show the frame', 'For skirting, measure each wall and show the shape you want to match'],
      faqs: [
        ['Can one part of my Croydon decking be repaired?', 'Often, if the frame underneath is sound. If rot has spread into the frame or supports, replacing one board won\'t make the decking safe. The carpenter checks this before work starts.'],
        ['Should new skirting go on before or after flooring?', 'It depends on the floor. Skirting often goes on after hard flooring, so it covers the gap left around the edge, but carpet can be different. Check with both fitters before you book.'],
      ],
    },
    cardiff: {
      heading: 'Carpentry for older and newer Cardiff homes',
      text: [
        'Original wooden doors in Roath, Canton and Pontcanna can often be repaired and kept. First check whether it\'s the door, hinge or frame that has moved. In newer homes, doors may be lighter or hollow inside, so a heavy handle, hook or closer needs suitable fixings.',
        'Easing a sticking or dropped door in Cardiff is usually {range:ease-door}. Hanging an internal door is usually {range:hang-door-softwood}, including a softwood door. Fitting new skirting in one room is usually {range:skirting-room}. Matching old mouldings can take longer and cost more.',
      ],
      tips: ['Say if you want to keep the original door, hinges and handle', 'Photograph the edge of the door to show its thickness and hinges', 'For old skirting, send a photo of its shape with a ruler beside it'],
      faqs: [
        ['Can you repair an original wooden door in Cardiff?', 'Often, yes. Loose hinges and small damaged areas can usually be repaired. If there is widespread rot or the frame has moved, it may be a bigger job.'],
        ['Can old skirting be matched in a Cardiff terrace?', 'Sometimes a standard shape is close enough. Others need to be made to match, which costs more and takes longer. Keep a piece of the old skirting as a guide.'],
      ],
    },
    birmingham: {
      heading: 'Carpentry in Birmingham homes',
      text: [
        'Doors in older Birmingham houses often stick as the house moves with the seasons, and cellar doors and stairs can need repairs too. Shared houses around Selly Oak may need doors adjusted, locks fitted or frames repaired between tenancies.',
        'Easing a sticking door in Birmingham is usually {range:ease-door}, and hanging a new internal softwood door {range:hang-door-softwood}. Fitting skirting to a room is usually {range:skirting-room}.',
      ],
      tips: ['Photograph the door, frame and hinges', 'Measure the door if it needs replacing', 'Say if it is a fire door in a shared house'],
      faqs: [
        ['Can a carpenter fit fire doors in a Birmingham shared house?', 'Yes, if you say so in your request. Fire doors need the right door, frame, hinges and closer, so describe the job and ask the carpenter how it will meet the standard.'],
      ],
    },
  },

  gardener: {
    london: {
      heading: 'Gardening in small London gardens',
      text: [
        'In many London terraces, the only way to the garden is through the house. Every tool and bag of cuttings goes the same way, so a small garden with no side gate can take longer than a bigger one that\'s easy to reach. Floor covers and a clear path help.',
        'Mowing and edging a small lawn is usually {range:mow-lawn}, and a four-hour tidy {range:garden-tidy}. A hedge-trimming team is usually {range:hedge-trim-hour} per hour. The price covers bagging the cuttings, but taking them away is extra.',
      ],
      tips: ['Show the whole route from the street to the garden', 'Say who will take the cuttings away, and where bags can be left', 'For a shared garden, check who looks after it before you book'],
      faqs: [
        ['Can a gardener work if my London garden has no side access?', 'Often, yes, if tools and bags can safely go through the house. This takes longer and can raise the price, so show the hall, any steps and the back door in your photos.'],
        ['Do I need permission to cut a tree in London?', 'You might. Trees with a preservation order need council consent, and many trees in conservation areas need six weeks\' notice first. Check with your borough council before booking. Large trees also need a specialist.'],
      ],
    },
    croydon: {
      heading: 'Garden clearance, lawns and hedges in Croydon',
      text: [
        'If a Croydon garden has been left for a season, start by clearing it. Long grass can hide stones, wire, uneven ground and animals, so it shouldn\'t be mown straight away. Once it\'s clear, you can see which hedges, beds and parts of the lawn need regular care.',
        'Clearing an overgrown garden is usually {range:overgrown}, while removing a small hedge (2–4 m) is usually {range:hedge-remove-small}. Grinding out a tree stump is usually {range:stump-grind}. Waste removal is extra and can change the total a lot, so show how much there is.',
      ],
      tips: ['Photograph the garden from each corner, not just from the back door', 'Measure hedges, including their height, and show what\'s on both sides', 'Say where pipes or cables run if a stump is being removed'],
      faqs: [
        ['Does Croydon Council collect garden waste?', 'Yes, through a paid yearly subscription, with collections every two weeks. It\'s for homes with their own bins. Check the council\'s website for the current price. A large clearance may need separate waste removal.'],
        ['Can you clear an overgrown Croydon garden in one visit?', 'Sometimes. It depends on its size, the access and how much waste there is. Thick brambles, stumps or lots of rubbish can need more time, so send photos from several angles.'],
      ],
    },
    cardiff: {
      heading: 'Lawn, hedge and garden care in Cardiff',
      text: [
        'A front hedge in Whitchurch, Rhiwbina or Heath needs a different plan from a small yard behind a terrace in Cathays or Splott. For a hedge, height and where the gardener can stand matter most. For a yard, show the rear lane or the route through the house, so there\'s a plan for the cuttings.',
        'Mowing and edging a small lawn in Cardiff is usually {range:mow-lawn}. Hedge trimming with a team is usually {range:hedge-trim-hour} per hour, or {range:hedge-height-hour} per hour for work at height. A four-hour garden tidy is usually {range:garden-tidy}.',
      ],
      tips: ['If a hedge is on the boundary, speak to your neighbour about access', 'Check for nesting birds before any hedge is cut', 'If the lawn is very wet, wait until it drains before mowing'],
      faqs: [
        ['Can garden cuttings go in my Cardiff green bin?', 'Yes, if they fit. Cardiff Council collects garden waste every two weeks, but you may need to register first. Check your collection days and what it accepts. Larger amounts may need to be taken away separately.'],
        ['Can I cut a hedge if birds are nesting in it?', 'No. It\'s against the law to intentionally damage or destroy a wild bird\'s nest while it\'s being built or used. Check the hedge carefully. If there is an active nest, wait until the birds have left.'],
      ],
    },
    birmingham: {
      heading: 'Gardening in Birmingham',
      text: [
        'Houses in Moseley, Kings Heath, Harborne and Hall Green often have long, narrow back gardens with access only through the house or a shared entry. Birmingham City Council only collects garden waste from homes that pay for its garden waste service, so say whether the gardener needs to take cuttings away.',
        'Mowing a lawn in Birmingham is usually {range:mow-lawn}, and a garden tidy {range:garden-tidy}. Clearing an overgrown garden is usually {range:overgrown}.',
      ],
      tips: ['Say how the gardener gets to the back garden', 'Photograph the whole garden from the house', 'Say whether you have a garden waste bin'],
      faqs: [
        ['Will the gardener take the waste away?', 'If you ask. Anyone who takes waste away must be a registered waste carrier, which you can check on the Environment Agency\'s public register.'],
      ],
    },
  },

  removals: {
    london: {
      heading: 'Moving home in London: parking, stairs and lifts',
      text: [
        'On a London move, the distance from the door to the van can matter more than the distance between homes. A long walk, a small lift or several flights of stairs slows down every load. Check parking and lift times at both addresses before you choose a time.',
        'A two-hour man and van booking for a few items is usually {range:few-items}. A one-bed move is usually {range:move-1bed}, and a two-bed move {range:move-2bed}. Congestion Charge and ULEZ costs can be added, depending on the van and the route. Parking permits aren\'t included.',
      ],
      tips: ['Give the floor and lift details for both addresses', 'Book the lift or loading bay at both buildings', 'Measure your largest item and the narrowest doorway or turn on the stairs'],
      faqs: [
        ['Do I need to book parking for a London move?', 'You might. Each borough has its own rules, and some need several days\' notice. Check with the council at both addresses. If you live in a block, ask the building manager about its loading area too.'],
        ['Can a sofa be moved from a London flat with narrow stairs?', 'It depends on its size, the turns in the stairs and whether it comes apart. Measure both and send photos of every turn. Taking furniture apart isn\'t included unless you ask for it.'],
      ],
    },
    croydon: {
      heading: 'House moves and furniture delivery in Croydon',
      text: [
        'A move from a Croydon family home is easy to underestimate if you only count bedrooms. The loft, garage and shed can fill a lot of the van, and heavy garden items may need two people. List them separately, even if you\'ve already sorted the house.',
        'A three-bed move is usually {range:move-3bed}, and a four-bed move {range:move-4bed}. Packing is separate, usually {range:packing} for a one to four-bed home. If you only need one or two pieces moved, a two-hour man and van booking is usually {range:few-items}.',
      ],
      tips: ['Photograph what\'s going from the loft, garage and shed', 'Say which large items need taking apart', 'If the van needs a parking bay or yellow line, check with the council as soon as you know your moving date'],
      faqs: [
        ['How do I reserve parking for a removal van in Croydon?', 'Croydon Council has two options: a suspension for a parking bay, and a dispensation for parking on yellow lines. Apply well before you move, because both need notice. Check the council\'s website for the current times and charges.'],
        ['Is packing included in a Croydon house move?', 'No. Loading, transport and unloading are included, but packing and boxes aren\'t. Packing for a one to four-bed home is usually {range:packing}. If you\'re packing yourself, finish before the team arrives.'],
      ],
    },
    cardiff: {
      heading: 'Student, flat and family moves in Cardiff',
      text: [
        'For a student move in Cathays or Roath, moving a few boxes and one desk is very different from emptying a shared house. Make a separate list for each person, and agree one pick-up time. In Cardiff Bay, ask both buildings about lifts, loading areas and moving hours before you book.',
        'A two-hour man and van booking for a few items in Cardiff is usually {range:few-items}. A one-bed move is usually {range:move-1bed}, and a three-bed move {range:move-3bed}. Packing, storage and parking permits aren\'t included.',
      ],
      tips: ['Label boxes by person and room in a shared house', 'Check when you can collect the new keys before you choose a time', 'Photograph rear lanes, steps and any tight access'],
      faqs: [
        ['Can I book a small student move in Cardiff?', 'Yes. A two-hour man and van booking for a few items is usually {range:few-items}. List the boxes and furniture, and say how many stops you need. Extra people, stops or stairs can change the price.'],
        ['Where can a removal van park in Cardiff?', 'Check the signs at both addresses, and ask Cardiff Council if the street has permit bays or restrictions. Don\'t assume the van can use your resident permit. For an apartment, ask the managing agent about loading too.'],
      ],
    },
    birmingham: {
      heading: 'Moving home in Birmingham',
      text: [
        'Narrow terraced streets and permit-parking areas can make it hard to stop a van outside. For a city-centre flat, book the lift and loading bay, and check whether the route takes the van into the Clean Air Zone inside the Middleway.',
        'A 1-bed move in Birmingham is usually {range:move-1bed}, and a 3-bed move {range:move-3bed}. Moving a few items is usually {range:few-items}.',
      ],
      tips: ['List the big items and anything that needs taking apart', 'Say how many floors and stairs at each end', 'Check parking and lift times at both addresses'],
      faqs: [
        ['When do Birmingham removals get busy?', 'Summer and the end of each month, when tenancies change over, including student houses around Selly Oak. Book early for those dates.'],
      ],
    },
  },

  builder: {
    london: {
      heading: 'Brickwork and plaster repairs in London homes',
      text: [
        'Many older London homes have soft bricks and lime mortar. Repairing the joints with hard cement can trap water and damage the bricks, so ask which mortar the builder will use. Matching the colour and shape of the old joints can take more time than replacing plain mortar.',
        'Patching a small area of plaster is usually {range:patch-plaster}, and skimming a room {range:skim-room}. Repointing brickwork is usually {range:repoint-brick-m2} per m². Scaffolding isn\'t included. All building prices are guide prices until the builder sees the job.',
      ],
      tips: ['Photograph the whole wall, then a close-up of the bricks and joints', 'Show cracks with a ruler beside them, and say if they are growing', 'Check your lease before changing outside walls or a wall inside a flat'],
      faqs: [
        ['Should an old London brick wall be repointed with cement?', 'Often not. Older bricks usually need a softer lime mortar that lets moisture out. Ask the builder to check the bricks and existing mortar first. Listed buildings may also need consent.'],
        ['Do I need to tell my London neighbour about building work?', 'Some work on a shared wall or boundary, and some digging near a neighbour\'s building, needs formal notice under the Party Wall Act. Check before work starts. This is separate from planning permission and building control.'],
      ],
    },
    croydon: {
      heading: 'Garden walls, plaster and chimney repairs in Croydon',
      text: [
        'If a Croydon garden wall is leaning, replacing a few loose bricks may not be enough. The cause could be below ground, such as tree roots or failed foundations. Keep people away from it. If it could fall on the pavement, contact the council straight away.',
        'Repairing a section of garden wall is usually {range:garden-wall}, and repointing a chimney {range:repoint-chimney}. Repointing the whole front of a house is usually {range:repoint-front}. Scaffolding, a skip and matching bricks cost extra, and the builder confirms the guide price on site.',
      ],
      tips: ['Photograph the wall from both ends to show any lean, but keep clear of it', 'Show nearby trees, raised soil and cracks in the ground', 'For a chimney, take photos from the street and don\'t go onto the roof'],
      faqs: [
        ['Can part of a leaning garden wall be repaired?', 'Sometimes, but only if the rest of the wall and its foundations are sound. A wall that is moving may need to be rebuilt, which can cost more than a small repair. Keep people away until it has been checked.'],
        ['Who owns the garden wall between two Croydon homes?', 'It isn\'t always clear. Check both homes\' deeds and speak to your neighbour. There\'s no general rule that you own the wall on the left or right. If it\'s shared, some work needs formal notice.'],
      ],
    },
    cardiff: {
      heading: 'Stone, brick and plaster repairs in Cardiff',
      text: [
        'Many older Cardiff terraces have stone at the front and brick around the doors, windows or back of the house. They may need different mortar, so photograph each part. Before replacing damp plaster, find out where the water is coming from. A leaking gutter, failed joints or a leak indoors can all leave similar marks.',
        'Repointing stonework in Cardiff is usually {range:repoint-stone-m2} per m², compared with {range:repoint-brick-m2} per m² for brick. Patching a small area of plaster is usually {range:patch-plaster}, and skimming a room {range:skim-room}. These are guide prices, and scaffolding and matching stone are extra.',
      ],
      tips: ['Photograph damp on the inside and the same part of the wall outside', 'Show the gutters and downpipes near the damp patch', 'Ask which mortar the builder will use before any joints are removed'],
      faqs: [
        ['Can a stone-fronted Cardiff house be repointed with cement?', 'Hard cement can damage older stone, and lime mortar is often a better match. Ask the builder to check the stone and the mortar already there before work starts.'],
        ['Do I need permission to change the front of a Cardiff house?', 'You might, especially if the home is listed or in a conservation area. Some Cardiff conservation areas have extra rules about covering brick or stone. Check with Cardiff Council before changing how it looks.'],
      ],
    },
    birmingham: {
      heading: 'Building work in Birmingham',
      text: [
        'Many Birmingham terraces are solid brick, with garden walls and chimneys that need repointing over time. Work on a shared wall can need a party wall notice to your neighbours, and in conservation areas like Moseley and Bournville outside changes may need permission.',
        'Patching plaster in Birmingham is usually {range:patch-plaster}, and repairing a garden wall {range:garden-wall}. Repointing a chimney is usually {range:repoint-chimney}.',
      ],
      tips: ['Photograph the whole wall as well as the damage', 'Say if the wall is shared with a neighbour', 'Say how waste and materials can get in and out'],
      faqs: [
        ['Do I need a party wall notice in Birmingham?', 'For some work on or near a shared wall, yes, under the Party Wall etc. Act 1996. Small repairs like repointing usually don\'t need one, but ask the builder.'],
      ],
    },
  },
};

// The main page for each live area (/areas/croydon/): what's different about
// booking there, example prices and local questions. Same rules as above.
// jobs: [trade, price-guide job, job page slug or null, clearer name if needed].
export const areaGuides = {
  london: {
    heading: 'Home repairs across London',
    text: [
      'London homes range from terraced houses to flats in large blocks, so start by checking who looks after the problem. If you own or rent a flat, the freeholder, landlord or managing agent may be responsible for the roof, shared pipes, outside walls and hallway lights. If it\'s yours to fix, check your building\'s rules before you book.',
      'Parking and access also affect the job. Say if there\'s a concierge, lift booking or code, and where a van can stop. Fixmet uses London prices in every borough it covers. Parking and congestion charges can raise the price.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'unblock-drain', 'blocked-drain'], ['electrician', 'eicr-flat', 'eicr', 'Electrical safety report (EICR), studio or 1-bed flat'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed'], ['handyman', 'tv-mount', 'tv-mounting'], ['painter-decorator', 'paint-room']],
    faqs: [
      ['Should I book a repair myself in a London flat?', 'Check who is responsible first. If you rent, report it to your landlord or agent. If you own the flat, check your lease. Shared pipes, roofs and outside walls are often the freeholder\'s job.'],
      ['Are Fixmet prices the same in every London borough?', 'Each trade uses the same London prices in every borough Fixmet covers. Your own price still depends on the job, access, parking and parts.'],
    ],
  },
  croydon: {
    heading: 'Home repairs across Croydon',
    text: [
      'Croydon has flats around the town centre and houses with gardens, garages and extensions further out, in places like Purley and Selsdon. Those extra spaces are easy to miss. If the problem is in a garage, an extension or the garden, say so and show how to reach it.',
      'For water or drain problems, ask a neighbour whether they have the same problem. Thames Water supplies most of the borough and SES Water supplies the south, but Thames Water deals with shared sewers. Croydon is part of Fixmet\'s London service, so London prices apply.',
    ],
    jobs: [['gutter-cleaning', 'gutter-joint', 'gutter-repair'], ['gutter-cleaning', 'clean-semi'], ['roofer', 'roof-leak'], ['gardener', 'overgrown'], ['handyman', 'half-day'], ['removals', 'move-3bed']],
    faqs: [
      ['Which parts of Croydon does Fixmet cover?', 'Fixmet covers Croydon as part of its London service, including South Croydon, Thornton Heath, Purley, Addiscombe, Selhurst and Selsdon. Enter your postcode in the app to check your address.'],
      ['Does Fixmet charge London prices in Croydon?', 'Yes. Croydon uses the same prices as the rest of our London service. Your own price still depends on the job, access and parts.'],
    ],
  },
  cardiff: {
    heading: 'Home repairs across Cardiff',
    text: [
      'What you need to show depends on your part of Cardiff. For terraces in Cathays, Roath, Canton and Splott, include any rear lane or shared gutter. For family homes around Whitchurch, show the side access, garden and height of the house. For Cardiff Bay apartments, add the parking, entry and lift details.',
      'If you rent, report repairs to your landlord or agent before booking. If you\'re a landlord, plan the order of work between tenants: repairs first, then painting, then cleaning. Cardiff has its own prices, so they aren\'t based on London rates.',
    ],
    jobs: [['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'tripping-fuse'], ['gutter-cleaning', 'clean-terrace'], ['window-cleaner', 'outside-terrace', null, 'Clean the outside windows of a terraced house or bungalow'], ['cleaner', 'eot-3bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 3-bed'], ['carpenter', 'ease-door', 'door-repair']],
    faqs: [
      ['Which parts of Cardiff does Fixmet cover?', 'Areas include the city centre, Cathays, Roath, Canton, Pontcanna, Llandaff, Whitchurch, Splott and Cardiff Bay. Enter your postcode in the app to check your address.'],
      ['Are Cardiff prices different from London prices?', 'Yes. Fixmet sets prices for Cardiff separately. Many jobs cost less than in London, but not all of them. This page and each trade page show Cardiff prices.'],
    ],
  },
  birmingham: {
    heading: 'Home repairs across Birmingham',
    text: [
      'Birmingham\'s Victorian terraces often have cellars, shared entries between houses and gutters that run across several homes, so show how to reach the back and any cellar steps. For a city-centre or Jewellery Quarter flat, add the entry code, lift and loading details.',
      'If you rent, report repairs to your landlord or agent before you book. Birmingham has its own prices, set from what local firms charge, so they aren\'t based on London rates.',
    ],
    jobs: [['plumber', 'fix-leak', null], ['plumber', 'unblock-drain', null], ['electrician', 'socket-switch', null], ['handyman', 'tv-mount', null], ['cleaner', 'eot-2bed', null, 'End of tenancy clean, 2-bed'], ['gardener', 'overgrown', null]],
    faqs: [
      ['Which parts of Birmingham does Fixmet cover?', 'Areas include the city centre, Edgbaston, Moseley, Harborne, Selly Oak and Kings Heath. Enter your postcode in the app to check your address.'],
      ['Are Birmingham prices different from London prices?', 'Yes. Fixmet sets Birmingham prices separately, from what local firms charge, and most jobs cost less than in London. Each trade page shows Birmingham prices.'],
    ],
  },
  sheffield: {
    heading: 'Plumbing across Sheffield',
    text: [
      'Fixmet is open for plumbing in Sheffield, with other trades to follow. Many homes here are Victorian terraces on steep streets with the stopcock in the cellar, so say how many steps there are and how to reach the cellar when you book.',
      'If you rent, report a leak to your landlord or agent first. Sheffield has its own plumbing prices, set from what local firms charge.',
    ],
    jobs: [['plumber', 'fix-leak', null], ['plumber', 'unblock-drain', null], ['plumber', 'toilet-repair', null], ['plumber', 'replace-tap', null]],
    faqs: [
      ['Which trades can I book in Sheffield?', 'Plumbing for now. Other trades show expected prices and will open later. Enter your postcode in the app to check your address.'],
      ['Which parts of Sheffield does Fixmet cover?', 'Areas include the city centre, Ecclesall, Crookes, Nether Edge and Hillsborough. Enter your postcode in the app to check your address.'],
    ],
  },
};
