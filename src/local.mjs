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
  },
};
