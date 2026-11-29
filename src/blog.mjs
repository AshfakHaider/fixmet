/**
 * Blog posts (/blog/<slug>/). Write for people about to book a job: answer
 * the question in the first paragraph, use our real prices (h.prices reads
 * the live price guide, so numbers stay current), and link to the page
 * where they can book. Keep legal facts conservative and dated.
 *
 * body(h) returns HTML. h.prices(trade, town, keys?) is a price table;
 * h.from(trade, town) is the "from" price; h.instant is the instant uplift
 * in percent; h.t is the out-of-hours pricing.
 */
export const posts = [
  {
    slug: 'plumber-cost-london',
    title: 'How much does a plumber cost in London? ({YEAR} prices)',
    description: 'Real {YEAR} plumber prices in London and Cardiff, job by job: leaks, blocked drains, toilets, taps and radiators, plus what makes a price go up.',
    date: '2026-11-30',
    trade: 'plumber',
    body: (h) => `
<p>Most small plumbing jobs in London cost about <strong>£95 to £140</strong>, done in one visit. Fixmet's minimum price for a booked job in London is ${h.from('plumber', 'london')} (the visit and first hour), and every Fixmet price sits inside the ranges below, which show what London firms charge.</p>
<h2>Plumber prices in London, job by job</h2>
${h.prices('plumber', 'london')}
<p>Prices are for weekdays and Saturdays, 08:00 to 18:00, before parts. Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. If you need someone straight away, an instant job costs ${h.instant - 100}% more than booking a time.</p>
<h2>How do London prices compare with Cardiff?</h2>
<p>London plumbing costs about 10% more than the UK average, mostly because of travel, parking and congestion charges. In Cardiff the same jobs are about 5% below the UK average:</p>
${h.prices('plumber', 'cardiff', ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'fit-radiator'])}
<h2>What makes a plumbing job cost more?</h2>
<ul>
<li><strong>Access.</strong> A leak behind tiles, under floorboards or in a ceiling takes longer to reach than one under the sink.</li>
<li><strong>Finding the problem.</strong> A hidden leak can need tracing equipment. That's why leak detection costs much more than fixing a visible drip.</li>
<li><strong>Parts.</strong> Valves, fittings and pipe are extra. Ask for them at trade price.</li>
<li><strong>Timing.</strong> Out-of-hours and emergency call-outs cost more almost everywhere.</li>
<li><strong>Parking.</strong> Many London firms add parking or congestion charges on top. Check before you book.</li>
</ul>
<h2>How to avoid surprise bills</h2>
<ol>
<li>Send photos before anyone comes, so the price is based on the real job.</li>
<li>Ask whether the price is fixed or "from". An hourly rate with no limit is where bills grow.</li>
<li>Agree that any change on the day needs your approval first.</li>
<li>Pay when the work is finished, not before.</li>
</ol>
<p>That is how Fixmet works: you get a fixed price from your photos in about a minute, the plumber can't change it without your approval, and your card is only charged when the job is done. See <a href="/plumber/london/">plumbers in London</a> or <a href="/plumber/cardiff/">plumbers in Cardiff</a>, or for a leak right now, <a href="/emergency-plumber/london/">emergency plumbers in London</a>.</p>
<p>Fixmet doesn't do gas or boiler work. For a boiler, use a Gas Safe registered engineer.</p>`,
  },
  {
    slug: 'burst-pipe-what-to-do',
    title: 'Burst pipe? What to do in the first 10 minutes',
    description: 'A step-by-step guide to a burst or leaking pipe: find the stopcock, protect your electrics, limit the damage, and what a repair costs in London and Cardiff.',
    date: '2026-11-30',
    trade: 'plumber',
    body: (h) => `
<p>If a pipe bursts, <strong>turn off the water at the stopcock first</strong>, then deal with electrics and damage. Acting in the first few minutes can save thousands of pounds in repairs. Here is what to do, in order.</p>
<h2>1. Turn off the water at the stopcock</h2>
<p>The stopcock (or stop tap) is usually under the kitchen sink. If it isn't there, look where the water pipe comes into the home: in a downstairs toilet, under the stairs, or in a cupboard by the front door. In a flat, it may be in a cupboard near the front door or in the bathroom. Turn it clockwise until it stops.</p>
<p>Can't find it or can't turn it? Many homes also have an outside stop tap under a small cover near the boundary. A plumber can fit a new stopcock if yours is seized.</p>
<h2>2. Make the electrics safe</h2>
<p>If water is near sockets, lights or the fuse box, switch off the electricity at the fuse box (consumer unit), but only if you can reach it without standing in water. Don't touch wet sockets or switches. If water is coming through a ceiling light, keep the light off.</p>
<h2>3. Drain the pipes</h2>
<p>Open the cold taps in the kitchen and bathroom to empty the pipes. Flush the toilets. This takes the pressure off and slows the leak.</p>
<h2>4. Limit the damage</h2>
<ul>
<li>Put buckets and towels under drips, and move furniture and electrical items away.</li>
<li>If a ceiling is bulging with water, put a bucket under it and keep people out of the room.</li>
<li>Take photos and videos of the leak and the damage. Your insurer will want them.</li>
</ul>
<h2>5. Get it repaired</h2>
<p>A burst pipe usually needs a plumber the same day. In London, repairing a burst pipe typically costs:</p>
${h.prices('plumber', 'london', ['burst-pipe', 'fix-leak', 'leak-detection', 'stopcock'])}
<p>An instant job, with the nearest available plumber sent straight away, costs ${h.instant - 100}% more. See <a href="/emergency-plumber/london/">emergency plumbers in London</a> or <a href="/emergency-plumber/cardiff/">in Cardiff</a>.</p>
<h2>Frozen pipes</h2>
<p>In a cold snap, a pipe can freeze and split. If a tap gives no water and the pipe feels icy, turn off the stopcock and thaw it slowly with a hairdryer or hot-water bottle, working from the tap end. Never use a flame. Lagging pipes in lofts and garages helps prevent it.</p>
<h2>Who pays?</h2>
<p>Inside your home, pipes are usually your responsibility, and home insurance often covers the damage ("escape of water"). If you rent, tell your landlord straight away. If water is coming from a flat above, tell your neighbour or the managing agent. If the whole street has no water, call your water company.</p>`,
  },
  {
    slug: 'end-of-tenancy-cleaning-checklist',
    title: 'End of tenancy cleaning checklist: get your deposit back',
    description: 'A room-by-room end of tenancy cleaning checklist used by professional cleaners, plus {YEAR} prices in London and Cardiff and how deposit disputes work.',
    date: '2026-11-30',
    trade: 'cleaner',
    body: (h) => `
<p>Cleaning is the most common reason for deposit deductions. The safest approach is to clean the home to the standard shown in your check-in inventory. Use this room-by-room checklist, or book a professional clean.</p>
<h2>Kitchen</h2>
<ul>
<li>Oven, grill and hob degreased, including racks, trays and the oven door glass</li>
<li>Extractor hood and filters</li>
<li>Fridge and freezer emptied, defrosted and wiped, inside and out</li>
<li>Cupboards and drawers, inside and out</li>
<li>Sink and taps descaled, worktops and tiles degreased</li>
<li>Washing machine drawer and door seal; dishwasher filter</li>
</ul>
<h2>Bathrooms</h2>
<ul>
<li>Limescale off taps, shower heads, screens and tiles</li>
<li>Toilet inside and out, including the base and behind the seat</li>
<li>Mould on silicone and grout treated where possible</li>
<li>Mirrors, cabinets and extractor fan cover</li>
</ul>
<h2>Every room</h2>
<ul>
<li>Skirting boards, doors, door frames and handles</li>
<li>Light switches and sockets wiped</li>
<li>Inside windows, sills and frames</li>
<li>Radiators dusted, including behind them</li>
<li>Marks on walls spot-cleaned (test first)</li>
<li>Floors vacuumed and mopped, including under beds and sofas</li>
<li>Inside wardrobes and drawers</li>
</ul>
<h2>Don't forget</h2>
<ul>
<li>Bins emptied and cleaned</li>
<li>Light bulbs that have gone replaced</li>
<li>Keys, remotes and manuals left where the inventory says</li>
<li>Photos of every room after the clean, as evidence</li>
</ul>
<h2>How much does end of tenancy cleaning cost?</h2>
<p>Typical prices in London:</p>
${h.prices('cleaner', 'london', ['eot-1bed', 'eot-2bed', 'eot-3bed', 'eot-4bed', 'oven-clean'])}
<p>And in Cardiff:</p>
${h.prices('cleaner', 'cardiff', ['eot-1bed', 'eot-2bed', 'eot-3bed', 'eot-4bed', 'oven-clean'])}
<p>Carpet cleaning and outside windows are usually extra. Book the clean for after you have moved out, so the home is empty. See <a href="/cleaner/london/end-of-tenancy-cleaning/">end of tenancy cleaning in London</a> or <a href="/cleaner/cardiff/end-of-tenancy-cleaning/">in Cardiff</a>.</p>
<h2>If your landlord still deducts</h2>
<p>In England and Wales, tenancy deposits for assured shorthold tenancies (and occupation contracts in Wales) must be protected in a government-backed scheme. If you disagree with a deduction, you can use the scheme's free dispute service. Your check-in inventory and dated photos are the best evidence. Normal wear and tear shouldn't be charged for.</p>`,
  },
  {
    slug: 'eicr-landlords-guide',
    title: 'EICR for landlords in England and Wales: a plain guide',
    description: 'What an EICR is, how often landlords in England and Wales need one, what C1, C2 and C3 codes mean, and what an EICR costs in London and Cardiff in {YEAR}.',
    date: '2026-11-30',
    trade: 'electrician',
    body: (h) => `
<p>An EICR (Electrical Installation Condition Report) is a test of a home's fixed wiring by a qualified electrician. <strong>Private landlords in England and Wales must have one at least every 5 years</strong>, and give a copy to their tenants. This guide explains the rules, what the codes mean and what it costs.</p>
<h2>What the law says</h2>
<ul>
<li><strong>England:</strong> under the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020, landlords must have the electrics inspected and tested at least every 5 years, give tenants a copy of the report within 28 days, give it to new tenants before they move in, and to the council within 7 days if asked. Councils can fine landlords up to £30,000 for breaches.</li>
<li><strong>Wales:</strong> under the Renting Homes (Wales) Act rules from December 2022, landlords must have an electrical condition report at least every 5 years for homes let on occupation contracts, and give the contract-holder a copy.</li>
</ul>
<p>Rules change, so check GOV.UK or GOV.WALES for the current position before you rely on this.</p>
<h2>What the codes mean</h2>
<ul>
<li><strong>C1, danger present:</strong> must be made safe straight away.</li>
<li><strong>C2, potentially dangerous:</strong> needs fixing. In England, landlords must do this within 28 days, or sooner if the report says so.</li>
<li><strong>C3, improvement recommended:</strong> not a fail; fixing it is optional.</li>
<li><strong>FI, further investigation:</strong> something needs checking before the report can be completed.</li>
</ul>
<p>A report with any C1, C2 or FI is "unsatisfactory". Once the work is done, the landlord gets written confirmation from the electrician and passes it to the tenant.</p>
<h2>How much does an EICR cost?</h2>
<p>In London:</p>
${h.prices('electrician', 'london', ['eicr-flat', 'eicr', 'fuse-box'])}
<p>In Cardiff:</p>
${h.prices('electrician', 'cardiff', ['eicr-flat', 'eicr', 'fuse-box'])}
<p>The price is for the test and report. Repairs found during the test are quoted separately, and with Fixmet any extra work needs your approval first. Book an <a href="/electrician/london/eicr/">EICR in London</a> or <a href="/electrician/cardiff/eicr/">in Cardiff</a>.</p>
<h2>How to get ready</h2>
<ol>
<li>Tell your tenants the date; the power will be off for short periods.</li>
<li>Make sure the electrician can reach the fuse box, every room and the loft.</li>
<li>Have the last report to hand, if you have one.</li>
</ol>
<h2>Do owner-occupiers need an EICR?</h2>
<p>It isn't a legal requirement for your own home, but electricians recommend one about every 10 years, and before buying an older property.</p>`,
  },
];
