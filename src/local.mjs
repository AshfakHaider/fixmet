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
      more: [
        ['Gutter cleaning prices by type of London home', '<ul><li><strong>Small terrace:</strong> {range:clean-terrace}</li><li><strong>Semi:</strong> {range:clean-semi}</li><li><strong>Four-bed detached:</strong> {range:clean-detached}</li><li><strong>Three-storey house:</strong> {range:clean-three-storey}</li></ul><p>These prices include clearing the downpipes and taking the waste away.</p>'],
        ['Gutters behind a parapet', '<p>A parapet gutter sits behind the front wall, so you can\'t see it from the street. It often has to be reached from a loft hatch, a top-floor window or the roof itself. Say how you get up there, and mention any damp patch on the top-floor ceiling near the front wall. That is often the first sign of a blockage.</p>'],
        ['The best time to book', '<p>Many London streets are lined with plane trees, which have large, tough leaves that are slow to rot. Book for late November or December, once they have dropped. If you can only do it once a year, choose then rather than spring.</p>'],
        ['Cast iron on older houses', '<p>Period homes may still have cast-iron gutters. They are heavy and can crack at the joints, and a repair is usually {range:repair-cast-iron-m} per metre, compared with {range:repair-upvc-m} for plastic. In a conservation area, check with the borough council before swapping iron for plastic.</p>'],
      ],
      tips: ['Photograph the front and back gutters, from far enough away to show every storey', 'Say if the only way to the back is through the house', 'Tell us about a parapet, a glass roof or a conservatory below the gutter'],
      faqs: [
        ['Who cleans the gutters on a London block or converted flat?', 'It depends on your lease. The freeholder or managing agent usually looks after shared gutters, so ask them before you book.'],
        ['Can gutters be cleaned without scaffolding on a three-storey house?', 'Often, yes, with a gutter vacuum used from the ground. Scaffolding or a cherry picker isn\'t included in the price. If one is needed, any new price needs your approval.'],
        ['How much does it cost to clean gutters on a three-storey London house?', 'Usually {range:clean-three-storey} with a gutter vacuum. If the gutter is behind a parapet and can\'t be reached that way, the price may change, and you approve any new price first.'],
        ['How often should gutters be cleaned in London?', 'Once a year suits most homes. Go for twice if trees overhang the roof or you have a parapet or valley gutter, because a blockage there leaks into the house instead of over the edge.'],
      ],
    },
    croydon: {
      heading: 'Gutter cleaning and repairs in Croydon',
      text: [
        'Homes near mature trees need the most attention, because leaves and seeds wash into the gutter and settle at the outlet above the downpipe. If water spills over at one spot in heavy rain, that outlet is the first place to check, whether you\'re in Purley, Selsdon, Addiscombe or South Croydon.',
        'Cleaning a semi-detached house is usually {range:clean-semi}, and a four-bed detached house {range:clean-detached}. If the gutter still drips once it\'s clear, the joint is the likely cause: replacing one is usually {range:gutter-joint}. Cleaning and repairs are priced separately, so show both in your photos.',
      ],
      more: [
        ['Gutter cleaning prices by type of Croydon home', '<ul><li><strong>Small terrace</strong>, such as those in Thornton Heath and Norbury: {range:clean-terrace}</li><li><strong>Semi</strong>, common in Addiscombe and Shirley: {range:clean-semi}</li><li><strong>Four-bed detached house</strong>, common in Purley and Sanderstead: {range:clean-detached}</li><li><strong>Three storeys</strong>, cleaned with a gutter vacuum: {range:clean-three-storey}</li></ul>'],
        ['How often to clear them', '<p>If no trees hang over the roof, once a year is usually enough. Late autumn works best, after the leaves have dropped. Under mature trees, plan a second clean in spring to clear seeds and blossom before summer storms.</p>'],
        ['Homes on a slope', '<p>On the hills around Purley, Coulsdon and Selsdon, the back of a house can be a storey taller than the front. Photograph both sides. A ladder also needs firm, level ground, so mention steep drives, terraced gardens and decking.</p>'],
        ['When the gutter is clear but still overflows', '<p>The blockage may be lower down. If water backs up from the bottom of the downpipe, the drain below it could be blocked, which is a job for a <a href="/plumber/croydon/">plumber in Croydon</a>. Our guide to <a href="/blog/blocked-gutters-signs-and-risks/">blocked gutters</a> shows the signs.</p>'],
      ],
      tips: ['Look from a window or the ground while it rains, and note where the water comes out', 'Photograph the joint, the bracket and the downpipe below it', 'Say if the gutter is plastic or cast iron, and if there are trees close by'],
      faqs: [
        ['Is my Croydon gutter blocked or leaking?', 'Water coming over the front edge usually means a blockage. Water dripping from underneath, at a join, usually means a worn seal or a cracked joint. A sagging length may need new brackets.'],
        ['Do you clear blocked downpipes in Croydon?', 'Yes. Clearing downpipes and checking the flow is part of a gutter clean. A badly blocked downpipe that needs rodding can raise the price, so mention it when you book.'],
        ['How much is gutter cleaning for a semi in Croydon?', 'Usually {range:clean-semi}. Heavy blockages, plants growing in the gutter and a conservatory underneath can take it towards the top of that range.'],
        ['Can fascias and soffits be cleaned at the same visit?', 'Yes. Cleaning fascias and soffits is usually {range:fascia-clean}, and it makes sense to do it while the ladder is up. Add it to your request so it\'s in the price.'],
      ],
    },
    cardiff: {
      heading: 'Gutter cleaning in Cardiff homes',
      text: [
        'In terraces in Roath, Cathays, Canton and Splott, one gutter often runs past several houses. A blockage next door can make water spill over on your side, so check with your neighbours. Clearing a few houses at once can fix the cause instead of moving it along.',
        'A small terraced house in Cardiff is usually {range:clean-terrace}. The semis in Whitchurch, Rhiwbina and Heath are usually {range:clean-semi}. Older cast-iron gutters take more care than plastic ones and can raise the price.',
      ],
      // Extra cards under the local advice: [heading, HTML]. {range:key} works here too.
      more: [
        ['What a gutter clean includes', '<ul><li>Leaves, moss and debris cleared from every run you book</li><li>Downpipes cleared and the gutter flushed to test the flow</li><li>The waste taken away</li><li>Any damage they can see pointed out to you</li></ul><p>Fascias and soffits can be cleaned on the same visit, usually {range:fascia-clean}. Need the glass done too? See <a href="/window-cleaner/cardiff/">window cleaners in Cardiff</a>.</p>'],
        ['Tall houses and awkward gutters', '<p>Three-storey houses, such as the larger Victorian ones around Pontcanna, are usually {range:clean-three-storey}. The cleaner uses a gutter vacuum on long poles, working from the ground.</p><p>A conservatory or back extension under the gutter makes it harder to reach, so show it in your photos. Scaffolding isn\'t included. If your home needs it, any new price needs your approval first.</p>'],
        ['What makes gutter cleaning cost more?', '<ul><li>Height: a three-storey house needs a gutter vacuum or tower, which costs more than a ladder job</li><li>Cast iron, which takes more care than plastic</li><li>Plants and moss: gutters left for years can be packed solid</li></ul><p>It\'s priced per house and number of storeys. Where firms charge by the hour, it\'s about £20 to £35. Evenings and weekends are the normal price. Repairs are priced separately and need your approval first: see <a href="#gutter-repair">gutter repair</a>.</p>'],
      ],
      tips: ['Send one photo of the whole front and another of the back', 'Ask next door whether their side overflows too', 'Show any plants growing in the gutter and any damp patch on the wall below'],
      faqs: [
        ['How much does gutter cleaning cost in Cardiff?', 'It depends on the house. A small terrace is usually {range:clean-terrace}, a semi {range:clean-semi}, a four-bed detached house {range:clean-detached} and a three-storey house {range:clean-three-storey}. You see one fixed price in the app before you book.'],
        ['How often should gutters be cleaned in Cardiff?', 'Once a year suits most homes. Go for twice a year, in late autumn and spring, if there are trees close by or moss on the roof.'],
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
      more: [
        ['Regular round or one-off clean?', '<p>Window cleaners price per house, not per hour. Regular customers on a 4 to 8 week round pay less per visit. A one-off clean, or the first clean after a long gap, can cost up to twice as much.</p>'],
        ['What makes window cleaning cost more?', '<ul><li>Height: send a photo of the highest window you want cleaned</li><li>Inside and out: cleaning inside too roughly doubles the time</li><li>Conservatories: roof panels take longer than windows and are priced separately</li></ul>'],
        ['When you can book', '<p>Window cleaning is planned work, so evenings and weekends are the normal price. You can add <a href="/gutter-cleaning/cardiff/">gutter cleaning in Cardiff</a> at the same time.</p>'],
        ['Reaching the back of a terrace', '<p>Most back windows are cleaned with a long pole and a hose, fed with water from a tank in the van. The hose can come up the rear lane if the gate is open, or through the house if it isn\'t. If you won\'t be at home, leave the gate unlocked and tell the cleaner which windows are over a neighbour\'s yard or extension.</p>'],
        ['Sash windows and small panes', '<p>Houses around Roath Park, Pontcanna and Llandaff often have sash windows or small leaded panes. They take longer, because every pane has its own edges, so include a close-up photo. Say if the paint is flaking or a pane is loose, as a brush can make either worse.</p>'],
        ['After building work', '<p>Paint spots, plaster dust and cement need scraping and softening first, so a clean after an extension or loft conversion costs more than a normal one. Wait until the dusty work has finished, and ask the builder to take stickers and protective film off new glass.</p>'],
      ],
      tips: ['Tell us if there is a rear lane and whether its gate is locked', 'Send a photo of the highest window you want cleaned', 'For a rental, say if you need the inside cleaned between tenants'],
      faqs: [
        ['How much does window cleaning cost in Cardiff?', 'The outside of a terraced house is usually {range:outside-terrace} a visit, a semi {range:outside-semi} and a detached house {range:outside-detached}. Inside and outside for a 3-bed house is usually {range:inside-outside-3bed}.'],
        ['How often should windows be cleaned?', 'Most homes are on a 4 to 8 week round. Regular cleans cost less per visit than one-off cleans.'],
        ['Who cleans the outside windows of a Cardiff Bay apartment?', 'Often the managing agent, through the service charge. Check with them first. You can still book an inside clean.'],
        ['Do you clean conservatory windows in Cardiff?', 'Yes. A conservatory clean is usually {range:conservatory}. Its roof isn\'t part of a normal window clean, so describe that separately.'],
        ['Do I need to be home for a window clean in Cardiff?', 'Not for the outside, as long as the back gate is unlocked and the windows are shut. You do for the inside, or if the only way to the back is through your house.'],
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
      more: [
        ['Work out which roof is leaking', '<p>On a London terrace, where the stain is gives the best clue:</p><ul><li><strong>Top-floor ceiling, near the middle of the house:</strong> often the gutter between the two slopes of a valley roof</li><li><strong>Beside a chimney breast:</strong> often the lead flashing, which is usually {range:lead-flashing-m} per metre to replace</li><li><strong>Kitchen or bathroom at the back:</strong> often the flat extension roof, or the join where it meets the house wall</li><li><strong>Next to a party wall:</strong> check with your neighbour, as the fault may be on their side</li></ul><p>Our guide to a <a href="/blog/roof-leaking-in-rain/">roof leaking in the rain</a> covers what to check from inside.</p>'],
        ['Getting a roofer up there', '<p>In a terrace with no side passage, ladders for the back roof have to come through the house. Scaffolding at the front often stands on the pavement, which needs a licence from the borough council. Ask who arranges the licence, how long it takes and whether it\'s in the scaffolding price.</p>'],
        ['Repair, or a whole new roof?', '<p>Ask for an inspection if you\'ve had more than one leak. A roof inspection and report is usually {range:roof-inspection}, and it gives flat owners something to share before they split the cost. Re-covering half the roof or more usually needs building regulations approval.</p>'],
      ],
      tips: ['Never climb onto the roof: take photos from the ground or a window', 'Photograph the damp patch inside and the roof above it', 'Say how many storeys there are and how to reach the back'],
      faqs: [
        ['Who pays for a roof repair on a converted London house?', 'Your lease decides. The freeholder often arranges roof repairs, with the cost shared between the flats. Tell them or the managing agent before you book.'],
        ['Do I need permission for a roof repair in a London conservation area?', 'Like-for-like repairs often don\'t need planning permission, but different materials might. Listed buildings have stricter rules and may need consent. Check with your borough council first.'],
        ['How much does it cost to fix a leaking roof in London?', 'Finding and repairing a leak is usually {range:roof-leak}. A few slipped tiles reached from a ladder are usually {range:slipped-tiles}. Scaffolding is extra, and the roofer confirms the guide price on site.'],
        ['Do I need a licence for scaffolding in London?', 'If it stands on the pavement or road, yes. The borough council issues it, and the scaffolding firm usually applies. Scaffolding that stays inside your own garden doesn\'t need one.'],
      ],
    },
    croydon: {
      heading: 'Roof and garage roof repairs in Croydon',
      text: [
        'A leaking garage roof needs different checks from a house roof. On a flat garage roof, look for standing water, splits in the felt, and lifted edges where the garage meets the house. On a tiled roof, a tile out of line or pieces in the garden are common signs of damage.',
        'A patch on a felt, rubber or GRP (fibreglass) flat roof is usually {range:flat-roof-m2} per m². Finding and fixing a leak on a house roof is usually {range:roof-leak}. If much of the covering has failed, a patch may not last and you may need a new roof, which these repair prices don\'t cover.',
      ],
      more: [
        ['Garage roof: patch it or replace it?', '<p>Measure the garage first. Repairs to a flat roof are priced per m², so the size of the damaged area matters more than the size of the garage.</p><ul><li><strong>A patch is usually enough</strong> when there is one split or lifted edge and the boards feel firm from inside</li><li><strong>A new covering is more likely</strong> when the boards are soft, water comes in at several places, or an earlier patch has failed</li></ul><p>Our guide to a <a href="/blog/leaking-garage-roof/">leaking garage roof</a> shows what to look for before you send photos.</p>'],
        ['If the garage roof is corrugated cement', '<p>Older sheets can contain asbestos. <a href="https://www.croydon.gov.uk/environment/pollution/asbestos" rel="noopener">Croydon Council\'s advice</a> is to leave a sheet roof in good condition alone, because moving it can release dust. The sheets can\'t go in your household bins, and the council\'s page explains how residents can get rid of them.</p>'],
        ['Storm damage: what to do first', '<ul><li>Keep away from the wall below loose tiles, and don\'t climb up to look</li><li>Take photos from the ground and from an upstairs window</li><li>Tell your insurer before permanent repairs start, and keep every receipt</li><li>If rain is getting in, ask for a temporary make-safe, such as a tarp. It\'s usually {range:make-safe} in Croydon</li></ul>'],
        ['Tiled roofs on interwar houses', '<p>Many 1930s semis in Purley, Coulsdon and Selsdon have hipped roofs, with tiles bedded in mortar along every ridge and hip. That mortar cracks with age, and a loose ridge tile can let in water even when the main tiles look fine. Repairs to clay tiles are usually {range:clay-tiles-m2} per m², and concrete tiles {range:concrete-tiles-m2} per m². A dry ridge, which is clipped on instead of mortared, is usually {range:dry-ridge-m} per metre.</p>'],
      ],
      tips: ['Measure the garage inside and send its length and width', 'Photograph the leak, the roof edges and any join with the house', 'Put a container under the leak, but don\'t walk on the roof'],
      faqs: [
        ['Can a leaking garage roof be patched?', 'Often, if the damage is small and the boards underneath are sound. Soft boards, or splits across most of the roof, usually mean it needs replacing. The roofer checks before work starts.'],
        ['What if my Croydon garage roof might contain asbestos?', 'Older corrugated cement garage roofs can contain asbestos. Don\'t drill, scrape or break it, and say so in your request. Our guide prices don\'t cover asbestos work, so you may need a specialist.'],
        ['How much does a garage roof repair cost in Croydon?', 'A patch on a felt, rubber or GRP garage roof is usually {range:flat-roof-m2} per m². Finding and repairing a leak is usually {range:roof-leak}. These are guide prices, and the roofer confirms yours when they see the roof.'],
        ['Does a new roof in Croydon need building regulations approval?', 'Small repairs usually don\'t. Approval is usually needed when half or more of the roof is re-covered, or when the new covering is much heavier than the old one. Ask the roofer who will arrange it before you agree to the work.'],
      ],
    },
    cardiff: {
      heading: 'Slate and tile roof repairs in Cardiff',
      text: [
        'Many of Cardiff\'s older terraces have slate roofs, while later houses are more likely to have clay or concrete tiles. It\'s worth checking which you have, because natural slate is thinner and costs more to repair. In a terrace, also look where your roof meets next door\'s and around any shared chimney.',
        'Repairing natural slate is usually {range:slate-m2} per m², compared with {range:concrete-tiles-m2} per m² for concrete tiles. If you only need a few slipped tiles replaced from a ladder, it\'s usually {range:slipped-tiles}. Slates that are hard to match, scaffolding and rotten timber underneath can raise the price.',
      ],
      more: [
        ['Repair prices by type of roof', '<ul><li><strong>Natural slate:</strong> {range:slate-m2} per m²</li><li><strong>Clay tiles:</strong> {range:clay-tiles-m2} per m²</li><li><strong>Concrete tiles:</strong> {range:concrete-tiles-m2} per m²</li><li><strong>Flat roof in felt, rubber or GRP:</strong> {range:flat-roof-m2} per m²</li></ul><p>All of these are guide prices. See <a href="/blog/roofer-cost-cardiff/">what a roofer costs in Cardiff</a> for the full list.</p>'],
        ['Chimneys and lead', '<p>In a slate terrace, a leak near the chimney is often the lead, not the slates. Lead flashing is usually {range:lead-flashing-m} per metre to replace. Stepped flashing, which follows the brick courses up the side of a chimney or wall, is usually {range:stepped-flashing-m} per metre. If the chimney is shared, speak to next door before you book.</p>'],
        ['Getting to a roof in a Cardiff terrace', '<p>The back slope may be easier to reach from the lane than through the house, so say how wide the lane is and whether it has a gate. Scaffolding that stands on the pavement needs a licence from Cardiff Council, which the scaffolding firm usually arranges.</p>'],
        ['If rain is coming in now', '<p>A temporary make-safe, such as a tarp, is usually {range:make-safe}. It buys time until the roof is dry enough for a lasting repair. Put a bucket under the drip, move what you can, and photograph the stain as it spreads.</p>'],
      ],
      tips: ['Photograph the roof from across the street, including the houses on each side', 'Keep any fallen slate, so its size and colour can be matched', 'After a storm, stay away from the house until loose slates are safe'],
      faqs: [
        ['Can one slipped slate be replaced on a Cardiff terrace?', 'Often, yes, without replacing the whole roof. The roofer also checks the nearby slates, because several slipping together can mean their fixings are failing.'],
        ['Who pays if the leak is where two Cardiff terraces join?', 'It depends on where the damage is and what your deeds say. Talk to your neighbour and share photos before work starts. Any new price still needs your approval.'],
        ['How much does a roof leak repair cost in Cardiff?', 'Finding and repairing a leak is usually {range:roof-leak}, and replacing a few slipped tiles from a ladder {range:slipped-tiles}. Scaffolding is extra.'],
        ['Can a roof be repaired in the rain?', 'Often not safely. Wet slate is slippery, and sealants and felt need a dry surface. The roofer may fit a temporary cover first, then come back for the full repair.'],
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
    islington: {
      heading: 'Handyman work in Islington terraces and Clerkenwell lofts',
      text: [
        'Islington walls range from listed lime plaster in Barnsbury and Canonbury to concrete pillars in Clerkenwell loft apartments and narrow stairways above Holloway Road shops. Knowing what lies behind the paint lets a handyman bring the right anchors first time.',
        'Putting up shelves across a room is usually {range:shelves-room}, hanging heavy mirrors or pictures {range:hang-pictures}, and changing a door lock {range:lock-change}. Group small repairs into a half-day booking ({range:half-day}) to make the visit count.',
      ],
      tips: ['Check Arsenal home matchdays in N5 and N7 before picking an afternoon slot', 'Photograph the wall beside a light switch if you are unsure whether it is brick, concrete or lath', 'Measure stair turns if flat-pack boxes have to go up to a top-floor maisonette'],
      faqs: [
        ['Can a handyman drill into a listed Georgian wall in Barnsbury?', 'Small internal picture and shelf fixings normally do not need consent, though altering original panelling or historic masonry can. Check with Islington Council if in doubt.'],
        ['Do you handle flat-pack furniture in EC1 apartment blocks?', 'Yes. Building flat-pack furniture is usually {range:flat-pack}. Let us know if the block has a booked service lift or loading bay.'],
      ],
    },
    hackney: {
      heading: 'Handyman jobs across Hackney flats and N16 terraces',
      text: [
        'In Dalston, Hoxton and Hackney Wick new-builds, internal walls are almost always hollow plasterboard over metal studs, whereas Victorian homes in Stoke Newington and Clapton are solid brick. A quick tap test and a couple of photos stop surprises on the day.',
        'Mounting a TV on the wall is usually {range:tv-mount}, resealing a bath or shower {range:reseal}, and assembling flat-pack furniture {range:flat-pack}. Many E8 and N16 renters bundle blinds, curtain rails and loose handles into one {range:half-day} half-day visit.',
      ],
      tips: ['Share approach directions if your street sits behind a Hackney low-traffic filter', 'Tell us if you need cables hidden when mounting a TV on a stud wall', 'In a rented flat, keep written landlord approval before drilling tiles or walls'],
      faqs: [
        ['Can a handyman mount a large TV on a Dalston new-build wall?', 'Usually, yes, using heavy-duty hollow-wall anchors or fixing into the metal or timber studs behind the plasterboard. Send a photo of the wall and bracket first.'],
        ['Can I book small odd jobs before leaving a Hackney flat share?', 'Yes. Tightening hinges, patching minor scuffs, resealing showers and refitting blinds suit a short or half-day booking before the final clean.'],
      ],
    },
    'tower-hamlets': {
      heading: 'Handyman jobs in Canary Wharf towers, Wapping and Bow',
      text: [
        'Getting small jobs done in E14 towers and Wapping warehouse conversions is mostly about building rules: weekday drilling windows, concierge sign-in and knowing whether a wall is drywall or poured concrete. In Bow and Bethnal Green terraces, solid Victorian brick is more common.',
        'Putting up a curtain pole or blind is usually {range:curtain-pole}, mounting a TV {range:tv-mount}, and changing a front or bedroom lock {range:lock-change}. Half a day of odd jobs is usually {range:half-day}.',
      ],
      tips: ['Ask building management which hours hammer-drilling is permitted', 'Add concierge phone numbers and visitor bay instructions to your access notes', 'In converted Wapping warehouses, flag exposed brickwork or ceiling sprinkler pipes'],
      faqs: [
        ['Can a handyman drill concrete walls in a Canary Wharf apartment?', 'Yes, with a hammer drill and masonry fixings, provided it is within your building\'s permitted weekday hours. Say if the wall is solid concrete when you book.'],
        ['Do you assemble flat-pack furniture in Isle of Dogs blocks?', 'Yes. Flat-pack assembly is usually {range:flat-pack}. Check lift dimensions if you have ordered tall wardrobes.'],
      ],
    },
    roath: {
      heading: 'Handyman jobs in Roath terraces and Penylan homes',
      text: [
        'Roath mixes compact student and sharer terraces around Albany Road and City Road with larger Edwardian family houses near Roath Park. Older CF24 walls can be crumbly lime plaster over stone or brick, so shelves, curtain poles and TVs need proper masonry or stud fixings.',
        'Half a day of odd jobs in Roath is usually {range:half-day}. Resealing a bath or shower tray is usually {range:reseal}, and swapping a sticking lock {range:lock-change}.',
      ],
      tips: ['Bundle handles, sealant, blinds and loose hinges into one list', 'Say if parking outside requires a CF24 resident visitor permit', 'For rental turnarounds in Plasnewydd, book handyman fixes before the cleaners arrive'],
      faqs: [
        ['Can a handyman fit locks and door closers for a Roath shared house?', 'Yes. Bedroom locks, latches, handles and minor carpentry adjustments are common pre-inspection jobs in Plasnewydd.'],
        ['Will a handyman reseal a leaking shower tray in Roath?', 'Yes. Removing old mouldy silicone and resealing a bath or shower is usually {range:reseal}. Let the sealant cure before using the shower.'],
      ],
    },
    cathays: {
      heading: 'Handyman repairs for Cathays terraces and student lets',
      text: [
        'Cathays terraces around Woodville Road and Crwys Road see heavy day-to-day wear across shared student houses. Loose banisters, broken blinds, tired bathroom sealant and bedroom door latches are best tackled together before summer check-out inspections.',
        'Minor repairs start around {range:minor-fix}, flat-pack furniture assembly is usually {range:flat-pack}, and a half-day list of odd jobs {range:half-day}.',
      ],
      tips: ['Label photos by room number or bedroom name in a shared house', 'Confirm who will meet the handyman if several contract-holders live there', 'Allow for permit-only street parking across CF24 during term time'],
      faqs: [
        ['Can landlords book a single visit for a Cathays turnover list?', 'Yes. Send photos of every room\'s small repairs together so the handyman can tackle locks, blinds, shelves and sealant in one half-day slot.'],
        ['Do I need my landlord\'s permission before hanging shelves in Cathays?', 'If you rent under a Welsh occupation contract, check your agreement and ask your landlord in writing before drilling into walls.'],
      ],
    },
    canton: {
      heading: 'Handyman jobs in Canton terraces and Pontcanna flats',
      text: [
        'Period homes along Cathedral Road and around Victoria Park have tall sash bay windows, chimney-breast alcoves and original picture rails. Fitting heavy mirrors, bay curtain tracks or alcove shelves calls for clean masonry fixings into solid brick.',
        'Hanging pictures and mirrors is usually {range:hang-pictures}, fitting a curtain pole or blind {range:curtain-pole}, and putting up shelves {range:shelves-few}.',
      ],
      tips: ['Avoid Cardiff City Stadium kick-off times on Cowbridge Road East if you want easier parking', 'Measure ceiling height if curtain poles sit above tall Pontcanna bays', 'Say if your home is in a conservation area before fitting anything outside'],
      faqs: [
        ['Can a handyman fit bay-window curtain tracks in Canton?', 'Yes. Send a photo of the whole bay and say whether the track is already bought and bent to fit.'],
        ['Can you mount a TV above a Victorian fireplace in Pontcanna?', 'Usually, yes, into the brick chimney breast using masonry anchors — avoid mounting above an active open fire or stove because heat damages the screen.'],
      ],
    },
    llandaff: {
      heading: 'Handyman work in Llandaff, Danescourt and Fairwater',
      text: [
        'Walls change completely across CF5: historic cottages around Llandaff Village have thick random stone, whereas 1970s and 1980s family homes in Danescourt and Fairwater have cavity brickwork and lightweight internal plasterboard.',
        'Mounting a TV is usually {range:tv-mount}, building flat-pack wardrobes or beds {range:flat-pack}, and a half day of odd jobs {range:half-day}.',
      ],
      tips: ['Say whether your home is an older stone property or a modern estate house', 'Mention if the job is in a loft, garage or garden shed', 'Check Cardiff Council conservation rules before fixing exterior brackets in Llandaff Village'],
      faqs: [
        ['Can a handyman fix heavy shelves to a stone cottage wall in Llandaff?', 'Yes, with long masonry anchors or resin fixings matched to old stone. Send a close photo of the wall and say what weight the shelf will carry.'],
        ['Do you assemble garden sheds or flat-pack furniture in Danescourt?', 'Yes, flat-pack furniture and general odd jobs are covered; describe box sizes and where the item goes when requesting a price.'],
      ],
    },
    whitchurch: {
      heading: 'Handyman jobs in Whitchurch, Rhiwbina and Heath',
      text: [
        'North-Cardiff semis in Whitchurch, Rhiwbina and Birchgrove often build up a seasonal list of household fixes: easing swollen loft-hatch catches, fitting curtain poles in bay rooms, mounting bedroom TVs and resealing family bathrooms.',
        'Putting up a few shelves is usually {range:shelves-few}, resealing a bath or shower {range:reseal}, and booking a half day to clear a full list {range:half-day}.',
      ],
      tips: ['Walk through upstairs, downstairs and the garage to list every small job at once', 'Note if you are near University Hospital of Wales where daytime street parking is controlled', 'Keep exterior fixes like-for-like in Rhiwbina Garden Village'],
      faqs: [
        ['Can a handyman fit child stairgates and anchor wardrobes in Whitchurch?', 'Yes. Send photos of the stair spindles or wall and say whether you have already bought the gates or brackets.'],
        ['Is a half-day booking better for several odd jobs in Rhiwbina?', 'Yes. Grouping 4–6 small tasks into one half-day visit ({range:half-day}) is almost always better value than booking separate call-outs.'],
      ],
    },
    'cardiff-bay': {
      heading: 'Handyman jobs in Cardiff Bay apartments and Grangetown',
      text: [
        'Modern apartments along the waterfront and Atlantic Wharf use hollow plasterboard stud walls, which means TVs, heavy mirrors and floating shelves need proper cavity toggles or fixing directly into the metal or wooden studs. Neighbouring Grangetown terraces have solid Victorian walls.',
        'Mounting a TV is usually {range:tv-mount} (or {range:tv-mount-hidden} with hidden cables), building flat-pack furniture {range:flat-pack}, and resealing a shower enclosure {range:reseal}.',
      ],
      tips: ['Check your block\'s weekday drilling hours with the concierge', 'Say if you have visitor parking at Century Wharf or Atlantic Wharf', 'Measure lift doors before ordering large flat-pack items'],
      faqs: [
        ['Can you wall-mount a TV on a Cardiff Bay apartment stud wall?', 'Yes, using rated hollow-wall anchors or fixing into the studs behind the plasterboard. The handyman checks the wall before drilling.'],
        ['Can a handyman replace a silicone seal on a waterfront flat shower?', 'Yes. Cutting out failing silicone and resealing a shower tray or bath is usually {range:reseal}.'],
      ],
    },
    croydon: {
      heading: 'Handyman and home maintenance in Croydon',
      text: [
        'Home maintenance in Croydon is often a list of small jobs: a lock that sticks, sealant that has gone black, a loose shelf and curtains still to go up. Book them together, unless one needs a specialist trade.',
        'Resealing a bath or shower is usually {range:reseal}, changing a door lock {range:lock-change}, putting up a few shelves {range:shelves-few}, and half a day of odd jobs {range:half-day}. If the handyman finds something that legally needs a qualified electrician or a Gas Safe engineer, they can\'t include it.',
      ],
      tips: ['Walk through the home and put all the jobs on one list', 'Send a close photo and one of the whole area for each job', 'Have locks, blinds or other items ready, and check that they fit'],
      faqs: [
        ['How much does TV mounting cost in Croydon?', 'Mounting a TV on a bracket you supply is usually {range:tv-mount} in Croydon, or {range:tv-mount-hidden} with the cables hidden. Send a photo of the wall and the TV size to see a fixed price before you book.'],
        ['How much does flat-pack furniture assembly cost in Croydon?', 'Usually {range:flat-pack}, depending on how many pieces there are and their size. If you have several small jobs, half a day of a handyman\'s time is usually {range:half-day}, which can work out cheaper than booking each one.'],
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
      more: [
        ['What a handyman costs in Birmingham, job by job', '<ul><li><strong>Hang pictures or a mirror:</strong> {range:hang-pictures}</li><li><strong>Put up a curtain pole or blind:</strong> {range:curtain-pole}</li><li><strong>Put up a few shelves:</strong> {range:shelves-few}</li><li><strong>Change a door lock:</strong> {range:lock-change}</li><li><strong>Reseal a bath or shower:</strong> {range:reseal}</li><li><strong>Mount a TV with the cables hidden:</strong> {range:tv-mount-hidden}</li></ul><p>Have a bigger job in mind? See <a href="/handyman/birmingham/tv-mounting/">TV mounting</a> or <a href="/handyman/birmingham/flat-pack-assembly/">flat-pack assembly in Birmingham</a>.</p>'],
        ['One job or half a day?', '<p>For a single small job, book just that job. Once you have three or four, half a day at {range:half-day} is often better value, because you pay for one visit instead of several. Put the jobs in order of importance, so the ones that matter most get done first.</p>'],
        ['Getting a Selly Oak or Edgbaston let ready', '<p>Walk round with the check-out report and list everything in one go: loose handles, blown sealant, missing curtain poles, sticking doors, a lost key. Send a photo of each. If a lock needs changing, say whether the front door is shared, because other tenants will need keys too.</p>'],
        ['Jobs that need another trade', '<ul><li>New circuits, fuse boxes and anything in a bathroom\'s wet area: an <a href="/electrician/birmingham/">electrician</a></li><li>Hidden leaks and pipework: a <a href="/plumber/birmingham/">plumber</a></li><li>New doors, skirting or rotten timber: a <a href="/carpenter/birmingham/">carpenter</a></li><li>Gas: a Gas Safe registered engineer, which Fixmet doesn\'t offer</li></ul>'],
      ],
      tips: ['Write a list of every job, with a photo of each', 'Say whether you have the fixings, or need them supplied', 'In a flat, check the building\'s rules on drilling hours'],
      faqs: [
        ['Can a handyman fix things before a tenancy check in Birmingham?', 'Yes. Small repairs such as loose handles, sticking doors, sealant and shelves suit a half-day booking. Anything involving gas, wiring or plumbing needs the right trade.'],
        ['Can you mount a TV on a Victorian wall?', 'Usually, with the right fixings. Lath and plaster needs fixing into the timber studs or through to the brick behind, so photos of the wall help.'],
        ['How much is a handyman for half a day in Birmingham?', 'Usually {range:half-day}, not counting materials. Send the full list with photos, so the price covers every job on it.'],
        ['Can a handyman change a lock in Birmingham?', 'Yes, usually for {range:lock-change}. Photograph the lock from both sides and the edge of the door. In a rented home, ask your landlord first.'],
        ['Do I need to buy the materials?', 'Supply the item being fitted, such as the TV bracket, shelves or blind. Standard screws, plugs and fixings are included.'],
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
    islington: {
      heading: 'Plumbing in Islington Georgian conversions and N7 flats',
      text: [
        'Lower-ground flats in Barnsbury and Canonbury frequently sit below the main street sewer and rely on macerator units or small pumps, while upper maisonettes in Highbury and Holloway often share soil stacks and incoming cold mains with neighbouring flats.',
        'Fixing a visible leak in Islington is usually {range:fix-leak}, clearing a blocked sink or toilet {range:unblock-drain}, and replacing a kitchen or bathroom tap {range:replace-tap}. Hard Thames Water supply is a common cause of stiff isolation valves and running cisterns.',
      ],
      tips: ['Say straight away if your toilet or sink runs through a macerator pump', 'Find out whether your stopcock is inside the flat or in a shared hallway', 'Check Arsenal home matchdays if you live near Emirates Stadium in N5 or N7'],
      faqs: [
        ['Can a plumber fix a leak in a basement flat in Canonbury?', 'Yes, for accessible pipework, taps, traps and valves. Mention any macerator or sump pump in your photos so the plumber brings suitable parts.'],
        ['Who deals with a shared drain backing up in an Islington conversion?', 'Inside the property boundary, shared drains serving multiple flats are usually the freeholder\'s responsibility; public sewers belong to Thames Water.'],
      ],
    },
    hackney: {
      heading: 'Plumbing in Hackney terraces and E8 new-build flats',
      text: [
        'Hackney pairs older Victorian pipework in Stoke Newington and Clapton — often extended into loft en-suites — with modern Dalston and Hackney Wick blocks using concealed cisterns and communal hot-water HIUs. Hard London water leaves scale in shower cartridges and fill valves across both.',
        'Repairing a running or leaking toilet is usually {range:toilet-repair}, fixing a pipe or under-sink leak {range:fix-leak}, and replacing a stiff stopcock {range:stopcock}.',
      ],
      tips: ['In a new-build flat, photograph any access panel above a concealed toilet cistern', 'Say which floor the bathroom is on if water pressure is weak in a loft room', 'Note any Hackney low-traffic filter when giving directions to your street'],
      faqs: [
        ['Why does my Dalston flat have lukewarm water from a communal system?', 'Many E8 and E9 blocks use a heat interface unit (HIU) fed by a central plant room. If neighbours have the same issue, contact your managing agent; Fixmet plumbers handle standard domestic water pipes, taps and toilets, not gas boilers.'],
        ['Can a plumber replace a seized stopcock in a Stoke Newington terrace?', 'Yes. Replacing a stuck stopcock is usually {range:stopcock}, plus parts. Photograph the pipe around it so the plumber can see the material and access.'],
      ],
    },
    'tower-hamlets': {
      heading: 'Plumbing in Canary Wharf apartments, Wapping and Bow',
      text: [
        'In E14 high-rises and Wapping riverside conversions, water pressure comes from building-wide booster pumps and toilets usually sit behind tiled concealed cisterns. In Bow and Bethnal Green terraces, conventional visible pipework and older Victorian drains are far more common.',
        'Fixing a leak under a sink or pipe joint is usually {range:fix-leak}, repairing a running toilet {range:toilet-repair}, and unblocking a sink, bath or toilet {range:unblock-drain}.',
      ],
      tips: ['Ask your concierge where the flat\'s individual isolation valve is located', 'Photograph the flush plate and any removable access panel on a concealed cistern', 'Check whether the building requires a plumber\'s public liability details before signing in'],
      faqs: [
        ['Can a plumber repair a concealed toilet in a Canary Wharf flat?', 'Yes, provided there is a removable flush plate or access hatch to reach the fill and flush valves. Say if the box is fully tiled over.'],
        ['All taps in my Isle of Dogs block have lost pressure — should I book a plumber?', 'No — check with your concierge or managing agent first. Whole-block pressure drops usually point to the building\'s booster pump or a Thames Water supply issue.'],
      ],
    },
    roath: {
      heading: 'Plumbing in Roath terraces and Penylan family homes',
      text: [
        'Victorian terraces around Albany Road, City Road and Plasnewydd almost always place the kitchen and bathroom in a rear offshoot, meaning supply pipes run the full length of the house from the front stopcock. Larger Penylan semis often have extra en-suites and downstairs toilets.',
        'Fixing a visible leak in Roath is usually {range:fix-leak}, repairing a toilet {range:toilet-repair}, and clearing a blocked sink or drain {range:unblock-drain}. Soft Dŵr Cymru Welsh Water means tap drips are usually worn washers or cartridges rather than limescale.',
      ],
      tips: ['Check under the stairs or near the front door for the main stopcock', 'In a shared house, show every housemate where the stopcock and toilet isolation valves are', 'If several houses along a Roath terrace back up together, call Welsh Water about the shared sewer'],
      faqs: [
        ['Why does the toilet in my Roath terrace keep running?', 'Usually a worn fill valve washer or flush valve seal inside the cistern. Fixing a running toilet in Cardiff is typically {range:toilet-repair}, plus parts.'],
        ['Can a plumber fit a new radiator in a Penylan house?', 'Yes. Fitting a radiator on existing water pipework is usually {range:fit-radiator} before parts. Fixmet does not work on gas boilers or gas pipes.'],
      ],
    },
    cathays: {
      heading: 'Plumbing in Cathays shared houses and CF24 terraces',
      text: [
        'Shared student terraces around Woodville Road and Crwys Road put heavy daily demand on showers, sinks and toilets. Hair-blocked shower traps, leaking under-sink waste pipes and constantly running cisterns are the most frequent call-outs in CF24.',
        'Unblocking a sink, shower or toilet is usually {range:unblock-drain}, repairing a toilet {range:toilet-repair}, and fixing a visible pipe or tap leak {range:fix-leak}.',
      ],
      tips: ['If you rent in Cathays, report leaks to your landlord or letting agent before booking privately', 'Turn off the small slotted isolation valve behind a leaking toilet or tap to stop water damage', 'Photograph under the sink and inside the cistern lid when requesting a price'],
      faqs: [
        ['Who pays for plumbing repairs in a Cathays student house?', 'Under the Renting Homes (Wales) Act, landlords are normally responsible for keeping pipes, sinks and toilets in working order, unless damage was caused by tenants. Contact your landlord or agent first.'],
        ['How much is an outside drain clearance in Cathays?', 'Clearing an external drain inside your boundary is usually {range:external-drain}. If neighbours\' drains are backing up too, contact Dŵr Cymru Welsh Water first.'],
      ],
    },
    canton: {
      heading: 'Plumbing in Canton terraces and Pontcanna townhouses',
      text: [
        'Three- and four-storey Victorian houses around Cathedral Road and Pontcanna are frequently split into flats with long vertical pipe runs and shared rainwater or soil pipes. Terraces near Victoria Park often have older rear outside drains running into back lanes.',
        'Fixing a visible leak is usually {range:fix-leak}, replacing a kitchen or bathroom tap {range:replace-tap}, and clearing an outside drain {range:external-drain}.',
      ],
      tips: ['In a Pontcanna flat conversion, alert the flat upstairs straight away if damp appears on your ceiling', 'Photograph old pipe joints under the bath or kitchen sink before boxing is disturbed', 'Avoid booking around stadium kick-off times on Cowbridge Road East if the job is non-urgent'],
      faqs: [
        ['Why is water pressure weak on the top floor of a Pontcanna house?', 'Narrow older lead or copper supply pipes struggle to feed upper floors when downstairs taps run. A plumber can check your stopcock and internal valves; check Welsh Water if the whole street is low.'],
        ['Can a plumber swap a leaking kitchen mixer tap in Canton?', 'Yes. Replacing a tap (labour) is usually {range:replace-tap} once you have your replacement tap ready.'],
      ],
    },
    llandaff: {
      heading: 'Plumbing in Llandaff Village, Danescourt and Fairwater',
      text: [
        'Plumbing across CF5 spans historic cottages near Llandaff Cathedral — where pipes can snake under old floors — and 1970s–90s estate homes in Danescourt and Fairwater that often still have loft cold-water storage tanks and ageing ballcocks.',
        'Fixing a leak is usually {range:fix-leak}, fitting a new radiator {range:fit-radiator}, and installing an outside garden tap {range:outside-tap}.',
      ],
      tips: ['Say whether you have a combi boiler or a cold-water tank in the loft', 'Check the loft hatch is clear if the leak or overflow comes from upstairs', 'Photograph the outside wall and nearest cold pipe if you want an outside tap fitted'],
      faqs: [
        ['Why is the overflow pipe dripping outside my Danescourt house?', 'A dripping overflow usually means a worn ball valve in the loft cold-water tank or toilet cistern. A plumber can replace the valve and stop the constant drip.'],
        ['Can a plumber replace a stuck stopcock in a Fairwater semi?', 'Yes. Replacing a seized stopcock is usually {range:stopcock} plus parts.'],
      ],
    },
    whitchurch: {
      heading: 'Plumbing in Whitchurch, Rhiwbina and Heath family homes',
      text: [
        'Interwar semis in Whitchurch, Rhiwbina and Heath often have extended kitchens, downstairs toilets and large back gardens — making tap swaps, outside garden taps, radiator upgrades and blocked garden gullies regular plumbing requests in CF14.',
        'Replacing a tap is usually {range:replace-tap}, fitting an outside tap {range:outside-tap}, and fixing a visible leak {range:fix-leak}.',
      ],
      tips: ['Say if tree roots or leaves sit close to an outside gully that backs up', 'Measure existing radiator pipe centres before buying a replacement radiator', 'Check Dŵr Cymru Welsh Water\'s outage map if pressure drops across the street'],
      faqs: [
        ['Can a plumber fit an outside tap for my Whitchurch garden?', 'Yes. Fitting an outside tap with a double check valve is usually {range:outside-tap}, plus parts. Send a photo of the kitchen sink cold pipe and the outside wall behind it.'],
        ['Do your plumbers service gas boilers in Rhiwbina?', 'No. Gas and boiler work must legally be done by a Gas Safe registered engineer, and Fixmet does not offer gas work. We cover water pipes, taps, toilets, drains and radiators.'],
      ],
    },
    'cardiff-bay': {
      heading: 'Plumbing in Cardiff Bay flats and Grangetown terraces',
      text: [
        'Waterfront apartments in CF10 rarely have gas, relying on electric hot-water cylinders in a hallway cupboard and concealed cisterns behind tiled bathroom panels. Neighbouring Grangetown terraces have traditional ground-floor kitchens and rear-extension bathrooms.',
        'Fixing a visible leak in Cardiff Bay is usually {range:fix-leak}, repairing a running or leaking toilet {range:toilet-repair}, and clearing a blocked sink or bath {range:unblock-drain}.',
      ],
      tips: ['Check whether your flat\'s main shut-off valve is in the utility cupboard or a locked corridor riser', 'Send a photo of the toilet flush plate and any access hatch for concealed cisterns', 'Note visitor parking rules for Century Wharf, Celestia or Atlantic Wharf'],
      faqs: [
        ['Who fixes a leak coming from an apartment above mine in Cardiff Bay?', 'Tell your upstairs neighbour and the managing agent immediately so they can isolate the source. You can still book a plumber to check pipes inside your own flat.'],
        ['Can a plumber replace an immersion-tank valve or tap in CF10?', 'Standard taps, traps, toilets and accessible water valves are covered. For unvented hot-water cylinders (which need G3 qualification), ask the plumber about their certificate before work starts.'],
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
    islington: {
      heading: 'Electrical work in Islington conversions and EC1 lofts',
      text: [
        'Georgian townhouses in Barnsbury and Canonbury and Victorian terraces in Highbury have often been rewired piecemeal as flats were carved out. Meters commonly sit together in a basement vault while each flat has its own consumer unit.',
        'Tracing a tripping circuit in Islington is usually {range:tripping-fuse}, replacing a socket or switch {range:socket-switch}, and an EICR for a 1-bed flat {range:eicr-flat}.',
      ],
      tips: ['Photograph your consumer unit clearly and say whether the electric meter is in a communal basement', 'Check whether the building is Grade II listed before planning chased-in new sockets', 'If neighbours have no power either, call 105 (UK Power Networks)'],
      faqs: [
        ['Does my Islington flat need a five-year EICR?', 'Yes if it is privately rented in England — landlords must have an EICR at least every five years and share a copy with tenants.'],
        ['Can an electrician replace an old bathroom extractor fan in N1?', 'Yes. Installing or replacing an extractor fan is usually {range:fan-install}, or {range:fan-repair} for a repair.'],
      ],
    },
    hackney: {
      heading: 'Electrical work in Hackney flats, studios and terraces',
      text: [
        'Hackney\'s mix of Victorian terraces in Stoke Newington and Clapton alongside modern Dalston and Hackney Wick blocks means electrical jobs range from upgrading old fuse boxes to fixing bathroom extractor fans, induction-hob trips and electric-heating controls.',
        'Finding a tripping fault is usually {range:tripping-fuse}, adding a new socket {range:new-socket}, and replacing a consumer unit {range:fuse-box}. An EICR for a 2–3 bed home is usually {range:eicr}.',
      ],
      tips: ['Unplug appliances on the tripping circuit one by one before booking to spot a faulty kettle or toaster', 'Tell us if your property is under Hackney selective or HMO licensing and needs an EICR certificate', 'Photograph the consumer unit with its circuit labels visible'],
      faqs: [
        ['Are Hackney landlords required to keep an EICR up to date?', 'Yes — all private rentals in England need an EICR at least every five years, and Hackney\'s selective and additional licensing wards check compliance closely.'],
        ['Can an electrician replace spotlights and switches in an E8 flat?', 'Yes. Replacing a light fitting is usually {range:light-fitting} and a socket or switch {range:socket-switch}.'],
      ],
    },
    'tower-hamlets': {
      heading: 'Electrical work in Canary Wharf towers and E1/E3 homes',
      text: [
        'High-rise apartments in Canary Wharf and Limehouse are largely all-electric, with higher loads on immersion heaters, panel radiators, electric hobs and mechanical ventilation. Older Bow and Bethnal Green terraces are more likely to need extra sockets or consumer-unit upgrades.',
        'Tracing a tripping circuit is usually {range:tripping-fuse}, replacing a faulty socket or cooker switch {range:socket-switch}, and an EICR for a studio or 1-bed flat {range:eicr-flat}.',
      ],
      tips: ['Check whether your flat\'s main meter and isolator sit in a locked corridor cupboard controlled by the concierge', 'Note the building\'s permitted weekday hours before booking noisy chasing or drilling', 'Call 105 if the whole block or street loses power'],
      faqs: [
        ['Why does the immersion or hob switch keep tripping in my E14 flat?', 'A failing heating element or worn isolator switch is a common cause in all-electric flats. Switch it off at the consumer unit and book an electrician to test the circuit.'],
        ['Do I need a qualified electrician for a new consumer unit in Tower Hamlets?', 'Yes. Consumer unit replacements are notifiable under Part P of the Building Regulations — ask the electrician about their NICEIC or NAPIT registration before work starts.'],
      ],
    },
    roath: {
      heading: 'Electrical work in Roath terraces and Plasnewydd rentals',
      text: [
        'Victorian terraces around Albany Road and City Road often house multiple sharers running space heaters, kettles and desks on older ring circuits. Under Welsh law, every rented home in Roath must also keep a valid five-year EICR and interlinked mains smoke alarms on every floor.',
        'Finding out why a fuse keeps tripping in Roath is usually {range:tripping-fuse}, an EICR for a 2–3 bed house {range:eicr}, and replacing a socket or switch {range:socket-switch}.',
      ],
      tips: ['Ask housemates what was switched on when the circuit tripped', 'For an EICR in a Plasnewydd HMO, tell us the number of bedrooms and consumer units', 'Call 105 (National Grid) if the whole street is out'],
      faqs: [
        ['What smoke alarms are required in a rented Roath house?', 'Under the Renting Homes (Wales) Act, rented homes in Wales must have mains-powered, interlinked smoke alarms on every storey.'],
        ['How much is a consumer unit upgrade in Roath?', 'Replacing a fuse box in Cardiff is usually {range:fuse-box}. Always confirm Part P certification with the electrician before work starts.'],
      ],
    },
    cathays: {
      heading: 'Electrical work and EICRs in Cathays student houses',
      text: [
        'Cathays has one of the highest concentrations of licensed shared student houses in Wales. Between annual tenancy handovers in June and July, landlords regularly book EICRs, extra bedroom sockets, extractor-fan repairs and mains smoke-alarm upgrades.',
        'An EICR for a 2–3 bed home is usually {range:eicr} (larger HMOs with extra circuits cost more), replacing a light fitting {range:light-fitting}, and tracing a tripping fuse {range:tripping-fuse}.',
      ],
      tips: ['Book landlord EICRs well before June so there is time to complete any C1 or C2 remedial work', 'Check all bedroom doors are accessible when the electrician arrives to test sockets', 'Report scorched sockets or burning smells to your landlord immediately and switch off the circuit'],
      faqs: [
        ['How often does a Cathays HMO need an electrical test?', 'At least every five years under the Renting Homes (Wales) Act — or sooner if the previous report or your Cardiff HMO licence specifies a shorter period.'],
        ['Can a student tenant book an electrician in Cathays?', 'Report electrical faults to your landlord or letting agent first, as keeping the wiring safe is the landlord\'s legal duty in Wales.'],
      ],
    },
    canton: {
      heading: 'Electrical work in Canton terraces and Pontcanna flats',
      text: [
        'Tall Victorian townhouses off Cathedral Road and family terraces near Victoria Park often mix original high-ceiling lighting drops with later extensions and converted-flat sub-boards. Replacing heavy chandeliers, upgrading bathroom fans and fixing old switches are common jobs here.',
        'Fitting a light is usually {range:light-fitting}, adding a new socket {range:new-socket}, and investigating a tripping circuit {range:tripping-fuse}.',
      ],
      tips: ['Mention ceiling height if a light fitting sits above a tall Pontcanna stairwell or bay room', 'Photograph the consumer unit and any older wooden-backed fuse boxes', 'If hall lights in a converted Cathedral Road house are out, inform the freeholder'],
      faqs: [
        ['Can an electrician fit a heavy chandelier on a high Pontcanna ceiling?', 'Yes — send a photo of the room and the light fitting\'s weight so the electrician brings the right ladder and ceiling-joist support.'],
        ['Do I need an EICR before letting out a flat in Canton?', 'Yes. Landlords in Wales must hold a satisfactory EICR (at least every five years) and provide a copy to the contract-holder.'],
      ],
    },
    llandaff: {
      heading: 'Electrical work in Llandaff, Danescourt and Fairwater',
      text: [
        'Across CF5, older stone homes in Llandaff Village and 1970s–80s semis in Danescourt and Fairwater often still run older fuse boards without modern RCD protection, or detached garage circuits that trip after heavy Cardiff rain.',
        'Replacing a fuse box is usually {range:fuse-box}, fixing a tripping circuit {range:tripping-fuse}, and installing an EV charger (including charger) {range:ev-charger}.',
      ],
      tips: ['Say whether the fault affects a detached garage, conservatory or outdoor light', 'Photograph the fuse board with the cover closed and note where the meter sits', 'For an EV charger, include a photo of your driveway and consumer unit'],
      faqs: [
        ['Should I replace an old 1980s fuse box in Fairwater or Danescourt?', 'Older boards without RCD protection do not meet current safety standards. An EICR ({range:eicr}) tells you whether a full consumer-unit upgrade is needed.'],
        ['Can an electrician run power to a garage in Llandaff North?', 'Yes. Outdoor and garage circuits are notifiable under Part P — ask the electrician about NICEIC or NAPIT registration and certification before work starts.'],
      ],
    },
    whitchurch: {
      heading: 'Electrical work in Whitchurch, Rhiwbina and Heath',
      text: [
        'Suburban semis with driveways across Whitchurch, Rhiwbina and Coryton are well suited for EV chargers, garden-office circuits and kitchen socket upgrades. Rented homes near University Hospital of Wales in Heath also need regular five-year EICRs under Welsh rules.',
        'Adding a new socket is usually {range:new-socket}, fitting a home EV charger {range:ev-charger}, and installing an extractor fan {range:fan-install}.',
      ],
      tips: ['Photograph your consumer unit, meter and driveway together when pricing an EV charger', 'Say if your home is in Rhiwbina Garden Village before adding visible exterior fittings', 'Note if the tripping happens only when outside lights or garden tools are used'],
      faqs: [
        ['Can I have a home EV charger installed on a Whitchurch driveway?', 'Usually, yes. The electrician checks your main fuse rating, earthing and cable route from the consumer unit to the drive before confirming.'],
        ['How much is an EICR for a 3-bed semi in Heath?', 'An EICR for a 2–3 bed house in Cardiff is usually {range:eicr}. Any remedial work needed afterwards is priced separately.'],
      ],
    },
    'cardiff-bay': {
      heading: 'Electrical work in Cardiff Bay flats and Grangetown',
      text: [
        'Waterfront apartments in CF10 are almost entirely electric, meaning electric heaters, water-heater timers, induction hobs and bathroom extractor fans work hard all year. Grangetown terraces more commonly need extra sockets, light fittings and tripping-fault checks.',
        'Repairing a bathroom extractor fan is usually {range:fan-repair} (or {range:fan-install} for a new one), replacing a socket or switch {range:socket-switch}, and an EICR for a 1-bed flat {range:eicr-flat}.',
      ],
      tips: ['Photograph the consumer unit inside your hallway cupboard and note which switch tripped', 'Tell your concierge when the electrician is arriving and if they need meter-cupboard access', 'Call 105 if the entire block or street has lost power'],
      faqs: [
        ['Why has my Cardiff Bay flat\'s electric heater or hot water stopped working?', 'A failed fused spur, timer switch or thermostat is often the culprit. Photograph the switch and consumer unit so an electrician can price the repair.'],
        ['Do Cardiff Bay landlords need mains-linked smoke alarms?', 'Yes. Under the Renting Homes (Wales) Act, rented flats in Wales must have mains-powered, interlinked smoke alarms (and a valid five-year EICR).'],
      ],
    },
    croydon: {
      heading: 'Finding an electrical problem in Croydon',
      text: [
        'First, work out if the problem is in one circuit, your whole home or the street. If your neighbours have no power either, call 105. If only your garage or extension is off, tell the electrician when it was added and which switch controls it. That helps narrow the search.',
        'Finding out why a circuit keeps tripping is usually {range:tripping-fuse}, and fitting a light is usually {range:light-fitting}. If the fuse box needs replacing, that is usually {range:fuse-box}. An old fuse box doesn\'t always need replacing, so ask what the tests show first.',
      ],
      more: [
        ['EICRs for Croydon landlords', '<p>An electrical safety report (EICR) is usually {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed home. Give a new tenant a copy before they move in, and finish any urgent repairs within 28 days, or sooner if the report says so. Our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a> explains the codes.</p>'],
        ['Charging an electric car at home', '<p>Houses in Purley, Coulsdon and Shirley often have a drive close to the fuse box, which keeps the cable short. Installing an EV charger, with the charger included, is usually {range:ev-charger}. Photograph the fuse box, the meter and the place you want the charger, and say how far apart they are. The electrician also has to tell the local network operator about the new charger.</p>'],
        ['Power in garages, sheds and garden rooms', '<p>Garages are often fed by one old cable from the house. If you want to run a freezer, power tools or a heater out there, say so, because the circuit may need upgrading. Adding a new socket is usually {range:new-socket}, but a long run or a new outdoor circuit costs more.</p>'],
        ['Converted houses', '<p>In a Victorian house split into flats, the meters may be together in the hallway while your fuse box is inside your flat. Photograph both, and check you can get into the meter cupboard on the day. Wiring in the shared hallway is normally the freeholder\'s job.</p>'],
      ],
      tips: ['Check whether your neighbours and the street lights still have power', 'Say which extension, garage or outdoor circuit is affected', 'Find any certificates for earlier electrical work'],
      faqs: [
        ['Should I call an electrician or 105 in Croydon?', 'Call 105, free, if the whole street has no power. If your neighbours have power and yours is off, look for a tripped switch if it\'s safe. If it trips again, leave it off and book an electrician. Call 999 if there is a fire.'],
        ['Can an electrician check my Croydon garage or extension?', 'Yes. Send photos of its sockets, lights and any separate fuse box, and say what isn\'t working. Keep away from damaged cables, and don\'t touch anything that is wet.'],
        ['How much does an EICR cost in Croydon?', 'Usually {range:eicr-flat} for a studio or 1-bed flat and {range:eicr} for a 2–3 bed home. Any repairs it finds are priced separately.'],
        ['What paperwork should I get after electrical work in Croydon?', 'For a new circuit or fuse box, an Electrical Installation Certificate, plus a building regulations certificate within 30 days. For smaller work, such as adding a socket to an existing circuit, a Minor Works Certificate.'],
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
    islington: {
      heading: 'Cleaning in Islington flats and N1/N5 terraces',
      text: [
        'From compact rented flats off Upper Street and Holloway Road to tall Georgian maisonettes in Barnsbury and Clerkenwell lofts, Islington cleans often centre on tackling London limescale in bathrooms and grease in busy flat kitchens.',
        'A regular clean is usually {range:regular-clean}, a deep clean of a 2-bed flat {range:deep-clean-2bed}, and an end-of-tenancy clean {range:eot-1bed} for a 1-bed or {range:eot-2bed} for a 2-bed.',
      ],
      tips: ['Defrost the freezer the night before an end-of-tenancy clean so it can be wiped through', 'Photograph the shower glass, taps and inside the oven so enough time is allowed', 'Note any key-safe, concierge or buzz-in details in N1 and EC1 blocks'],
      faqs: [
        ['Can a cleaner tackle heavy limescale in an Islington bathroom?', 'Yes — send close photos of the shower screen and taps. Mention natural stone tiles so the cleaner avoids harsh acidic descalers.'],
        ['Should I book an end-of-tenancy clean before or after moving out of my Holloway flat?', 'Always after all furniture and personal items are gone, so every cupboard, skirting board and floor corner can be cleaned properly.'],
      ],
    },
    hackney: {
      heading: 'Cleaning in Hackney flat shares and family terraces',
      text: [
        'Hackney has high rental turnover across Dalston, Hoxton and Homerton alongside Victorian family terraces in Stoke Newington and Clapton. In shared flats, kitchen extractors, ovens and dark bathroom tiles are the areas that need the most work at check-out.',
        'An end-of-tenancy clean is usually {range:eot-2bed} for a 2-bed or {range:eot-3bed} for a 3-bed, a single oven clean {range:oven-clean}, and a regular 3-hour clean {range:regular-clean}.',
      ],
      tips: ['In a flat share, empty shared fridges and cupboards completely before the cleaner arrives', 'Say if your E8 or E9 flat has a balcony door or internal floor-to-ceiling glazing to wipe', 'Include any carpet or sofa cleaning ({range:sofa-clean}) separately if needed'],
      faqs: [
        ['Can a Hackney landlord insist on a receipt from a professional cleaner?', 'No — under the Tenant Fees Act in England, a landlord cannot force you to hire a professional cleaner, but you must return the flat to the cleanliness shown on your check-in inventory.'],
        ['Do cleaners bring their own kit to Hackney flats?', 'Yes, cleaners bring standard cleaning products and equipment. Flag any special surface care or allergy preferences in your booking notes.'],
      ],
    },
    'tower-hamlets': {
      heading: 'Cleaning in Canary Wharf apartments, Wapping and Bow',
      text: [
        'Apartments in E14 and along the river in Wapping and Limehouse feature integrated appliances, glass shower screens and wide internal windows that show streaks quickly. In Bow and Bethnal Green terraces, family kitchens and stairs are the main focus.',
        'An end-of-tenancy clean is usually {range:eot-1bed} for a studio or 1-bed and {range:eot-2bed} for a 2-bed. A deep clean of a 2-bed flat is usually {range:deep-clean-2bed}, and a single oven clean {range:oven-clean}.',
      ],
      tips: ['Let your concierge know a cleaner is arriving and whether keys are being left at reception', 'List extras like inside the fridge, dishwasher filter or internal balcony doors', 'Book end-of-tenancy cleans with a day to spare before your check-out inspection'],
      faqs: [
        ['Can my Canary Wharf concierge hand keys to the cleaner?', 'Usually, yes, if you notify reception in advance and put the sign-in details in your booking notes.'],
        ['Is internal window cleaning included in an E14 end-of-tenancy clean?', 'Reachable inside glass and sills are normally wiped during a move-out clean; outside glazing on high floors is handled by the building\'s own contract.'],
      ],
    },
    roath: {
      heading: 'Cleaning in Roath terraces and Penylan family homes',
      text: [
        'Roath spans busy student and sharer terraces around Albany Road and City Road alongside bigger Edwardian family houses near Roath Park. Soft Welsh water means bathrooms clear quickly, leaving ovens, kitchen cupboards and downstairs loos as the main priorities.',
        'A regular clean in Roath is usually {range:regular-clean}, an end-of-tenancy clean {range:eot-2bed} for a 2-bed or {range:eot-3bed} for a 3-bed, and a single oven clean {range:oven-clean}.',
      ],
      tips: ['Book early in June and July if you are leaving a shared Plasnewydd house', 'Photograph the oven interior and fridge shelves with the doors open', 'Say how many bathrooms and floors the house has'],
      faqs: [
        ['How much is a move-out clean for a 3-bed terrace in Roath?', 'An end-of-tenancy clean for a 3-bed home in Cardiff is usually {range:eot-3bed}. Larger 4–5 bed shared houses are typically {range:eot-4bed}.'],
        ['Can I book a fortnightly regular clean in Penylan?', 'Yes. Choose a regular clean ({range:regular-clean}) and tell us which rooms matter most each visit.'],
      ],
    },
    cathays: {
      heading: 'Student move-out and house cleaning in Cathays',
      text: [
        'Hundreds of Cathays student houses around Woodville Road, Senghennydd Road and Crwys Road change over within the same fortnight every summer. Shared kitchens with double fridges and heavily used ovens take the bulk of the cleaning time.',
        'An end-of-tenancy clean for a 3-bed home is usually {range:eot-3bed}, and {range:eot-4bed} for a 4–5 bed shared house. A standalone single oven clean is usually {range:oven-clean}.',
      ],
      tips: ['Make sure every housemate has removed food, posters and bin bags before the cleaner starts', 'Include every fridge, freezer and bathroom in your photo set', 'Take dated photos of each room afterwards for your deposit scheme'],
      faqs: [
        ['When should we book a Cathays student house end-of-tenancy clean?', 'Book 2–3 weeks ahead for late June or early July, scheduled for the day after everyone has moved out and before key handover.'],
        ['Do cleaners remove leftover student rubbish in Cathays?', 'No — cleaners do not haul away bin bags or furniture. Empty the house first and put recycling out for Cardiff Council collection.'],
      ],
    },
    canton: {
      heading: 'Cleaning in Canton terraces and Pontcanna flats',
      text: [
        'Period flats along Cathedral Road and family terraces around Victoria Park often combine tall sash windows, stripped floorboards, wood-burning stoves and large family kitchens. Mentioning original wood floors or fireplace soot helps the cleaner bring the right kit.',
        'A regular clean is usually {range:regular-clean}, a deep clean of a 2-bed flat {range:deep-clean-2bed}, and a 3-seater sofa clean {range:sofa-clean}.',
      ],
      tips: ['Say if you have waxed or oiled wooden floors that need gentle products', 'Count extra storeys and bathrooms in taller Pontcanna townhouses', 'Schedule non-urgent cleans away from stadium event times on Cowbridge Road East'],
      faqs: [
        ['Can a cleaner do a one-off spring deep clean in Canton?', 'Yes. A deep clean covers skirting boards, doors, kitchen degreasing and bathrooms from top to bottom ({range:deep-clean-2bed} for a typical 2-bed home).'],
        ['Do cleaners clean range cookers in Pontcanna kitchens?', 'Yes. A range cooker clean is priced separately, usually {range:range-cooker} in Cardiff.'],
      ],
    },
    llandaff: {
      heading: 'House cleaning in Llandaff, Danescourt and Fairwater',
      text: [
        'From character cottages around Llandaff Cathedral to three- and four-bed family semis in Danescourt and Fairwater, CF5 homes often include conservatories, utility rooms and multiple bathrooms that need more time than a standard flat.',
        'A regular clean is usually {range:regular-clean}, an end-of-tenancy clean for a 3-bed home {range:eot-3bed}, and a double oven clean {range:oven-double}.',
      ],
      tips: ['Include downstairs toilets, utility rooms and conservatories in your room count', 'Flag delicate stone floors or slate hearths in older Llandaff Village cottages', 'Mention pets so enough time is allowed for upholstery and stair hair'],
      faqs: [
        ['Can I book just an oven clean in Danescourt or Fairwater?', 'Yes. A single oven is usually {range:oven-clean} and a double oven {range:oven-double} in Cardiff. Make sure the oven is completely cool first.'],
        ['Do I need to supply a vacuum or cleaning sprays in Llandaff?', 'No — cleaners bring their own products and kit, though you can ask them to use your own if you prefer.'],
      ],
    },
    whitchurch: {
      heading: 'Home cleaning in Whitchurch, Rhiwbina and Heath',
      text: [
        'Busy family semis in Whitchurch, Rhiwbina and Birchgrove — and rented homes near University Hospital of Wales in Heath — are well suited to regular weekly or fortnightly cleans as well as deep cleans after decorating or kitchen work.',
        'A regular clean is usually {range:regular-clean}, an after-builders clean {range:after-builders} per hour, and a 4–5 bed end-of-tenancy clean {range:eot-4bed}.',
      ],
      tips: ['Wait until all builders\' rubble is removed and dust has settled before booking an after-builders clean', 'List priority rooms for a regular clean (kitchen, bathrooms, hallways)', 'Mention if parking near Heath Hospital requires a resident visitor permit'],
      faqs: [
        ['What is the difference between a regular clean and a deep clean in Whitchurch?', 'A regular clean keeps kitchens, bathrooms, dusting and floors on top of things; a deep clean tackles build-up inside cupboards, skirting, tiles and neglected corners.'],
        ['Can cleaners clean a mattress or sofa in Rhiwbina?', 'Yes. Mattress cleaning is usually {range:mattress-clean} and a 3-seater sofa {range:sofa-clean}.'],
      ],
    },
    'cardiff-bay': {
      heading: 'Apartment cleaning in Cardiff Bay and Grangetown',
      text: [
        'Cardiff Bay\'s high proportion of rented waterfront apartments around Century Wharf, Celestia and Atlantic Wharf creates year-round demand for inventory-ready end-of-tenancy cleans, focusing on integrated ovens, glass showers and balcony doors.',
        'An end-of-tenancy clean in CF10 is usually {range:eot-1bed} for a 1-bed flat and {range:eot-2bed} for a 2-bed. A deep clean of a 2-bed flat is usually {range:deep-clean-2bed}.',
      ],
      tips: ['Arrange concierge key release and visitor parking ahead of the cleaner\'s arrival', 'Check your check-in inventory for extras like the washer-dryer filter, extractor and balcony glass', 'Empty every kitchen cupboard and defrost the freezer before a move-out clean'],
      faqs: [
        ['How long does a 2-bed Cardiff Bay end-of-tenancy clean take?', 'Typically 4 to 6 hours depending on the number of bathrooms and oven condition, with a fixed price confirmed before you book.'],
        ['Will a cleaner wipe the inside of balcony doors in CF10?', 'Yes — reachable internal glass and patio-door tracks are easy to include; note them in your booking photos.'],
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
      more: [
        ['What carpentry jobs cost in Cardiff', '<ul><li><strong>Hanging an internal door, softwood door included:</strong> {range:hang-door-softwood}</li><li><strong>Hanging an internal door, hardwood door included:</strong> {range:hang-door-hardwood}</li><li><strong>Fitting an external door:</strong> {range:external-door}</li><li><strong>Repairing a section of decking:</strong> {range:decking-repair}</li></ul><p>If your job isn\'t here, describe it and send photos. You still see a price before you book.</p>'],
        ['Doors that only stick in winter', '<p>Wood takes in moisture, so a door that closes well in July can jam in January. Mark where it rubs while it\'s sticking. Don\'t plane off too much, or it will rattle and let in draughts once it dries out. Bare wood on the top and bottom edges lets damp in, so paint or seal those edges after the door is eased.</p>'],
        ['Doors in shared houses', '<p>In a licensed shared house in Cathays or Plasnewydd, bedroom and kitchen doors may need to be fire doors with a closer. A fire door has to be fitted in a certain way, with the right gaps, seals and hinges, so it costs more than an ordinary door. Say what your licence or inspection report asks for, and check whether the door has a label on its top edge.</p>'],
        ['Decking in a wet climate', '<p>Soft or springy boards usually mean rot, and it often starts where boards touch the ground or sit against a wall. Lift or look under one edge if you can, and photograph the frame below. Replacing a few boards won\'t last if the frame has gone.</p>'],
      ],
      tips: ['Say if you want to keep the original door, hinges and handle', 'Photograph the edge of the door to show its thickness and hinges', 'For old skirting, send a photo of its shape with a ruler beside it'],
      faqs: [
        ['Can you repair an original wooden door in Cardiff?', 'Often, yes. Loose hinges and small damaged areas can usually be repaired. If there is widespread rot or the frame has moved, it may be a bigger job.'],
        ['Can old skirting be matched in a Cardiff terrace?', 'Sometimes a standard shape is close enough. Others need to be made to match, which costs more and takes longer. Keep a piece of the old skirting as a guide.'],
        ['How much does it cost to hang a door in Cardiff?', 'An internal door is usually {range:hang-door-softwood} with a softwood door included, or {range:hang-door-hardwood} with a hardwood one. An external door is usually {range:external-door} to fit.'],
        ['Can a carpenter trim doors after new flooring goes in?', 'Yes. Easing one door is usually {range:ease-door}. If several need trimming, list them all in one request. Don\'t let anyone trim a fire door without checking how much the maker allows.'],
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
    jobs: [['gutter-cleaning', 'gutter-joint', 'gutter-repair'], ['roofer', 'roof-leak', 'roof-leak-repair'], ['roofer', 'roof-inspection', 'flat-roof-repair', 'Flat or garage roof inspection'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed'], ['handyman', 'half-day'], ['removals', 'move-3bed']],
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
    jobs: [['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'tripping-fuse', 'fuse-box-replacement', 'Tripping fuse or circuit fault'], ['gutter-cleaning', 'gutter-joint', 'gutter-repair'], ['roofer', 'roof-leak', 'roof-leak-repair'], ['cleaner', 'eot-3bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 3-bed'], ['carpenter', 'ease-door', 'door-repair']],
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
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'unblock-drain', 'blocked-drain'], ['electrician', 'socket-switch', 'socket-installation'], ['handyman', 'tv-mount', 'tv-mounting'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed'], ['carpenter', 'ease-door', 'door-repair'], ['gutter-cleaning', 'gutter-joint', 'gutter-repair']],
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
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'unblock-drain', 'blocked-drain'], ['plumber', 'toilet-repair', 'toilet-repair'], ['plumber', 'replace-tap', 'tap-replacement'], ['plumber', 'fit-radiator', 'radiator-fitting']],
    faqs: [
      ['Which trades can I book in Sheffield?', 'Plumbing for now. Other trades show expected prices and will open later. Enter your postcode in the app to check your address.'],
      ['Which parts of Sheffield does Fixmet cover?', 'Areas include the city centre, Ecclesall, Crookes, Nether Edge and Hillsborough. Enter your postcode in the app to check your address.'],
    ],
  },

  // ---------- London boroughs ----------

  camden: {
    heading: 'Home repairs in Camden (NW1, NW3, NW5, NW6, WC1)',
    text: [
      'Camden homes are heavily weighted towards converted Victorian and Georgian townhouses in Kentish Town, Camden Town and Belsize Park, plus listed terraces in Bloomsbury and hillside villas in Hampstead. Before booking a leak, drain or lighting job in a conversion, check whether the fault sits inside your flat or in a shared stack or hallway.',
      'Almost every residential street in Camden falls inside a controlled parking zone, and WC1 is inside the Congestion Charge zone. Mention visitor parking e-permits and any conservation-area restrictions when you send photos. Fixmet charges standard London rates across Camden.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'eicr', 'eicr', 'Electrical safety report (EICR), 2–3 bed'], ['handyman', 'shelves-few'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed']],
    faqs: [
      ['Do Camden jobs use London prices?', 'Yes. Every trade in Camden uses Fixmet\'s London price guide, with your exact fixed price confirmed from photos before you book.'],
      ['What should I mention about parking in Camden?', 'Say whether you can provide a Camden visitor e-permit or if the van needs a paid bay, and note if your address in WC1 sits inside the Congestion Charge zone.'],
    ],
  },
  islington: {
    heading: 'Home repairs in Islington (N1, N4, N5, N7, N19, EC1)',
    text: [
      'Islington combines listed Georgian squares in Canonbury and Barnsbury with converted Victorian houses in Highbury and Holloway and loft apartments around Angel and Clerkenwell. Basement macerators, communal basement meter cupboards and matchday parking controls around Emirates Stadium are the local details that matter most.',
      'Tell us if your address sits inside EC1\'s Congestion Charge zone or near N5/N7 Arsenal matchday zones so we can factor access cleanly into your upfront price.',
    ],
    jobs: [['plumber', 'unblock-drain', 'blocked-drain'], ['plumber', 'replace-tap', 'tap-replacement'], ['electrician', 'socket-switch', 'socket-installation'], ['handyman', 'flat-pack', 'flat-pack-assembly'], ['cleaner', 'eot-1bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 1-bed']],
    faqs: [
      ['Can I book trades on Arsenal matchdays in N5 and N7?', 'Yes, though parking around Emirates Stadium is tightly restricted on matchdays. Mention it in your booking notes or pick a morning slot.'],
      ['Does Fixmet cover all trades in Islington?', 'Yes — this page covers plumbers, electricians, handymen and cleaners, and you can book all 11 live trades at London prices through the app.'],
    ],
  },
  hackney: {
    heading: 'Home repairs in Hackney (E2, E5, E8, E9, N16)',
    text: [
      'Hackney runs from Victorian family terraces in Stoke Newington and Clapton to modern apartment blocks in Dalston, Hoxton and Hackney Wick. Low-traffic camera filters across residential streets mean clear approach directions help tradespeople arrive without detours.',
      'Whether you need a landlord EICR in a licensed flat, a TV mounted on a metal-stud new-build wall, or an end-of-tenancy clean for a shared flat in E8, you see one fixed price from photos before booking.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['electrician', 'eicr-flat', 'eicr', 'Electrical safety report (EICR), 1-bed flat'], ['handyman', 'tv-mount', 'tv-mounting'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed'], ['cleaner', 'oven-clean', 'oven-cleaning']],
    faqs: [
      ['Can I book a landlord EICR in Hackney?', 'Yes. Private landlords in England need an EICR at least every five years, and Hackney enforces selective and HMO licensing across several wards.'],
      ['How do Hackney low-traffic neighbourhoods affect bookings?', 'Give your postcode and note which main road to approach from if your street has camera-enforced planters or school-street hours.'],
    ],
  },
  'tower-hamlets': {
    heading: 'Home repairs in Tower Hamlets (E1, E2, E3, E14)',
    text: [
      'Booking a tradesperson in Canary Wharf, Limehouse or Wapping is shaped by building rules: 24-hour concierges, service-lift bookings, weekday noise hours and concealed cisterns or all-electric heating. In Bow, Whitechapel and Bethnal Green, older Victorian terraces bring more traditional pipework and brickwork.',
      'Add concierge sign-in steps, fob access and loading-bay rules in your booking notes so the tradesperson gets straight to your flat on the first attempt.',
    ],
    jobs: [['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'tripping-fuse', 'fuse-box-replacement', 'Tripping fuse or circuit fault'], ['handyman', 'tv-mount', 'tv-mounting'], ['cleaner', 'eot-1bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 1-bed'], ['cleaner', 'deep-clean-2bed', 'deep-cleaning']],
    faqs: [
      ['Can tradespeople sign in at my Canary Wharf concierge?', 'Yes. Add your building\'s sign-in rules, concierge number and loading-bay details when booking, and check permitted weekday working hours.'],
      ['Do Tower Hamlets flats pay London prices?', 'Yes. Fixmet applies standard London rates across E1, E2, E3 and E14, with your exact price shown before you confirm.'],
    ],
  },
  southwark: {
    heading: 'Home repairs in Southwark (SE1, SE5, SE15, SE16, SE22)',
    text: [
      'Southwark stretches from Bermondsey and Rotherhithe warehouse apartments to Victorian family houses in Peckham, Camberwell and East Dulwich. In riverside conversions, check access to shared service ducts; in SE22 and SE15 houses, garden trees near clay drains and outdoor circuits are frequent culprits.',
      'Fixmet covers every Southwark postcode at London rates, with upfront fixed prices for plumbing, electrical work, handyman lists and cleaning.',
    ],
    jobs: [['plumber', 'unblock-drain', 'blocked-drain'], ['electrician', 'socket-switch', 'socket-installation'], ['handyman', 'half-day'], ['cleaner', 'eot-3bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 3-bed'], ['cleaner', 'deep-clean-2bed', 'deep-cleaning']],
    faqs: [
      ['Does Fixmet cover both SE1 flats and SE22 houses?', 'Yes — from Borough, Bermondsey and Rotherhithe down to Camberwell, Peckham and East Dulwich. Enter your postcode in the app to price your job.'],
      ['Do I need Dulwich Estate approval for repairs?', 'Internal repairs do not, though external changes to roofs, windows or masonry in parts of Dulwich may fall under the Dulwich Estate Scheme of Management.'],
    ],
  },
  lambeth: {
    heading: 'Home repairs in Lambeth (SE11, SW2, SW4, SW8, SW9, SW16)',
    text: [
      'Lambeth mixes new riverside developments in Vauxhall with Victorian flat conversions across Brixton, Clapham and Stockwell and family houses in Streatham and Kennington. Flat shares and rented conversions drive heavy demand for fast plumbing fixes, EICRs, TV mounting and move-out cleans.',
      'Check if a new-build Vauxhall flat still sits under developer snagging cover before paying privately, and note Lambeth\'s evening controlled parking zones in your booking details.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['electrician', 'eicr-flat', 'eicr', 'Electrical safety report (EICR), 1-bed flat'], ['handyman', 'tv-mount', 'tv-mounting'], ['handyman', 'flat-pack', 'flat-pack-assembly'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed']],
    faqs: [
      ['Can I book a tradesperson in Clapham or Brixton at short notice?', 'Yes — choose Instant in the app to offer the job to available pros nearby straight away, or schedule any slot from 2 hours ahead.'],
      ['Does Fixmet cover Streatham and Kennington too?', 'Yes. All Lambeth postcodes (SE11, SW2, SW4, SW8, SW9 and SW16) are covered as part of our London service.'],
    ],
  },
  wandsworth: {
    heading: 'Home repairs in Wandsworth (SW11, SW12, SW15, SW17, SW18)',
    text: [
      'Wandsworth\'s extended Victorian and Edwardian family houses in Battersea, Balham, Tooting and Earlsfield — alongside riverside apartments in Putney — often combine loft bathrooms, side-return kitchens and multi-room odd-job lists.',
      'Many residential streets in Wandsworth only enforce controlled parking for one peak hour a day, so letting the tradesperson know your zone times can keep parking straightforward.',
    ],
    jobs: [['plumber', 'fit-radiator', 'radiator-fitting'], ['plumber', 'replace-tap', 'tap-replacement'], ['electrician', 'tripping-fuse', 'fuse-box-replacement', 'Tripping fuse or circuit fault'], ['handyman', 'flat-pack', 'flat-pack-assembly'], ['cleaner', 'eot-4bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 4–5 bed']],
    faqs: [
      ['Are Wandsworth prices the same as central London?', 'Yes, Wandsworth uses Fixmet\'s London rate card, and you see the exact price from photos before booking.'],
      ['Can I bundle several family-home jobs in one visit?', 'Yes — for small non-specialist repairs (shelves, curtain poles, flat-pack, sealant), a handyman half-day booking lets you clear the whole list in one go.'],
    ],
  },
  westminster: {
    heading: 'Home repairs in Westminster (W1, W2, W9, NW8, SW1)',
    text: [
      'Across Marylebone, Maida Vale, Pimlico, Paddington and St John\'s Wood, most homes sit in portered mansion blocks or listed period terraces. Checking weekday contractor hours, porter sign-in rules and communal riser access before booking prevents delays on the day.',
      'Nearly all of Westminster carries strict paid parking or Congestion Charge zones, so note visitor parking and delicate surfaces like marble or parquet when submitting photos.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['electrician', 'eicr-flat', 'eicr', 'Electrical safety report (EICR), 1-bed flat'], ['handyman', 'half-day'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed'], ['cleaner', 'deep-clean-2bed', 'deep-cleaning']],
    faqs: [
      ['Do Westminster mansion blocks allow weekend repairs?', 'Many portered blocks only permit noisy work on weekdays (commonly 09:00–17:00). Check your building\'s house rules before picking a weekend slot.'],
      ['Does Fixmet handle parking and Congestion Charge in W1 and SW1?', 'Tell us about parking when booking. Any central London parking or congestion costs are factored in upfront so you see the full price before confirming.'],
    ],
  },

  // ---------- Cardiff districts ----------

  roath: {
    heading: 'Home repairs in Roath and Penylan (CF24, CF23)',
    text: [
      'Roath combines dense Victorian terraces and licensed shared houses around Albany Road and City Road with spacious Edwardian semis bordering Roath Park and Penylan. Under Welsh law, private landlords in Plasnewydd must maintain valid five-year EICRs and mains-linked smoke alarms on every floor.',
      'All jobs in Roath are priced on Fixmet\'s Cardiff rate card — checked against local South Wales firms rather than London rates.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'eicr', 'eicr', 'Electrical safety report (EICR), 2–3 bed'], ['handyman', 'half-day'], ['cleaner', 'eot-3bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 3-bed']],
    faqs: [
      ['Does Roath use Cardiff prices?', 'Yes. Every trade in Roath, Plasnewydd and Penylan uses Fixmet\'s Cardiff prices, with no London mark-up.'],
      ['Can landlords book multiple trades for a Roath turnover?', 'Yes — book repairs (plumbing, electrical, handyman) first, then schedule the end-of-tenancy clean once dust and paint are finished.'],
    ],
  },
  cathays: {
    heading: 'Home repairs in Cathays (CF24, CF10, CF14)',
    text: [
      'Cathays is Cardiff\'s busiest student and rental neighbourhood, filled with Victorian terraced houses around Woodville Road, Crwys Road and Maindy. Fast leak and toilet repairs during term time — plus EICRs, odd jobs and end-of-tenancy cleans in June and July — make up most bookings here.',
      'If you rent under a Welsh occupation contract, report repairs to your landlord or letting agent first before booking privately.',
    ],
    jobs: [['plumber', 'unblock-drain', 'blocked-drain'], ['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'eicr', 'eicr', 'Electrical safety report (EICR), 2–3 bed'], ['handyman', 'half-day'], ['cleaner', 'eot-4bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 4–5 bed']],
    faqs: [
      ['When should I book a summer move-out clean in Cathays?', 'Late June and early July book up quickly across CF24. Schedule your clean 2–3 weeks ahead for the day after everyone has moved out.'],
      ['Do Cathays shared houses need mains smoke alarms?', 'Yes. Under the Renting Homes (Wales) Act, rented homes in Wales must have interlinked, mains-powered smoke alarms on every floor and a valid five-year EICR.'],
    ],
  },
  canton: {
    heading: 'Home repairs in Canton and Pontcanna (CF5, CF11)',
    text: [
      'From grand Victorian townhouses and flat conversions along Cathedral Road to family terraces near Victoria Park and Cowbridge Road East, Canton and Pontcanna homes combine tall ceilings, original woodwork and older rear drains.',
      'Remember that Pontcanna and Cathedral Road are conservation areas, and stadium events on Cowbridge Road East can tighten daytime traffic and parking.',
    ],
    jobs: [['plumber', 'fix-leak', 'leak-repair'], ['plumber', 'replace-tap', 'tap-replacement'], ['electrician', 'socket-switch', 'socket-installation'], ['handyman', 'curtain-pole'], ['cleaner', 'deep-clean-2bed', 'deep-cleaning']],
    faqs: [
      ['Does Fixmet cover both Canton and Pontcanna?', 'Yes — all of CF5 and CF11 across Canton, Pontcanna, Victoria Park and Leckwith at Cardiff prices.'],
      ['Can I book trades other than plumber, electrician, handyman and cleaner in Canton?', 'Yes. All 11 live Fixmet trades cover Canton and Pontcanna through the Cardiff service, including carpenters, roofers, gutter cleaners and painters.'],
    ],
  },
  llandaff: {
    heading: 'Home repairs in Llandaff, Danescourt and Fairwater (CF5)',
    text: [
      'CF5 spans historic stone cottages inside Llandaff Village\'s conservation area alongside Victorian terraces in Llandaff North and 1960s–90s semi-detached houses in Danescourt and Fairwater. Saying whether your home is period stone or a modern cavity-wall estate house helps pros bring the right kit.',
      'Every job uses Fixmet\'s Cardiff pricing, shown upfront from your photos before you confirm.',
    ],
    jobs: [['plumber', 'fit-radiator', 'radiator-fitting'], ['electrician', 'fuse-box', 'fuse-box-replacement'], ['handyman', 'tv-mount', 'tv-mounting'], ['cleaner', 'oven-clean', 'oven-cleaning'], ['cleaner', 'eot-3bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 3-bed']],
    faqs: [
      ['Do repairs in Llandaff Village need conservation-area consent?', 'Internal repairs do not, but Llandaff Village has Article 4 rules on exterior alterations like windows, doors and masonry — check with Cardiff Council before changing the outside.'],
      ['Are Danescourt and Fairwater covered at Cardiff rates?', 'Yes. Llandaff, Llandaff North, Danescourt and Fairwater all use Fixmet\'s Cardiff rate card.'],
    ],
  },
  whitchurch: {
    heading: 'Home repairs in Whitchurch, Rhiwbina and Heath (CF14)',
    text: [
      'Whitchurch, Rhiwbina, Heath and Birchgrove are largely 1920s to 1960s family semis with driveways and gardens, plus rented homes near University Hospital of Wales. Outside taps, EV chargers, bay-window curtain rails and regular family-home cleans are everyday requests across CF14.',
      'Note Rhiwbina Garden Village\'s conservation rules for outside work, and mention permit zones if you live close to the hospital in Heath.',
    ],
    jobs: [['plumber', 'replace-tap', 'tap-replacement'], ['electrician', 'socket-switch', 'socket-installation'], ['handyman', 'half-day'], ['cleaner', 'regular-clean'], ['cleaner', 'oven-clean', 'oven-cleaning']],
    faqs: [
      ['Does Fixmet cover Heath, Birchgrove and Coryton as well as Whitchurch?', 'Yes — all of CF14 across Whitchurch, Rhiwbina, Heath, Birchgrove and Coryton is covered at Cardiff prices.'],
      ['Can I book an electrician for an EV charger in Whitchurch?', 'Yes. Send photos of your consumer unit, meter and driveway in the app so the electrician can confirm supply capacity and cable route.'],
    ],
  },
  'cardiff-bay': {
    heading: 'Home repairs in Cardiff Bay and Grangetown (CF10, CF11)',
    text: [
      'Cardiff Bay pairs gated waterfront apartment blocks around Century Wharf, Celestia and Atlantic Wharf with Victorian brick terraces in Grangetown and Butetown. Most CF10 apartments are all-electric with concealed toilet cisterns and concierge sign-in.',
      'Add concierge details, visitor parking instructions and utility-cupboard photos when requesting a price so the job runs smoothly first time.',
    ],
    jobs: [['plumber', 'toilet-repair', 'toilet-repair'], ['electrician', 'eicr-flat', 'eicr', 'Electrical safety report (EICR), 1-bed flat'], ['handyman', 'tv-mount', 'tv-mounting'], ['cleaner', 'eot-1bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 1-bed'], ['cleaner', 'eot-2bed', 'end-of-tenancy-cleaning', 'End of tenancy clean, 2-bed']],
    faqs: [
      ['Can pros park at gated Cardiff Bay developments?', 'Most waterfront blocks issue visitor permits at the concierge or have short-stay bays. Mention your block\'s parking and fob rules when booking.'],
      ['Does Fixmet cover Grangetown and Butetown too?', 'Yes — all of CF10 and CF11 across Cardiff Bay, Atlantic Wharf, Butetown and Grangetown is covered at Cardiff rates.'],
    ],
  },
};
