/**
 * Blog posts (/blog/<slug>/). Write for people about to book a job: answer
 * the question in the first paragraph, use our real prices (h.prices reads
 * the live price guide, so numbers stay current), and link to the page
 * where they can book. Keep legal facts conservative and dated.
 *
 * body(h) returns HTML. h.prices(trade, town, keys?) is a price table;
 * h.from(trade, town) is the "from" price; h.instantIn(guide, city) is
 * the instant percent for a trade in a city; h.t is the out-of-hours pricing. Visuals: h.cityCompare,
 * h.uplifts, h.emergencyTable, h.stopSteps, h.rulesSplit, h.checklist,
 * h.compare, h.appCard (all read live data; never put prices in images).
 * image: the post's featured image (scripts/blog-images.mjs renders it).
 * faqs: optional [question, answer] pairs, shown with FAQPage schema.
 * cardPhoto: key of a real photo in src/photos.mjs / assets/blog/photo-<key>
 * for the guide cards on the home page and /blog/ (never the title cover).
 * Posts without one show a tile with the trade icon. trade: null = a general
 * guide (shows under every trade filter).
 */
export const posts = [
  {
    slug: 'radiator-not-heating-up',
    cardPhoto: 'plumber-radiator',
    seoTitle: 'Radiator not heating up? Bleed it, fix it or replace it',
    seoDescription: 'Why a radiator stays cold at the top, bottom or all over, how to bleed it safely, stuck valves, leaks, and when you need a plumber or Gas Safe engineer.',
    title: 'Radiator not heating up? Bleed it, fix it or replace it',
    description: 'How to tell why a radiator is cold at the top, bottom or all over, how to bleed it safely, what to do with a stuck or leaking valve, and when you need a plumber or a Gas Safe engineer.',
    date: '2026-12-28',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Plumbing', icons: ['plumber', 'check', 'shield'], alt: 'Fixmet guide: radiator not heating up, bleed, fix or replace' },
    body: (h) => `
<p><strong>Start by checking whether one radiator is cold or all of them.</strong> If just one is cold at the top, trapped air is the usual cause and bleeding it is usually a quick job. If it is cold at the bottom, sludge has built up inside. If it is cold all over while others are hot, look at the valves. If every radiator is cold, check your heating controls and boiler: Fixmet does not do gas or boiler work, so boiler faults need a Gas Safe registered engineer.</p>
<h2>One radiator or all of them?</h2>
<p>Walk round the home with the heating on and feel each radiator carefully. If every radiator is cold, check the simplest things first: is the room thermostat turned up, is the timer or programmer calling for heat, and is the boiler switched on with no error light?</p>
<p>If the controls are set right and the boiler still will not heat the radiators, stop here and call a Gas Safe registered engineer. <strong>Fixmet does not do gas or boiler work.</strong> If you ever smell gas, leave the building straight away, do not touch light switches or appliances, and call the National Gas Emergency Service.</p>
<h2>What the cold patch tells you</h2>
<p>When only one or two radiators are playing up, where the radiator feels cold usually tells you why.</p>
${h.radiatorCold()}
<div class="panel"><table class="prices prices--text"><caption class="sr-only">What a cold patch on a radiator means</caption><thead><tr><th scope="col">How the radiator feels</th><th scope="col">Likely cause and next step</th></tr></thead><tbody>
<tr><td>Cold at the top, hot at the bottom</td><td>Trapped air: bleed the radiator</td></tr>
<tr><td>Cold at the bottom, hot at the top</td><td>Sludge inside: bleeding will not help; may need flushing</td></tr>
<tr><td>Cold all over while other radiators are hot</td><td>Closed or stuck valve, or the system needs balancing</td></tr>
<tr><td>All radiators cold</td><td>Thermostat, timer or boiler fault (Gas Safe engineer)</td></tr>
</tbody></table></div>
<p>If you find yourself bleeding the same radiator again and again, or more than one radiator is cold at the bottom, have them looked at together. Repeated air or sludge points to a wider system issue rather than one isolated fault.</p>
<h2>How to bleed a radiator</h2>
<p>You only need a radiator bleed key, an old cloth and a small bowl or jug.</p>
${h.steps('How to bleed a radiator safely', [
  ['close', 'Switch the heating off', 'Let the radiator cool down first so you do not get scalded by hot water or spray.'],
  ['shield', 'Protect the floor', 'Hold a cloth and container right under the small square bleed valve at the top corner.'],
  ['handyman', 'Open a quarter turn', 'Put the bleed key on the valve and turn anticlockwise a quarter turn until you hear air hissing out.'],
  ['check', 'Close as soon as water shows', 'When the hiss stops and a steady trickle of water appears, turn the key clockwise gently to close it. Do not overtighten.'],
  ['search', 'Check boiler pressure', 'Look at the pressure gauge on your boiler against the boiler manual. Top it up only if the manual shows how.'],
])}
<h2>A stuck valve</h2>
<p>If a radiator is cold all over, check the thermostatic radiator valve (TRV), which is the numbered dial at one end. Turn it up to the maximum setting and wait to see if the pipe below it warms up.</p>
${h.photo('plumber-radiator', 'A hand turning the valve at the base of a white radiator', 'Turning a thermostatic valve to maximum is a quick first check when a single radiator is cold all over.')}
<p>On older TRVs, the small metal pin under the plastic head can stick down over the summer when the heating is off. Some heads unscrew by hand so you can see if the pin moves, though if you are not confident, stop there. <strong>Never force the pin or pull it with pliers</strong>, as it can come out and leak. A plumber can free or swap a stuck valve.</p>
<h2>A leaking valve or rusty radiator</h2>
<p>If you spot drips around a radiator, put a towel and container underneath and close the valves at both ends if you can do it without forcing them, to slow the leak. Wipe the joints dry with tissue so you can see where the water starts.</p>
<p>A weeping pipe joint or valve nut is usually a small repair for a plumber. Rust spots bubbling through the paint or pinholes weeping from the metal body of the radiator itself are different: once the steel has rusted through, the radiator cannot be patched and needs replacing. If you are losing pressure or see damp patches nearby, see <a href="/plumber/london/leak-repair/">leak repair in London</a> or our guide on <a href="/blog/hidden-water-leak/">checking for a hidden water leak</a>.</p>
<h2>Repair or replace?</h2>
<ul>
<li><strong>Repair:</strong> a single cold top that clears with bleeding, a stuck TRV, a weeping valve joint, or a system that simply needs balancing so hot water reaches the furthest rooms.</li>
<li><strong>Flush:</strong> several radiators cold at the bottom with dark, sludgy water when bled. Flushing clears the build-up rather than swapping good radiators.</li>
<li><strong>Replace:</strong> rust holes in the panel, heavy corrosion along the bottom seam, or a radiator that is too small for the room.</li>
</ul>
<p>If you buy a replacement radiator yourself, measure the distance between the pipe centres (the middle of the left pipe to the middle of the right pipe) so it matches the existing pipework. In freezing weather, a cold radiator on an outside wall or in an unheated room can also mean a frozen pipe: see <a href="/blog/frozen-pipes-prevent-and-thaw/">how to prevent and thaw frozen pipes</a>.</p>
<h2>Renters and flats with communal heating</h2>
<p>In England and Wales, landlords are usually responsible for keeping the heating and hot water working. Bleeding a radiator is normally fine if you ask your landlord or agent first, especially where boiler pressure might need topping up afterwards. Always report leaking valves, rusty radiators or broken heating in writing with photos.</p>
<p>If you live in a block of flats with communal or district heating, do not drain the system, loosen valve nuts or remove a radiator yourself. Tell the building manager or managing agent first, because your pipes are shared with the rest of the building.</p>
<h2>Plumber or Gas Safe engineer?</h2>
<p>Use a plumber for the water side of your heating: replacing radiators, swapping stuck or leaking valves, fixing weeping radiator pipework, balancing radiators or flushing sludge out of the system.</p>
<p>Use a Gas Safe registered engineer for anything involving the boiler itself, gas pipes or the flue. <strong>Fixmet does not do gas or boiler work.</strong> If you smell gas at any time, leave the property, do not use electrical switches, and call the National Gas Emergency Service.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, typical labour prices for radiator fitting and flushing are:</p>
${h.prices('plumber', 'london', ['fit-radiator', 'power-flush'])}
<p>To book a plumber for radiator work, see <a href="/plumber/london/radiator-fitting/">radiator fitting in London</a>, <a href="/plumber/cardiff/radiator-fitting/">radiator fitting in Cardiff</a> or <a href="/plumber/croydon/">plumbers in Croydon</a>.</p>`,
    faqs: [
      ['Why is my radiator cold at the bottom and hot at the top?', 'That usually means sludge has settled at the bottom of the radiator, blocking hot water there. Bleeding only lets air out at the top; the radiator or system may need flushing.'],
      ['Should the heating be on or off when I bleed a radiator?', 'Switch the heating off and wait for the radiator to cool down first. Bleeding a hot radiator risks scalding water spraying out, and the pump can draw more air in while it runs.'],
      ['Can a plumber fix my boiler if all the radiators are cold?', 'No. Only a Gas Safe registered engineer can work on a gas boiler. Fixmet does not do gas or boiler work, though a plumber can help with radiators, valves and water-side pipework.'],
      ['What do I need to measure before buying a new radiator?', 'Measure the pipe centres, which is the distance from the middle of the inlet pipe to the middle of the outlet pipe, along with the wall space and height. Matching the existing centres keeps fitting simpler.'],
      ['How much does it cost to fit a radiator or flush the system in London?', 'Fitting a radiator is typically about {job:plumber/fit-radiator/london} for labour (you supply the radiator), and a power flush is typically about {job:plumber/power-flush/london}.'],
    ],
  },
  {
    slug: 'uk-home-repair-price-index',
    cardPhoto: 'handyman-toolbox',
    seoTitle: 'UK Home Repair Price Index {YEAR}: 12 Trades Compared',
    seoDescription: 'Compare {YEAR} prices for 14 common home repairs and hourly rates for 12 trades in London, Cardiff, Birmingham and Sheffield.',
    title: 'UK Home Repair Price Index {YEAR}: 12 Trades Across 4 Cities',
    description: 'What common home repairs cost in London, Cardiff, Birmingham and Sheffield in {YEAR}: 14 jobs, hourly rates for 12 trades, and what evenings and urgent jobs add.',
    date: '2026-12-13',
    updated: '2026-12-28',
    priceCheck: true,
    image: { eyebrow: 'UK Price Index', icons: ['tag', 'plumber', 'pin'], alt: 'Fixmet UK Home Repair Price Index across 12 trades and 4 cities' },
    body: (h) => `
<p>This index compares Fixmet's typical prices for 14 common jobs, and the hourly rates for 12 trades, in London, Cardiff, Birmingham and Sheffield. The app uses the same price guides when it prices a job. Croydon uses London prices.</p>
<p>The figures are for a <strong>booked weekday, 08:00 to 18:00</strong>. They cover labour and any call-out fee. Parts are added at trade prices unless the job says they're included.</p>
<p>Added together, the 14 jobs cost <strong>${h.indexTotal(INDEX_JOBS, 'london')} in London</strong>, ${h.indexTotal(INDEX_JOBS, 'birmingham')} in Birmingham, ${h.indexTotal(INDEX_JOBS, 'cardiff')} in Cardiff and <strong>${h.indexTotal(INDEX_JOBS, 'sheffield')} in Sheffield</strong>.</p>
<h2>14 home repair prices in 4 UK cities</h2>
${h.ukJobIndex(INDEX_JOBS)}
<h2>Hourly rates for 12 trades</h2>
<p>Use these for work that isn't a standard job. Each box shows the minimum booking, then the price of every extra hour.</p>
${h.ukRateIndex()}
<h2>What evenings, weekends and urgent jobs add</h2>
<p>Plumbing, electrical and roofing cost more out of hours: ${h.t.evening - 100}% more in the evening (18:00 to 22:00), ${h.t.sunday - 100}% more on Sundays and ${h.t.night - 100}% more at night and on bank holidays. These three trades also cost a little more for an instant job. The extras don't stack: you pay whichever is higher.</p>
${h.uplifts()}
<p>Planned work such as carpentry, painting, cleaning and gardening costs the same in the evening and at weekends. Nights and bank holidays cost ${h.t.plannedNight - 100}% more. Removals cost ${h.t.removalsWeekend - 100}% more at weekends.</p>
<h2>How the cities compare</h2>
<ul>
<li><strong>London and Croydon:</strong> the dearest overall. The 14 jobs together cost ${h.indexMore(INDEX_JOBS, 'london', 'cardiff')} more than in Cardiff and ${h.indexMore(INDEX_JOBS, 'london', 'sheffield')} more than in Sheffield. Some jobs show little or no gap, such as an electrical safety certificate. See <a href="/areas/london/">London</a> and <a href="/areas/croydon/">Croydon</a>.</li>
<li><strong>Cardiff:</strong> compare job by job. A 2-bed end of tenancy clean is about {job:cleaner/eot-2bed/cardiff}, against {job:cleaner/eot-2bed/london} in London. A visible leak is about {job:plumber/fix-leak/cardiff}, against {job:plumber/fix-leak/london}. See <a href="/areas/cardiff/">Cardiff</a>.</li>
<li><strong>Birmingham:</strong> a visible leak is about {job:plumber/fix-leak/birmingham} and a new fuse box about {job:electrician/fuse-box/birmingham}. Fixmet opened here in December 2026. See <a href="/areas/birmingham/">Birmingham</a>.</li>
<li><strong>Sheffield:</strong> the lowest, or joint lowest, for most jobs in the table. A visible leak is about {job:plumber/fix-leak/sheffield}. Only plumbing is open to book in Sheffield so far, so the other prices there are planned prices. See <a href="/plumber/sheffield/">plumbers in Sheffield</a>.</li>
</ul>
<h2>How we worked these out</h2>
<p>We compare our prices with published prices and cost guides for each trade and city, then set a low, typical and high price for each job. The table shows the typical one. These are Fixmet's own prices, not an average of every firm in the city, so other quotes will be higher or lower. Read more about <a href="/pricing/">how Fixmet pricing works</a>.</p>
<p>You're welcome to use these figures. Please credit the Fixmet UK Home Repair Price Index ({YEAR}) and link to this page.</p>`,
    faqs: [
      ['Which city in the index is cheapest for home repairs?', 'Sheffield, for most of the jobs we compared. For example, a visible leak is about {job:plumber/fix-leak/sheffield} in Sheffield and {job:plumber/fix-leak/london} in London.'],
      ['Do prices go up in the evening or for urgent jobs?', 'For plumbing, electrical and roofing work, yes. The extras don’t stack, so an instant job at night costs the same as a booked night slot. Most planned work costs the same in the evening and at weekends.'],
      ['Are parts included?', 'Usually not. Parts are added at trade prices and shown in your price. Some jobs include them, such as hanging an internal door, and the table says so.'],
      ['Why does an end of tenancy clean cost more than a deep clean?', 'It covers everything on a check-out list, including inside cupboards and appliances. A 2-bed is typically about {job:cleaner/eot-2bed/cardiff} in Cardiff and {job:cleaner/eot-2bed/london} in London.'],
    ],
  },
  {
    slug: 'electrician-prices-uk',
    cardPhoto: 'electrician-socket',
    seoTitle: 'Electrician cost UK ({YEAR} price list & rates) | Fixmet',
    seoDescription: 'UK electrician prices for {YEAR}: hourly and day rates, sockets, EICRs and fuse boxes, plus out-of-hours costs in London, Cardiff and Birmingham.',
    title: 'How much does an electrician cost in the UK? ({YEAR} price list)',
    description: 'UK electrician prices for {YEAR}, job by job: sockets, lights, tripping fuses, EICRs, fuse boxes and EV chargers, plus hourly and day rates across London, Cardiff and Birmingham.',
    date: '2027-01-05',
    trade: 'electrician',
    priceCheck: true,
    image: { eyebrow: 'Prices · UK', icons: ['electrician', 'tag', 'pin'], alt: 'Fixmet guide: electrician prices in the UK' },
    body: (h) => `
<p>Replacing a socket or light switch in the UK typically costs about <strong>{job:electrician/socket-switch/cardiff} in Cardiff</strong>, <strong>{job:electrician/socket-switch/birmingham} in Birmingham</strong> and <strong>{job:electrician/socket-switch/london} in London and Croydon</strong>, while a 2–3 bed EICR is typically {job:electrician/eicr/london} to {job:electrician/eicr/cardiff}. With Fixmet, the minimum for a booked weekday electrical job is ${h.from('electrician', 'cardiff')} in Cardiff and Birmingham and ${h.from('electrician', 'london')} in London and Croydon, covering the visit and first hour.</p>
<p>All figures below are for a <strong>booked weekday or Saturday, 08:00 to 18:00</strong>, for labour. Parts and materials are added at trade prices unless noted, and Fixmet shows one fixed price in the app before you book. Fixmet takes electrical bookings in a growing number of UK cities, so <a href="/areas/">check your area</a> first. Anywhere else, use these prices as a guide to what local firms charge.</p>
<h2>Electrician hourly rates and day rates in the UK ({YEAR})</h2>
<p>Many UK electricians quote by the hour or a full 8-hour day for open-ended fault-finding or larger rewires, and a fixed price for standard household jobs. Most everyday repairs take one to two hours, so you rarely need a full day rate.</p>
<div class="panel"><table class="prices prices--job"><caption class="sr-only">Fixmet electrician minimum, hourly and 8-hour day rates across UK cities</caption><thead><tr><th scope="col">City</th><th scope="col">Minimum booked job</th><th scope="col">Hourly rate</th><th scope="col">Full 8-hour day</th></tr></thead><tbody>
<tr><td>London &amp; Croydon</td><td class="range">${h.from('electrician', 'london')}</td><td class="range">${h.rate('electrician', 'london')}/h</td><td class="range">${h.day('electrician', 'london')}</td></tr>
<tr><td>Cardiff</td><td class="range">${h.from('electrician', 'cardiff')}</td><td class="range">${h.rate('electrician', 'cardiff')}/h</td><td class="range">${h.day('electrician', 'cardiff')}</td></tr>
<tr><td>Birmingham</td><td class="range">${h.from('electrician', 'birmingham')}</td><td class="range">${h.rate('electrician', 'birmingham')}/h</td><td class="range">${h.day('electrician', 'birmingham')}</td></tr>
</tbody></table></div>
<p class="note">Fixmet's booked weekday rates (08:00 to 18:00), labour only. The minimum booked job covers the visit and first hour; the day figure is 8 hours plus call-out. Croydon uses London prices. With Fixmet you pay one fixed price per job rather than by the hour.</p>
<h2>UK electrician price list, job by job</h2>
<p>These are Fixmet's typical booked daytime prices for common home electrical jobs in the cities compared here:</p>
<div class="panel"><table class="prices prices--job"><caption class="sr-only">Typical UK electrician job prices across London, Cardiff and Birmingham</caption><thead><tr><th scope="col">Job</th><th scope="col">London &amp; Croydon</th><th scope="col">Cardiff</th><th scope="col">Birmingham</th></tr></thead><tbody>
<tr><td>Replace a socket or light switch</td><td class="range">{job:electrician/socket-switch/london}</td><td class="range">{job:electrician/socket-switch/cardiff}</td><td class="range">{job:electrician/socket-switch/birmingham}</td></tr>
<tr><td>Replace a light fitting (fitting supplied)</td><td class="range">{job:electrician/light-fitting/london}</td><td class="range">{job:electrician/light-fitting/cardiff}</td><td class="range">{job:electrician/light-fitting/birmingham}</td></tr>
<tr><td>Find and fix a tripping fuse</td><td class="range">{job:electrician/tripping-fuse/london}</td><td class="range">{job:electrician/tripping-fuse/cardiff}</td><td class="range">{job:electrician/tripping-fuse/birmingham}</td></tr>
<tr><td>Add a new socket</td><td class="range">{job:electrician/new-socket/london}</td><td class="range">{job:electrician/new-socket/cardiff}</td><td class="range">{job:electrician/new-socket/birmingham}</td></tr>
<tr><td>EICR, studio or 1-bed flat</td><td class="range">{job:electrician/eicr-flat/london}</td><td class="range">{job:electrician/eicr-flat/cardiff}</td><td class="range">{job:electrician/eicr-flat/birmingham}</td></tr>
<tr><td>EICR, 2–3 bed home</td><td class="range">{job:electrician/eicr/london}</td><td class="range">{job:electrician/eicr/cardiff}</td><td class="range">{job:electrician/eicr/birmingham}</td></tr>
<tr><td>Replace a fuse box (consumer unit)</td><td class="range">{job:electrician/fuse-box/london}</td><td class="range">{job:electrician/fuse-box/cardiff}</td><td class="range">{job:electrician/fuse-box/birmingham}</td></tr>
<tr><td>Install an EV charger (charger included)</td><td class="range">{job:electrician/ev-charger/london}</td><td class="range">{job:electrician/ev-charger/cardiff}</td><td class="range">{job:electrician/ev-charger/birmingham}</td></tr>
</tbody></table></div>
<p class="note">Typical booked weekday and Saturday prices (08:00 to 18:00), including labour, testing and Part P certification for notifiable work. Fittings, switches, cable, fuse boxes and remedial repairs found during an EICR are extra (added at trade prices). Your exact fixed price is shown in the app before you book.</p>
<p>Want to see your own price? Send a few photos in the app via our <a href="/electrician/">electricians</a> page, or read <a href="/pricing/">how Fixmet pricing works</a>.</p>
<h2>Evening, Sunday, night and emergency electrician prices</h2>
<p>Electrical work costs more out of hours and for urgent instant jobs. Evenings (18:00 to 22:00) cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights (22:00 to 08:00) and bank holidays ${h.t.night - 100}% more. An instant job, offered to available electricians nearby straight away, costs ${h.instantIn('electrician', 'london') - 100}% more in London, Croydon and Birmingham, and ${h.instantIn('electrician', 'cardiff') - 100}% more in Cardiff.</p>
${h.uplifts()}
<div class="panel"><table class="prices prices--text"><caption class="sr-only">Out-of-hours and instant electrical pricing uplifts</caption><thead><tr><th scope="col">Time or booking type</th><th scope="col">Extra on daytime price</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><td>Weekday or Saturday, 08:00–18:00 (booked)</td><td>Standard price</td><td>Base daytime rate</td></tr>
<tr><td>Instant job (offered straight away)</td><td>+${h.instantIn('electrician', 'london') - 100}% (London, Croydon, Birmingham) / +${h.instantIn('electrician', 'cardiff') - 100}% (Cardiff)</td><td>Does not stack out of hours</td></tr>
<tr><td>Sunday (08:00–18:00)</td><td>+${h.t.sunday - 100}%</td><td>Does not stack with instant</td></tr>
<tr><td>Evening (18:00–22:00)</td><td>+${h.t.evening - 100}%</td><td>Does not stack with instant</td></tr>
<tr><td>Night (22:00–08:00) &amp; bank holidays</td><td>+${h.t.night - 100}%</td><td>Does not stack with instant</td></tr>
</tbody></table></div>
<p class="note">Extras do not stack: you pay whichever is higher, so an instant job at night costs the same as booking a night slot.</p>
<h2>How electrician prices compare across UK cities</h2>
<p>Prices vary from city to city, mainly because of travel time, paid parking and the age of local housing:</p>
<ul>
<li><strong>London and Croydon:</strong> higher minimum and job prices on most electrical work because of traffic, paid parking, congestion charges and older Victorian or Edwardian conversions. Croydon uses London prices. See <a href="/blog/electrician-cost-london/">electrician prices in London</a>.</li>
<li><strong>Cardiff:</strong> lower typical prices on small jobs like socket swaps and consumer units, though older terraces in Roath, Cathays and Canton and shared student homes can still uncover extra wiring fixes. See <a href="/blog/electrician-cost-cardiff/">electrician prices in Cardiff</a>.</li>
<li><strong>Birmingham:</strong> the same hourly rate as Cardiff, with most job prices sitting close to Cardiff and below London. Larger shared houses around Selly Oak and period terraces often have more circuits to test. See <a href="/blog/electrician-cost-birmingham/">electrician prices in Birmingham</a>.</li>
<li><strong>The rest of the UK:</strong> Fixmet doesn't take electrical bookings everywhere yet. <a href="/areas/">See which trades are open near you</a>. If yours isn't listed, use the figures above as a guide to what local firms charge. You can also compare all 12 trades in our <a href="/blog/uk-home-repair-price-index/">UK Home Repair Price Index</a>.</li>
</ul>
<h2>What makes an electrical job cost more?</h2>
<ul>
<li><strong>Tracing a tripping fault.</strong> An intermittent trip can take minutes or hours to pin down depending on how many circuits and appliances are involved. Read <a href="/blog/electricity-keeps-tripping/">why your electricity keeps tripping</a> before you book.</li>
<li><strong>Chasing cables into walls.</strong> Sinking cable into solid brick or plaster takes longer than surface trunking, and making good plaster or paint afterwards isn't included.</li>
<li><strong>Notifiable work and certificates.</strong> Replacing a consumer unit, adding a new circuit or working in a bathroom needs testing and Building Regulations notification, which is built into those job prices.</li>
<li><strong>Older wiring and EICR repairs.</strong> Period homes with old wiring or no earth can turn up faults during testing. An EICR price covers the test and report only; repairs for C1 or C2 faults are priced separately. See our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a>.</li>
<li><strong>Parts and access.</strong> Sockets, fittings, cable and consumer units are added at trade prices. High ceilings or awkward access add time. With Fixmet, anything extra needs your approval before work goes ahead.</li>
</ul>
<h2>Part P rules and choosing a registered electrician</h2>
<p>Consumer units (fuse boxes), EICRs, new circuits and most electrical work in bathrooms must be done by a qualified, registered electrician. In England (and Wales), work such as a new consumer unit or new circuit is notifiable under Part P of the Building Regulations and must be tested and certified.</p>
<p>Before work starts, ask whether the electrician is registered with a Competent Person Scheme such as NICEIC or NAPIT, which lets them self-certify notifiable work. Look up their registration directly on the scheme's official website and ask for proof of public liability insurance. In the Fixmet app you can see the contractor's rating and any reviews before they arrive, plus one fixed price upfront, but still confirm scheme registration and insurance for the work you need.</p>
<h2>How to avoid surprise bills</h2>
<ol>
<li>Send clear photos before anyone comes, including the socket or fitting, the wall and a closed-cover photo of your fuse box.</li>
<li>Ask for one fixed price for the whole job rather than a vague "from" quote or an open-ended hourly rate.</li>
<li>Agree upfront that any extra fault or part found on the day needs your approval before it is added.</li>
<li>Pay when the work is finished and tested, and keep any Part P or EICR paperwork for your records.</li>
</ol>
<p>With Fixmet, add a few photos or a short description in the app to see one fixed price before you book. Any change on the day needs your approval, and your card is only charged once the work is done. Book an <a href="/electrician/">electrician</a> in <a href="/electrician/london/">London</a>, <a href="/electrician/croydon/">Croydon</a>, <a href="/electrician/cardiff/">Cardiff</a> or <a href="/electrician/birmingham/">Birmingham</a>, book an EICR in <a href="/electrician/london/eicr/">London</a>, <a href="/electrician/cardiff/eicr/">Cardiff</a> or <a href="/electrician/birmingham/eicr/">Birmingham</a>, or for urgent faults see an <a href="/emergency-electrician/london/">emergency electrician in London</a>, <a href="/emergency-electrician/cardiff/">Cardiff</a> or <a href="/emergency-electrician/birmingham/">Birmingham</a>.</p>`,
    faqs: [
      ['How much does an electrician charge per hour in the UK?', 'Local firms typically charge about £45–£95 an hour in London (the first hour often costs £85–£140) and £35–£85 an hour in Cardiff. With Fixmet you see one fixed price for the job in the app before you book rather than paying an open-ended hourly rate.'],
      ['How much is an electrician per day?', 'Local firms typically charge about £330–£465 a day in London and £240–£390 a day in Cardiff before materials. Most home electrical repairs take one to two hours, so a fixed job price applies instead of a full day rate.'],
      ['Is there a minimum charge or call-out fee?', 'With Fixmet, the minimum booked weekday price covers the visit and the first hour, with no separate surprise call-out fee added on top. Small jobs like swapping a socket or light fitting often sit close to the minimum, and you see the exact price before you book.'],
      ['How much does an EICR certificate cost in the UK?', 'With Fixmet, an EICR for a studio or 1-bed flat is typically about {job:electrician/eicr-flat/london} in London and Birmingham and {job:electrician/eicr-flat/cardiff} in Cardiff. For a 2–3 bed home it is typically {job:electrician/eicr/london} in London and Birmingham and {job:electrician/eicr/cardiff} in Cardiff. Any C1 or C2 repairs found are priced separately and need your approval first.'],
      ['How much does it cost to replace a consumer unit (fuse box)?', 'Typically about {job:electrician/fuse-box/london} in London and Croydon, {job:electrician/fuse-box/cardiff} in Cardiff and {job:electrician/fuse-box/birmingham} in Birmingham, including testing and Part P certification. Extra repairs on older circuits are priced separately.'],
      ['Do electricians cost more in the evening, on Sundays or for urgent jobs?', 'Yes. Evenings (18:00 to 22:00) cost 35% more, Sundays 20% more, and nights (22:00 to 08:00) and bank holidays 75% more. An instant job costs 10% more in London, Croydon and Birmingham and 15% more in Cardiff. Extras do not stack: you pay whichever is higher.'],
    ],
  },
  {
    slug: 'plumber-prices-uk',
    cardPhoto: 'ai-plumber-sink',
    seoTitle: 'Plumber cost UK ({YEAR} price list & hourly rates) | Fixmet',
    seoDescription: 'UK plumber prices for {YEAR}: hourly and day rates, leaks, blocked drains, toilets, taps and radiators across London, Cardiff, Birmingham and Sheffield.',
    title: 'How much does a plumber cost in the UK? ({YEAR} price list)',
    description: 'UK plumber prices for {YEAR}, job by job: leaks, burst pipes, blocked sinks and toilets, taps, radiators and outside drains, plus hourly and day rates across London, Cardiff, Birmingham and Sheffield.',
    date: '2027-01-05',
    trade: 'plumber',
    priceCheck: true,
    image: { eyebrow: 'Prices · UK', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in the UK' },
    body: (h) => `
<p>Fixing a visible water leak in the UK typically costs about <strong>{job:plumber/fix-leak/sheffield} in Sheffield</strong>, <strong>{job:plumber/fix-leak/london} in London and Croydon</strong>, <strong>{job:plumber/fix-leak/birmingham} in Birmingham</strong> and <strong>{job:plumber/fix-leak/cardiff} in Cardiff</strong>, while clearing a blocked sink or toilet is typically {job:plumber/unblock-drain/sheffield} to {job:plumber/unblock-drain/birmingham}. With Fixmet, the minimum for a booked weekday plumbing job is ${h.from('plumber', 'cardiff')} in Cardiff, ${h.from('plumber', 'sheffield')} in Sheffield, ${h.from('plumber', 'birmingham')} in Birmingham and ${h.from('plumber', 'london')} in London and Croydon, covering the visit and first hour.</p>
<p>All figures below are for a <strong>booked weekday or Saturday, 08:00 to 18:00</strong>, for labour. Parts are added at trade prices unless noted, and Fixmet shows one fixed price in the app before you book. Fixmet takes plumbing bookings in a growing number of UK cities, so <a href="/areas/">check your area</a> first. Anywhere else, use these figures as a guide to what local firms charge. Fixmet doesn't do gas or boiler work, which by law needs a Gas Safe registered engineer.</p>
<h2>Plumber hourly rates and day rates in the UK ({YEAR})</h2>
<p>Plumbers often price open-ended work by the hour or a full 8-hour day, and standard repairs as a set job price. Because most household plumbing fixes take one to two hours, a fixed job price is usually easier to budget for than an open-ended clock.</p>
<div class="panel"><table class="prices prices--job"><caption class="sr-only">Fixmet plumber minimum, hourly and 8-hour day rates across 4 UK cities</caption><thead><tr><th scope="col">City</th><th scope="col">Minimum booked job</th><th scope="col">Hourly rate</th><th scope="col">Full 8-hour day</th></tr></thead><tbody>
<tr><td>London &amp; Croydon</td><td class="range">${h.from('plumber', 'london')}</td><td class="range">${h.rate('plumber', 'london')}/h</td><td class="range">${h.day('plumber', 'london')}</td></tr>
<tr><td>Cardiff</td><td class="range">${h.from('plumber', 'cardiff')}</td><td class="range">${h.rate('plumber', 'cardiff')}/h</td><td class="range">${h.day('plumber', 'cardiff')}</td></tr>
<tr><td>Birmingham</td><td class="range">${h.from('plumber', 'birmingham')}</td><td class="range">${h.rate('plumber', 'birmingham')}/h</td><td class="range">${h.day('plumber', 'birmingham')}</td></tr>
<tr><td>Sheffield</td><td class="range">${h.from('plumber', 'sheffield')}</td><td class="range">${h.rate('plumber', 'sheffield')}/h</td><td class="range">${h.day('plumber', 'sheffield')}</td></tr>
</tbody></table></div>
<p class="note">Fixmet's booked weekday rates (08:00 to 18:00), labour only. The minimum booked job covers the visit and first hour; the day figure is 8 hours plus call-out. Croydon uses London prices. With Fixmet you pay one fixed price per job rather than by the hour.</p>
<h2>UK plumber price list, job by job</h2>
<p>Here are Fixmet's typical booked daytime prices for common plumbing jobs across London and Croydon, Cardiff, Birmingham and Sheffield:</p>
<div class="panel"><table class="prices prices--job"><caption class="sr-only">Typical UK plumber job prices across London, Cardiff, Birmingham and Sheffield</caption><thead><tr><th scope="col">Job</th><th scope="col">London &amp; Croydon</th><th scope="col">Cardiff</th><th scope="col">Birmingham</th><th scope="col">Sheffield</th></tr></thead><tbody>
<tr><td>Fix a visible leak (pipe, tap or under sink)</td><td class="range">{job:plumber/fix-leak/london}</td><td class="range">{job:plumber/fix-leak/cardiff}</td><td class="range">{job:plumber/fix-leak/birmingham}</td><td class="range">{job:plumber/fix-leak/sheffield}</td></tr>
<tr><td>Unblock a sink, bath, shower or toilet</td><td class="range">{job:plumber/unblock-drain/london}</td><td class="range">{job:plumber/unblock-drain/cardiff}</td><td class="range">{job:plumber/unblock-drain/birmingham}</td><td class="range">{job:plumber/unblock-drain/sheffield}</td></tr>
<tr><td>Fix a running or leaking toilet</td><td class="range">{job:plumber/toilet-repair/london}</td><td class="range">{job:plumber/toilet-repair/cardiff}</td><td class="range">{job:plumber/toilet-repair/birmingham}</td><td class="range">{job:plumber/toilet-repair/sheffield}</td></tr>
<tr><td>Replace a kitchen or bathroom tap (labour)</td><td class="range">{job:plumber/replace-tap/london}</td><td class="range">{job:plumber/replace-tap/cardiff}</td><td class="range">{job:plumber/replace-tap/birmingham}</td><td class="range">{job:plumber/replace-tap/sheffield}</td></tr>
<tr><td>Repair a burst pipe</td><td class="range">{job:plumber/burst-pipe/london}</td><td class="range">{job:plumber/burst-pipe/cardiff}</td><td class="range">{job:plumber/burst-pipe/birmingham}</td><td class="range">{job:plumber/burst-pipe/sheffield}</td></tr>
<tr><td>Replace a stopcock</td><td class="range">{job:plumber/stopcock/london}</td><td class="range">{job:plumber/stopcock/cardiff}</td><td class="range">{job:plumber/stopcock/birmingham}</td><td class="range">{job:plumber/stopcock/sheffield}</td></tr>
<tr><td>Fit an outside tap</td><td class="range">{job:plumber/outside-tap/london}</td><td class="range">{job:plumber/outside-tap/cardiff}</td><td class="range">{job:plumber/outside-tap/birmingham}</td><td class="range">{job:plumber/outside-tap/sheffield}</td></tr>
<tr><td>Unblock an outside drain</td><td class="range">{job:plumber/external-drain/london}</td><td class="range">{job:plumber/external-drain/cardiff}</td><td class="range">{job:plumber/external-drain/birmingham}</td><td class="range">{job:plumber/external-drain/sheffield}</td></tr>
<tr><td>Fit a radiator</td><td class="range">{job:plumber/fit-radiator/london}</td><td class="range">{job:plumber/fit-radiator/cardiff}</td><td class="range">{job:plumber/fit-radiator/birmingham}</td><td class="range">{job:plumber/fit-radiator/sheffield}</td></tr>
<tr><td>Find a hidden leak (trace and access)</td><td class="range">{job:plumber/leak-detection/london}</td><td class="range">{job:plumber/leak-detection/cardiff}</td><td class="range">{job:plumber/leak-detection/birmingham}</td><td class="range">{job:plumber/leak-detection/sheffield}</td></tr>
<tr><td>CCTV drain survey</td><td class="range">{job:plumber/drain-cctv/london}</td><td class="range">{job:plumber/drain-cctv/cardiff}</td><td class="range">{job:plumber/drain-cctv/birmingham}</td><td class="range">{job:plumber/drain-cctv/sheffield}</td></tr>
<tr><td>Power flush the heating system</td><td class="range">{job:plumber/power-flush/london}</td><td class="range">{job:plumber/power-flush/cardiff}</td><td class="range">{job:plumber/power-flush/birmingham}</td><td class="range">{job:plumber/power-flush/sheffield}</td></tr>
</tbody></table></div>
<p class="note">Typical booked weekday and Saturday prices (08:00 to 18:00). Covers labour, local travel, small fittings (washers, olives, PTFE) and testing for leaks. New taps, toilets, radiators, valves and making good tiles or plaster are extra. Your exact fixed price is shown in the app before you book.</p>
<p>Ready to price your job? Start on our <a href="/plumber/">plumbers</a> page, or see <a href="/pricing/">how Fixmet pricing works</a>.</p>
<h2>Evening, Sunday, night and emergency plumber prices</h2>
<p>Plumbing costs more out of hours and for urgent instant call-outs. Evenings (18:00 to 22:00) add ${h.t.evening - 100}%, Sundays add ${h.t.sunday - 100}%, and nights (22:00 to 08:00) and bank holidays add ${h.t.night - 100}%. An instant job, offered to available plumbers nearby straight away, adds ${h.instantIn('plumbing', 'london') - 100}% in London, Croydon and Sheffield, ${h.instantIn('plumbing', 'birmingham') - 100}% in Birmingham and ${h.instantIn('plumbing', 'cardiff') - 100}% in Cardiff.</p>
${h.uplifts()}
<div class="panel"><table class="prices prices--text"><caption class="sr-only">Out-of-hours and instant plumbing pricing uplifts</caption><thead><tr><th scope="col">Time or booking type</th><th scope="col">Extra on daytime price</th><th scope="col">Notes</th></tr></thead><tbody>
<tr><td>Weekday or Saturday, 08:00–18:00 (booked)</td><td>Standard price</td><td>Base daytime rate</td></tr>
<tr><td>Instant job (offered straight away)</td><td>+${h.instantIn('plumbing', 'london') - 100}% (London, Croydon, Sheffield) / +${h.instantIn('plumbing', 'birmingham') - 100}% (Birmingham) / +${h.instantIn('plumbing', 'cardiff') - 100}% (Cardiff)</td><td>Does not stack out of hours</td></tr>
<tr><td>Sunday (08:00–18:00)</td><td>+${h.t.sunday - 100}%</td><td>Does not stack with instant</td></tr>
<tr><td>Evening (18:00–22:00)</td><td>+${h.t.evening - 100}%</td><td>Does not stack with instant</td></tr>
<tr><td>Night (22:00–08:00) &amp; bank holidays</td><td>+${h.t.night - 100}%</td><td>Does not stack with instant</td></tr>
</tbody></table></div>
<p class="note">Extras do not stack: out of hours you pay whichever is higher, so an instant job at night costs the same as a booked night slot. Read our guide to <a href="/blog/emergency-plumber-vs-booking-ahead/">emergency plumber vs booking ahead</a> to see when a leak can safely wait.</p>
<h2>How plumber prices compare across UK cities</h2>
<ul>
<li><strong>London and Croydon:</strong> higher on bigger jobs such as fitting a radiator, unblocking an outside drain or tracing a hidden leak, reflecting travel time, paid parking, congestion charges and hard water limescale. Croydon uses London prices. See <a href="/blog/plumber-cost-london/">plumber prices in London</a> and <a href="/blog/plumber-cost-croydon/">plumber prices in Croydon</a>.</li>
<li><strong>Cardiff:</strong> lower minimum charge and lower typical prices on bigger jobs like radiators and outside drains, while quick repairs like a visible leak or a blocked sink cost about the same as in London. See <a href="/blog/plumber-cost-cardiff/">plumber prices in Cardiff</a>.</li>
<li><strong>Birmingham:</strong> the same hourly rate as Cardiff, with most job prices sitting between Sheffield and London, though a visible leak or a blocked sink costs a little more. Older Victorian cellars, lead or iron pipework and shared terrace drains are common local factors. See <a href="/blog/plumber-cost-birmingham/">plumber prices in Birmingham</a>.</li>
<li><strong>Sheffield:</strong> the lowest plumbing prices of the cities compared here, including leaks, burst pipes and blocked drains. Hillside terraces, cellar stopcocks and winter frost splits are common jobs. Fixmet is open for plumbing only in Sheffield so far. See <a href="/blog/plumber-cost-sheffield/">plumber prices in Sheffield</a>, or compare all 12 trades in our <a href="/blog/uk-home-repair-price-index/">UK Home Repair Price Index</a>.</li>
</ul>
<p>Fixmet isn't open everywhere in the UK yet. <a href="/areas/">See where you can book now</a>. If your area isn't open, treat these figures as a guide to what local firms charge.</p>
<h2>What makes a plumbing job cost more?</h2>
<ul>
<li><strong>Access.</strong> A pipe behind tiles, under floorboards, in a ceiling or inside a boxed-in concealed cistern takes longer to reach than a joint under the kitchen sink.</li>
<li><strong>Hidden vs visible leaks.</strong> Tightening or replacing a visible leaking joint is a quick job, whereas tracing an unseen leak behind walls or floors can need specialist equipment. See <a href="/blog/hidden-water-leak/">how to check for a hidden water leak</a>.</li>
<li><strong>Old or frozen pipework.</strong> Seized stopcocks, old lead or corroded iron pipes and split frozen pipes often need sections replaced rather than a simple seal. Read <a href="/blog/frozen-pipes-prevent-and-thaw/">how to stop pipes freezing</a> and <a href="/blog/burst-pipe-what-to-do/">what to do if a pipe bursts</a>.</li>
<li><strong>Parts and materials.</strong> New taps, cistern valves, radiators and pipe are extra, added at trade prices. With Fixmet, anything extra needs your approval first.</li>
<li><strong>Timing and parking.</strong> Evening, Sunday, night and instant jobs cost more, and city-centre parking or congestion charges can add to local firms' bills.</li>
</ul>
<h2>Gas and boiler work: who to call instead</h2>
<p>Fixmet doesn't do gas or boiler work. By law, any work on boilers, gas fires, gas hobs or gas pipes must be done by a Gas Safe registered engineer. If you smell gas, leave the home, don't touch light switches and call the National Gas Emergency Service on 0800 111 999.</p>
<p>A Fixmet plumber covers water-side plumbing jobs: leaks, burst pipes, blocked sinks and drains, running or leaking toilets (see <a href="/blog/toilet-running-leaking-or-blocked/">toilet repairs</a>), dripping taps (see <a href="/blog/dripping-tap-fix-or-replace/">fix or replace a dripping tap</a>), stopcocks, outside taps and radiators.</p>
<h2>How to avoid surprise bills</h2>
<ol>
<li>Take clear photos before anyone comes, including under the sink, inside the cistern and the pipes around the problem.</li>
<li>Ask whether the price is fixed for the job or a "from" hourly rate with no cap.</li>
<li>Agree upfront that any extra work or part found on the day needs your approval before it starts.</li>
<li>Check whether the fault is yours or the water company's: if the whole street has no water or several houses have backed-up drains, call your water company first.</li>
<li>Pay once the work is finished and tested for leaks.</li>
</ol>
<p>With Fixmet, send a few photos or a short description in the app to see one fixed price before you book. Any change on the day needs your approval, and your card is only charged once the work is finished. Book a <a href="/plumber/">plumber</a> in <a href="/plumber/london/">London</a>, <a href="/plumber/croydon/">Croydon</a>, <a href="/plumber/cardiff/">Cardiff</a>, <a href="/plumber/birmingham/">Birmingham</a> or <a href="/plumber/sheffield/">Sheffield</a>, or for an urgent leak see an <a href="/emergency-plumber/london/">emergency plumber in London</a>, <a href="/emergency-plumber/croydon/">Croydon</a>, <a href="/emergency-plumber/cardiff/">Cardiff</a>, <a href="/emergency-plumber/birmingham/">Birmingham</a> or <a href="/emergency-plumber/sheffield/">Sheffield</a>.</p>`,
    faqs: [
      ['How much does a plumber charge per hour in the UK?', 'Local firms typically charge about £65–£145 for the first hour in London (typical £98) and £40–£90 for the first hour in Cardiff (typical £56). With Fixmet you see one fixed price for the job in the app before you book instead of paying by the hour.'],
      ['How much is a plumber per day?', 'Local firms typically charge about £350–£700 a day in London and £200–£250 a day in Cardiff. Most everyday home repairs take one to two hours, so a fixed job price applies instead of a full day rate.'],
      ['How much does it cost to fix a leak or unblock a drain?', 'With Fixmet, fixing a visible leak is typically about {job:plumber/fix-leak/sheffield} in Sheffield, {job:plumber/fix-leak/london} in London and Croydon, {job:plumber/fix-leak/birmingham} in Birmingham and {job:plumber/fix-leak/cardiff} in Cardiff. Unblocking a sink, bath or toilet is typically {job:plumber/unblock-drain/sheffield} in Sheffield, {job:plumber/unblock-drain/cardiff} in Cardiff and London, and {job:plumber/unblock-drain/birmingham} in Birmingham. Hidden leaks cost more because they have to be found first.'],
      ['Do plumbers cost more in the evening, on Sundays or for urgent jobs?', 'Yes. Evenings (18:00 to 22:00) cost 35% more, Sundays 20% more, and nights (22:00 to 08:00) and bank holidays 75% more. An instant job adds 5% in London, Croydon and Sheffield, 10% in Birmingham and 15% in Cardiff. Extras do not stack: you pay whichever is higher.'],
      ['Do I pay for parts separately?', 'Small consumables such as washers, olives and PTFE tape are included. Replacement valves, taps, toilets, radiators and pipe are extra, added at trade prices and shown before work goes ahead.'],
      ['Does Fixmet fix boilers or do gas work?', 'No. By law, work on boilers, gas appliances and gas pipes must be done by a Gas Safe registered engineer, so Fixmet does not offer gas or boiler work. Fixmet plumbers cover water-side jobs such as leaks, drains, toilets, taps and radiators.'],
    ],
  },
  {
    slug: 'plumber-cost-birmingham',
    cardPhoto: 'plumber-wrench',
    seoTitle: 'Plumber cost in Birmingham ({YEAR} prices, job by job)',
    seoDescription: 'What a plumber costs in Birmingham: hourly, day, night and weekend prices, plus leaks, blocked toilets, taps and radiators, job by job.',
    title: 'How much does a plumber cost in Birmingham? ({YEAR} prices)',
    description: 'Plumber prices in Birmingham job by job: leaks, blocked sinks and toilets, taps, radiators and outside drains, plus hourly, night and weekend rates, and what changes the price in Birmingham homes.',
    date: '2026-12-11',
    updated: '2026-12-31',
    trade: 'plumber',
    image: { eyebrow: 'Prices · Birmingham', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in Birmingham' },
    body: (h) => `
<p>A plumber in Birmingham costs <strong>${h.from('plumber', 'birmingham')} for a small booked job</strong> with Fixmet, covering the visit and the first hour, and ${h.rate('plumber', 'birmingham')} an hour after that. Fixing a leak you can see is typically about <strong>{job:plumber/fix-leak/birmingham}</strong>, and clearing a blocked sink or toilet about <strong>{job:plumber/unblock-drain/birmingham}</strong>. You see one fixed price in the app before you book.</p>
<h2>Plumber prices in Birmingham, job by job</h2>
${h.prices('plumber', 'birmingham', ['fix-leak', 'unblock-drain', 'toilet-repair', 'toilet-fit', 'replace-tap', 'outside-tap', 'stopcock', 'burst-pipe', 'leak-detection', 'external-drain', 'fit-radiator', 'drain-cctv', 'power-flush'])}
<p>The price covers labour, local travel, small fittings such as washers and olives, and testing for leaks. New taps, toilets, radiators and valves are extra, and so is making good tiles or plaster.</p>
<h2>How much is a plumber per hour and per day in Birmingham?</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">Fixmet plumber rates in Birmingham</caption><thead><tr><th scope="col">Rate</th><th scope="col">Birmingham price</th></tr></thead><tbody>
<tr><td>Visit and first hour (the minimum)</td><td>${h.from('plumber', 'birmingham')}</td></tr>
<tr><td>Hourly rate</td><td>${h.rate('plumber', 'birmingham')}</td></tr>
<tr><td>Full 8-hour day, with call-out</td><td>${h.day('plumber', 'birmingham')}</td></tr>
</tbody></table></div>
<p>These are the rates behind Fixmet's Birmingham prices. You don't pay by the hour, though: you pay one fixed price for the job, and most small repairs take an hour or two. If you're comparing firms, ask each one what the first hour costs, because that is most of the bill on a small job.</p>
<h2>What does a plumber cost at night or at the weekend?</h2>
<p>Saturday daytime is the normal price. Evenings (18:00 to 22:00) cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available plumbers nearby straight away, costs ${h.instantIn('plumbing', 'birmingham') - 100}% more. These don't stack: out of hours you pay whichever is higher.</p>
${h.emergencyTable('plumber', ['fix-leak', 'unblock-drain', 'burst-pipe'], ['birmingham'])}
<p>If the water is off and nothing is getting worse, waiting for a weekday saves the most. See <a href="/blog/emergency-plumber-vs-booking-ahead/">emergency plumber or book ahead</a>.</p>
<h2>What the job looks like in your type of Birmingham home</h2>
<h3>Victorian terraces with cellars</h3>
<p>Many older houses in Moseley, Kings Heath and Handsworth have the stopcock and supply pipe in the cellar, sometimes still in lead or iron. Old pipe can need a new section instead of a quick joint repair, and a stopcock that hasn't been turned for years may be stuck. Say how to get into the cellar and whether there's a light.</p>
<h3>City-centre and Jewellery Quarter flats</h3>
<p>The valve that turns off your water may be in a locked riser cupboard, so ask the managing agent for access before the visit. If water is coming through your ceiling, tell the flat above and the agent first, because the leak may not be in your pipes.</p>
<h3>Student and shared houses</h3>
<p>Shared houses around Selly Oak often have extra showers and toilets, so more pipework to look through and more waste going down one drain. Tell the plumber how many bathrooms there are and which ones are affected.</p>
<h2>Soft water, except in the north of the city</h2>
<p>Most of Birmingham has soft water, so a dripping tap here is more often a worn washer or cartridge than limescale. That is usually a small repair: see <a href="/blog/dripping-tap-fix-or-replace/">fix or replace a dripping tap</a>. Sutton Coldfield is supplied by South Staffs Water and its water is harder, so expect more scale on taps, shower heads and cistern valves there.</p>
<h2>Is the blocked drain yours or Severn Trent's?</h2>
<p>The drain that serves only your home, inside your boundary, is yours to clear. Sewers shared with neighbours are usually the water company's job. On a terrace with a shared run along the back, ask next door if they're backing up too. If they are, call Severn Trent before you pay a plumber.</p>
<h2>Parking and the Clean Air Zone</h2>
<p>The <a href="https://www.birmingham.gov.uk/info/20076/pollution/1763/a_clean_air_zone_for_birmingham" rel="noopener">Clean Air Zone</a> covers the city centre inside the A4540 Middleway, all day, every day. Vans that don't meet its emission standards pay £8 a day (check the council's page for changes). Ask any firm whether that and paid parking are in the quote, and say where a van can stop. With Fixmet, the app shows the price before you book.</p>
<h2>How to keep the bill down</h2>
<ol>
<li>Turn the water off at the stopcock, so an urgent job can become a booked one.</li>
<li>Take clear photos: under the sink, inside the cistern, and the pipes either side of the problem.</li>
<li>List every small job at once. A dripping tap and a running toilet can often be done in one visit.</li>
<li>If the whole street has no water, check with your water company first. It may not be your pipes.</li>
<li>If you rent, tell your landlord or agent before you book. They are usually responsible for the pipes.</li>
</ol>
<p>Book a <a href="/plumber/birmingham/">plumber in Birmingham</a>, a <a href="/plumber/birmingham/leak-repair/">leak repair</a> or a <a href="/plumber/birmingham/blocked-drain/">blocked drain or toilet</a>. For a leak you can't stop, see an <a href="/emergency-plumber/birmingham/">emergency plumber in Birmingham</a>.</p>
<p>Fixmet doesn't do gas or boiler work. For a boiler, use a Gas Safe registered engineer.</p>`,
    faqs: [
      ['How much does a plumber charge per hour in Birmingham?', 'Fixmet\'s Birmingham prices work out at {from:plumber/birmingham} for the visit and first hour, then {rate:plumber/birmingham} an hour. You don\'t pay by the hour, though: you see one fixed price for the job before you book.'],
      ['How much does it cost to fix a leak in Birmingham?', 'Fixing a leak you can see, on a pipe, tap or under the sink, is typically about {job:plumber/fix-leak/birmingham}. Finding a hidden leak behind a wall or floor is typically about {job:plumber/leak-detection/birmingham}, because it has to be traced first.'],
      ['How much does it cost to unblock a toilet or sink in Birmingham?', 'Typically about {job:plumber/unblock-drain/birmingham}. An outside drain is usually about {job:plumber/external-drain/birmingham}, and a CCTV drain survey about {job:plumber/drain-cctv/birmingham}.'],
      ['Do Birmingham plumbers cost more at the weekend?', 'With Fixmet, Saturday from 08:00 to 18:00 is the normal price. Sundays cost 20% more, evenings 35% more, and nights and bank holidays 75% more.'],
      ['Who supplies water in Birmingham?', 'Severn Trent supplies most of the city, and South Staffs Water supplies Sutton Coldfield. If your whole street has no water, contact your supplier before you book a plumber.'],
      ['Do I pay for parts separately?', 'Washers, olives and other small fittings are included. Valves, taps, toilets and radiators are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'plumber-cost-sheffield',
    cardPhoto: 'plumber-wrench',
    seoTitle: 'Plumber cost in Sheffield ({YEAR} prices, job by job)',
    seoDescription: 'Plumber prices in Sheffield job by job: leaks, burst pipes, blocked sinks and toilets, taps and radiators, plus the hourly and day rate.',
    title: 'How much does a plumber cost in Sheffield? ({YEAR} prices)',
    description: 'Plumber prices in Sheffield job by job: leaks, burst pipes, blocked sinks and toilets, taps and radiators, plus the hourly and day rate and what makes a job cost more in Sheffield homes.',
    date: '2026-12-11',
    trade: 'plumber',
    image: { eyebrow: 'Prices · Sheffield', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in Sheffield' },
    body: (h) => `
<p>Fixing a leak you can see in Sheffield typically costs about {job:plumber/fix-leak/sheffield}, and a burst pipe repair about {job:plumber/burst-pipe/sheffield}. With Fixmet, the minimum price for a booked plumbing job in Sheffield is ${h.from('plumber', 'sheffield')} (the visit and first hour), every job is one fixed price shown in the app before you book, and that price sits inside the range for the job in the table below.</p>
<h2>Plumber prices in Sheffield, job by job</h2>
${h.prices('plumber', 'sheffield', ['fix-leak', 'burst-pipe', 'unblock-drain', 'toilet-repair', 'replace-tap', 'outside-tap', 'external-drain', 'fit-radiator', 'stopcock'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available plumbers nearby straight away, costs ${h.instantIn('plumbing', 'sheffield') - 100}% more. These don't stack: out of hours you pay whichever is higher.</p>
<h2>How much is a plumber per hour and per day in Sheffield?</h2>
<p>Fixmet's Sheffield rate is ${h.rate('plumber', 'sheffield')} an hour, and a full 8-hour day works out at ${h.day('plumber', 'sheffield')}. You pay one fixed price for the job rather than by the hour, and most small repairs take an hour or two.</p>
<h2>What makes a plumbing job cost more in Sheffield?</h2>
<ul>
<li><strong>Frozen and split pipes.</strong> On the city's higher streets, pipes in cellars, lofts and outside walls freeze in hard frosts. A split pipe needs a section replaced, not just a joint tightened.</li>
<li><strong>Cellars and steps.</strong> In terraces in Crookes, Walkley and Hillsborough the stopcock is often in the cellar, and steep steps up to the house add time when tools and parts have to be carried.</li>
<li><strong>Long drain runs.</strong> Drains from hillside terraces can run a long way under yards and shared paths. If several houses back up, Yorkshire Water usually deals with the shared sewer.</li>
<li><strong>Parts.</strong> Valves, fittings and pipe are extra, added at trade prices. With Fixmet, anything extra needs your approval first.</li>
</ul>
<h2>Before you book a plumber</h2>
<ol>
<li>If the whole street has no water, check with Yorkshire Water first.</li>
<li>If you rent, including a student house, tell your landlord or agent. They are usually responsible for the pipes.</li>
<li>Find your stopcock before winter, and lag pipes in a cold cellar or outside wall.</li>
<li>Take photos of the problem and the pipes around it.</li>
</ol>
<p>Book a <a href="/plumber/sheffield/">plumber in Sheffield</a>, or for a leak right now, an <a href="/emergency-plumber/sheffield/">emergency plumber in Sheffield</a>.</p>
<p>Fixmet doesn't do gas or boiler work. For a boiler, use a Gas Safe registered engineer.</p>`,
    faqs: [
      ['How much does it cost to fix a burst pipe in Sheffield?', 'Typically about {job:plumber/burst-pipe/sheffield} for the repair, plus parts. Turn the water off at the stopcock first.'],
      ['How much does it cost to unblock a toilet or sink in Sheffield?', 'Typically about {job:plumber/unblock-drain/sheffield}. An outside drain is usually about {job:plumber/external-drain/sheffield}.'],
      ['Can I book other trades in Sheffield?', 'Not yet. Fixmet is open for plumbing in Sheffield, and other trades show expected prices until they open.'],
      ['Do I pay for parts separately?', 'Yes. Valves, fittings and pipe are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'electrician-cost-birmingham',
    cardPhoto: 'electrician-socket',
    seoTitle: 'Electrician cost in Birmingham ({YEAR} prices) | Fixmet',
    seoDescription: 'Electrician prices in Birmingham job by job: sockets, lights, tripping fuses, EICRs and fuse boxes, plus the hourly and day rate.',
    title: 'How much does an electrician cost in Birmingham? ({YEAR} prices)',
    description: 'Electrician prices in Birmingham job by job: sockets, lights, tripping fuses, EICRs and fuse boxes, plus the hourly and day rate and what makes a job cost more.',
    date: '2026-12-11',
    updated: '2027-01-01',
    trade: 'electrician',
    image: { eyebrow: 'Prices · Birmingham', icons: ['electrician', 'tag', 'pin'], alt: 'Fixmet guide: electrician prices in Birmingham' },
    body: (h) => `
<p>Replacing a socket or light switch in Birmingham typically costs about {job:electrician/socket-switch/birmingham}, and an electrical safety report (EICR) for a 2–3 bed home about {job:electrician/eicr/birmingham}. With Fixmet, the minimum price for a booked electrical job in Birmingham is ${h.from('electrician', 'birmingham')} (the visit and first hour), and every job is one fixed price shown in the app before you book.</p>
<h2>Electrician prices in Birmingham, job by job</h2>
${h.prices('electrician', 'birmingham', ['socket-switch', 'light-fitting', 'tripping-fuse', 'new-socket', 'eicr-flat', 'eicr', 'fuse-box', 'ev-charger'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available electricians nearby straight away, costs ${h.instantIn('electrician', 'birmingham') - 100}% more. These don't stack: out of hours you pay whichever is higher.</p>
<h2>How much is an electrician per hour and per day in Birmingham?</h2>
<p>Fixmet's Birmingham rate is ${h.rate('electrician', 'birmingham')} an hour, and a full 8-hour day works out at ${h.day('electrician', 'birmingham')}. You pay one fixed price for the job, and small jobs like a socket or light swap often fit inside the first hour.</p>
<h2>What makes an electrical job cost more?</h2>
<ul>
<li><strong>Finding the fault.</strong> A tripping circuit can take minutes or hours to trace, depending on how much is on it.</li>
<li><strong>Older wiring.</strong> Victorian and Edwardian houses in Moseley, Kings Heath and Harborne may have older circuits, so small fixes can turn up along the way. With Fixmet, anything extra needs your approval first.</li>
<li><strong>Certificates.</strong> A new circuit or fuse box is notifiable under Part P of the Building Regulations and must be certified.</li>
<li><strong>Shared houses.</strong> Larger HMOs around Selly Oak have more circuits and rooms, so an EICR takes longer.</li>
</ul>
<h2>Three common jobs, and how to keep the price down</h2>
<ul>
<li><strong>The power keeps going off.</strong> Finding and fixing a tripping fuse is typically about {job:electrician/tripping-fuse/birmingham}. Unplug everything on that circuit and plug things back in one at a time. If you can name the appliance that trips it, you may not need an electrician at all.</li>
<li><strong>Not enough sockets.</strong> Adding one is typically about {job:electrician/new-socket/birmingham}. It costs least when there is a socket on the other side of the same wall. Solid brick walls in older terraces take longer to cut into than plasterboard.</li>
<li><strong>Somewhere to charge a car.</strong> An EV charger, with the charger included, is typically about {job:electrician/ev-charger/birmingham}. A long cable run from the fuse box to the drive costs more, so measure the distance first. Terraces with no off-street parking usually can't have one.</li>
</ul>
<h2>New fuse box, or just a repair?</h2>
<p>A new fuse box is typically about {job:electrician/fuse-box/birmingham}, so find out whether you need one first. One circuit that keeps tripping usually points to an appliance or a cable, not the box. Hand-wired fuses, scorch marks or a report that says RCD protection is missing are better reasons to replace it. Read more about <a href="/electrician/birmingham/fuse-box-replacement/">fuse box replacement in Birmingham</a>.</p>
<h2>Jobs that don't need an electrician</h2>
<p>Hanging a TV on a bracket, putting up curtain poles and building furniture don't need an electrician. A <a href="/handyman/birmingham/">handyman in Birmingham</a> starts from ${h.from('handyman', 'birmingham')}. New wiring, fuse boxes and work near a bath or shower do need one.</p>
<h2>Landlords: EICRs in Birmingham</h2>
<p>In England, private landlords must have the electrics inspected and tested at least every 5 years and give tenants a copy of the report. Urgent repairs must be finished within 28 days, or sooner if the report says so, and they are priced separately. Parts of Birmingham also have selective licensing, which covers 25 of the city's 69 wards, so check whether your rental needs a licence too. See <a href="/electrician/birmingham/eicr/">EICR in Birmingham</a>.</p>
<p>Book an <a href="/electrician/birmingham/">electrician in Birmingham</a>, or for something urgent, an <a href="/emergency-electrician/birmingham/">emergency electrician in Birmingham</a>. Ask whether the electrician is registered with a scheme such as NICEIC or NAPIT for notifiable work, and about insurance.</p>`,
    faqs: [
      ['How much is an EICR in Birmingham?', 'Typically about {job:electrician/eicr-flat/birmingham} for a studio or 1-bed flat and {job:electrician/eicr/birmingham} for a 2–3 bed home. Repairs found during the test are priced separately, and with Fixmet they need your approval first.'],
      ['How much does it cost to replace a fuse box in Birmingham?', 'Typically about {job:electrician/fuse-box/birmingham}, including certification. The exact price depends on the number of circuits and any faults found.'],
      ['What should I do in a power cut?', 'Check whether your neighbours have power. If the whole street is dark, call 105, free; National Grid runs the network in the West Midlands. If only your home is off, check the fuse box for a tripped switch.'],
      ['Do I pay for parts separately?', 'Yes. Sockets, fittings and cable are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'plumber-cost-london',
    seoTitle: 'Plumber cost in London ({YEAR} prices) | Fixmet',
    seoDescription: 'What a plumber costs in London, job by job, plus the hourly and day rate, night and weekend prices, and what changes in a flat, terrace or new build.',
    cardPhoto: 'ai-plumber-sink',
    image: { eyebrow: 'Prices · London', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in London' },
    title: 'How much does a plumber cost in London? ({YEAR} prices)',
    description: 'Real {YEAR} plumber prices in London and Cardiff, job by job: leaks, blocked drains, toilets, taps and radiators, plus what makes a price go up.',
    date: '2026-11-30',
    updated: '2027-01-01',
    trade: 'plumber',
    body: (h) => `
<p>Most small plumbing jobs in London cost about <strong>£95 to £140</strong>, done in one visit. Fixmet's minimum price for a booked job in London is ${h.from('plumber', 'london')} (the visit and first hour), and every Fixmet price sits inside the ranges below, which show what London firms charge.</p>
<h2>Plumber prices in London, job by job</h2>
${h.prices('plumber', 'london')}
<p>Prices are for weekdays and Saturdays, 08:00 to 18:00, before parts. Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. If you need someone straight away, an instant job costs ${h.instantIn('plumbing', 'london') - 100}% more than booking a time.</p>
<h2>How much is a plumber per hour and per day in London?</h2>
<p>Fixmet's London plumbing rate is ${h.rate('plumber', 'london')} an hour, and a full 8-hour day works out at ${h.day('plumber', 'london')}. You don't pay by the hour, though. Each job has one fixed price, and the first hour is part of the ${h.from('plumber', 'london')} minimum. That is why it's worth asking for two small jobs in one visit, such as a dripping tap and a running toilet.</p>
<h2>What changes with the type of London home?</h2>
<ul>
<li><strong>Victorian terraces.</strong> Pipes often run under floorboards to a bathroom at the back, so a leak can show up metres from where it started. Older homes may still have a lead supply pipe.</li>
<li><strong>Converted flats.</strong> One stopcock may serve several homes. The plumber can't start until everyone has been told, so sort that out before the visit.</li>
<li><strong>Mansion blocks.</strong> Porters may only let contractors work at set hours. A job booked for the evening might not be allowed.</li>
<li><strong>New-build flats.</strong> Cisterns and pipes sit behind panels, and some blocks have shared heating that only the building's own contractor can touch.</li>
</ul>
<h2>Hard water: the cost you can avoid</h2>
<p>Most of London has hard water, and limescale is behind many dripping taps and running toilets. Fixing a leaking tap is typically about {job:plumber/fix-leak/london}, and a running toilet {job:plumber/toilet-repair/london}. Get them repaired early: a small drip wears the metal around it, and then you need a new tap as well.</p>
<h2>When you shouldn't be paying a plumber</h2>
<ul>
<li><strong>The leak is in the street.</strong> The water company looks after the pipe up to your boundary. After that, it's the owner's.</li>
<li><strong>Several homes have blocked drains.</strong> Call Thames Water first, because the shared sewer may be blocked.</li>
<li><strong>You rent.</strong> Your landlord arranges and pays for most plumbing repairs, so report it in writing before you book.</li>
<li><strong>The pipe serves the whole building.</strong> Tell the managing agent. It's usually paid for through the service charge.</li>
</ul>
<h2>How do London prices compare with Cardiff?</h2>
${h.cityCompare('plumber')}
<p>For full Cardiff price ranges, see <a href="/blog/plumber-cost-cardiff/">plumber prices in Cardiff</a>.</p>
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
    faqs: [
      ['How much does a plumber charge to fix a leak in London?', 'Typically about {job:plumber/fix-leak/london} for a leak you can see, plus parts. Finding a hidden leak is typically about {job:plumber/leak-detection/london}, because it can need tracing equipment and lifted floors.'],
      ['How much does it cost to unblock a toilet or sink in London?', 'Typically about {job:plumber/unblock-drain/london} for a sink, bath, shower or toilet, and {job:plumber/external-drain/london} for an outside drain.'],
      ['How much does it cost to replace a tap in London?', 'Typically about {job:plumber/replace-tap/london} for the labour. You supply the tap.'],
      ['Do London plumbers charge a call-out fee?', 'Some charge one on top of their hourly rate, so ask before you agree. With Fixmet, the visit is already part of the price you see.'],
      ['Is it cheaper to book a plumber in advance?', 'Yes, usually. A weekday or Saturday daytime slot is the lowest price. Evenings, Sundays, nights and bank holidays cost more, and so does asking for someone straight away.'],
    ],
  },
  {
    slug: 'does-my-fuse-box-need-replacing',
    cardPhoto: 'electrician-socket',
    seoTitle: 'Does my fuse box need replacing? How to tell (UK guide)',
    seoDescription: 'How to tell if your fuse box needs replacing, which type you have, what UK rules say, when an EICR comes first, and what certificates to keep.',
    title: 'Does my fuse box need replacing? How to tell, and what to ask first',
    description: 'How to tell which fuse box you have, when an older one is still fine, the danger signs to watch for, when to get an EICR first, and what Part P paperwork to keep.',
    date: '2026-12-30',
    trade: 'electrician',
    image: { eyebrow: 'Guide · Electrics', icons: ['electrician', 'shield', 'check'], alt: 'Fixmet guide: does my fuse box need replacing' },
    body: (h) => `
<p><strong>An old fuse box does not automatically need replacing just because of its age.</strong> UK wiring rules are not retrospective, so an older box that is undamaged and passes testing can often stay. You should plan a replacement if it shows heat or damage, has rewirable fuse wire, lacks RCD protection where you need it, or fails an inspection. Here is how to tell which type you have and what to ask before you spend money.</p>
<h2>Which type do you have? (look, don't open)</h2>
<p>A consumer unit is the modern name for a fuse box. You can usually tell which generation you have by lifting the hinged front flap, without touching any screws or wires. <strong>Never open the cover.</strong></p>
${h.fuseBoxTypes()}
<ul>
<li><strong>Rewirable fuses:</strong> pull-out holders with fuse wire inside, often in an older plastic or wooden box and usually with no test button.</li>
<li><strong>Circuit breakers with no RCD:</strong> toggle switches for each circuit, but no wider switch marked RCD and no button marked "T".</li>
<li><strong>Breakers with one or two RCDs:</strong> one or two RCD switches with a "T" test button, each covering a group of circuit breakers.</li>
<li><strong>RCBOs:</strong> each circuit has its own combined breaker and RCD, so a fault on one circuit leaves the rest of the home on.</li>
</ul>
<h2>Old doesn't always mean unsafe</h2>
<p>The UK wiring regulations (BS 7671) are not retrospective. A consumer unit that met the rules when it was fitted does not become illegal just because the standard has moved on.</p>
<p>Since 2016, new domestic consumer units have been expected to have a non-combustible case, which in practice usually means metal. An existing plastic unit in good condition does not have to be replaced for its case alone. What matters is the condition of the unit and the circuits behind it.</p>
<p>Keep one practical point in mind: a new consumer unit does not fix faulty wiring. Modern RCDs and RCBOs are more sensitive than old fuses, so hidden faults on old cables often show up as tripping once a new board goes in. That is why an electrician tests the circuits first.</p>
<h2>Signs you need an electrician now</h2>
<p>Stop and call an electrician straight away if you notice any of these:</p>
<ul>
<li>a burning or fishy smell near the fuse box</li>
<li>scorch marks, melted plastic or darkened patches around the switches</li>
<li>buzzing or crackling from the box</li>
<li>a case or switch that feels warm to the touch</li>
<li>water dripping onto or near the unit</li>
<li>a cracked cover, missing blanks or any exposed internal parts</li>
</ul>
<p>Leave the box alone. Only turn off the main switch if it is dry and safe to reach. If there is smoke or any sign of fire, get out and call 999. If a switch keeps tripping with no sign of heat or damage, start with our guide on <a href="/blog/electricity-keeps-tripping/">why your electricity keeps tripping</a>.</p>
<h2>When to get an EICR first</h2>
<p>If your fuse box looks dated and you are unsure whether to replace it, an Electrical Installation Condition Report (EICR) is often the sensible first step. The electrician tests the fixed wiring and the board together, so you find out whether a new consumer unit is all you need or whether wiring repairs come first.</p>
<p>A missing RCD is often noted on an EICR, especially on socket circuits or circuits feeding bathrooms and gardens. The code it gets depends on the installation and how the circuits are used, so ask the electrician to explain any code in plain English before you agree to work. You can read what each code means in our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a>, or see <a href="/electrician/london/eicr/">EICR testing in London</a>.</p>
${h.photo('ai-fuse-box', 'A hand switching a breaker on a modern home consumer unit', 'Modern consumer units use trip switches and RCD protection rather than pull-out fuse wire.')}
<h2>Repair or replace?</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">When to repair or replace a fuse box</caption><thead><tr><th scope="col">What you have</th><th scope="col">Usual next step</th></tr></thead><tbody>
<tr><td>Modern metal unit, one circuit trips</td><td>Find and repair the circuit or appliance fault</td></tr>
<tr><td>Plastic unit with RCDs, undamaged and passes testing</td><td>Usually fine to keep</td></tr>
<tr><td>No RCD protection, or rewirable fuses</td><td>Get an EICR or quote to upgrade</td></tr>
<tr><td>Scorched, cracked, buzzing or damaged case</td><td>Leave it alone and call an electrician now</td></tr>
<tr><td>Adding an EV charger, shower or new circuit</td><td>Ask if the unit has space and the right protection</td></tr>
</tbody></table></div>
<p>If a single breaker or RCD has failed on a newer board, replacing that one part may be enough. If parts are obsolete or the unit lacks RCD protection, replacing the whole board usually makes more sense.</p>
<h2>Landlords and renters</h2>
<ul>
<li><strong>Landlords:</strong> in England and Wales, private rentals need an EICR at least every 5 years. In England, repairs coded C1 or C2, and further checks coded FI, must be done within 28 days, or sooner if the report says so. Ask whether the report requires a new consumer unit or targeted fixes.</li>
<li><strong>Renters:</strong> do not arrange a fuse box replacement yourself. Report any damage, heat, smells or repeated tripping to your landlord or letting agent in writing, with a photo of the front of the box from a safe distance.</li>
</ul>
<h2>Flats</h2>
<p>In blocks of flats and converted houses, the electricity meter and main isolation switch are often in a shared hallway or locked cupboard, while the consumer unit sits inside your flat. The unit inside the flat is usually the leaseholder's responsibility, though the lease sets the exact boundary. Check your lease and arrange access to the meter cupboard before booking, because the electrician needs to isolate the supply safely.</p>
<h2>What happens on the day</h2>
<p>Replacing a consumer unit usually leaves the power off for much of the day. Charge phones beforehand, keep the fridge and freezer doors closed, and warn anyone working from home.</p>
<p>In England and Wales, replacing a consumer unit is notifiable work under Part P of the Building Regulations. Before work starts, ask the electrician how they will notify it, for example through a scheme such as NICEIC or NAPIT. Once the circuits are tested and the new board is fitted, keep two documents in a safe place: the Electrical Installation Certificate and the Building Regulations compliance certificate. Buyers' solicitors and insurers often ask for both.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, typical prices for consumer unit work, fault finding and flat testing are:</p>
${h.prices('electrician', 'london', ['fuse-box', 'tripping-fuse', 'eicr-flat'])}
<p>To book or check local ranges, see <a href="/electrician/london/fuse-box-replacement/">fuse box replacement in London</a>, <a href="/electrician/cardiff/fuse-box-replacement/">fuse box replacement in Cardiff</a> or <a href="/electrician/croydon/">electricians in Croydon</a>.</p>`,
    faqs: [
      ['Is an old plastic fuse box illegal in the UK?', 'No. BS 7671 wiring rules are not retrospective. Since 2016 new domestic consumer units are expected to have a non-combustible case, usually metal, but an existing plastic unit in good condition does not have to be replaced for that reason alone.'],
      ['Does a new consumer unit fix tripping electrics?', 'No. A new board protects the circuits, it does not repair damaged cables or faulty appliances. Circuits are tested first so hidden faults are found before the new unit is fitted.'],
      ['Do I need an EICR before replacing a fuse box?', 'Not always, though an EICR is useful if the wiring is old and you want to know its condition first. During a replacement, the electrician tests every circuit before signing off the new board.'],
      ['What paperwork should I keep after a fuse box replacement?', 'In England and Wales the work is notifiable under Part P. Keep the Electrical Installation Certificate from the electrician and the Building Regulations compliance certificate that follows notification.'],
      ['How much does it cost to replace a fuse box?', 'Typical labour and testing prices are about {job:electrician/fuse-box/london} in London and {job:electrician/fuse-box/cardiff} in Cardiff, before any extra circuit repairs found during testing.'],
    ],
  },
  {
    slug: 'burst-pipe-what-to-do',
    cardPhoto: 'frozen-drain-outlet',
    seoTitle: 'Burst pipe: what to do first (UK step-by-step guide)',
    seoDescription: 'What to do if a pipe bursts: turn off the stopcock, make electrics safe, drain the pipes and limit damage. Plain UK guide and typical repair costs.',
    image: { eyebrow: 'Guide · Emergency', icons: ['plumber', 'bolt', 'shield'], alt: 'Fixmet guide: what to do when a pipe bursts' },
    title: 'Burst pipe? What to do in the first 10 minutes',
    description: 'A step-by-step guide to a burst or leaking pipe: find the stopcock, protect your electrics, limit the damage, and what a repair costs in London and Cardiff.',
    date: '2026-11-30',
    trade: 'plumber',
    body: (h) => `
<p>If a pipe bursts, <strong>turn off the water at the stopcock first</strong>, then deal with electrics and damage. Acting in the first few minutes can save thousands of pounds in repairs. Here is what to do, in order.</p>
${h.stopSteps()}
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
<p>An instant job, offered to available plumbers nearby straight away, costs ${h.instantIn('plumbing', 'london') - 100}% more in London and ${h.instantIn('plumbing', 'cardiff') - 100}% more in Cardiff. See <a href="/emergency-plumber/london/">emergency plumbers in London</a> or <a href="/emergency-plumber/cardiff/">in Cardiff</a>.</p>
<h2>Frozen pipes</h2>
<p>In a cold snap, a pipe can freeze and split. If a pipe has frozen, follow our guide on <a href="/blog/frozen-pipes-prevent-and-thaw/">how to thaw a frozen pipe safely</a>. Lagging pipes in lofts and garages helps prevent it.</p>
<h2>Who pays?</h2>
<p>Inside your home, pipes are usually your responsibility, and home insurance often covers the damage ("escape of water"). If you rent, tell your landlord straight away. If water is coming from a flat above, tell your neighbour or the managing agent. If the whole street has no water, call your water company.</p>`,
    faqs: [
      ['Where do I find the stopcock?', 'Look under the kitchen sink first. If it is not there, check a downstairs toilet, under the stairs or a cupboard near the front door, and turn it clockwise to shut the water off.'],
      ['Should I turn off the electricity if a pipe bursts?', 'Yes, if water is near sockets, lights or the fuse box. Switch it off at the fuse box only if you can reach it without standing in water, and do not touch wet switches.'],
      ['Does home insurance cover a burst pipe?', 'Home insurance often covers water damage from a burst pipe, usually under escape of water. Policies vary, so take photos of the damage and check your cover with your insurer.'],
      ['Who do I call for a burst pipe in a rented home or flat?', 'Turn off the water first, then tell your landlord or letting agent straight away. In a flat, if water is coming from above or shared pipes, contact the neighbour or managing agent too.'],
    ],
  },
  {
    slug: 'end-of-tenancy-cleaning-checklist',
    cardPhoto: 'ai-tenancy-clean',
    image: { eyebrow: 'Checklist · Cleaning', icons: ['cleaner', 'check', 'tag'], alt: 'Fixmet guide: end of tenancy cleaning checklist' },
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
    cardPhoto: 'ai-fuse-box',
    image: { eyebrow: 'Landlords · Electrics', icons: ['electrician', 'shield', 'check'], alt: 'Fixmet guide: EICR for landlords' },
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
${h.eicrCodes()}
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
  {
    slug: 'electrician-cost-cardiff',
    cardPhoto: 'electrician-socket',
    seoTitle: 'Electrician cost in Cardiff ({YEAR} prices, job by job)',
    seoDescription: 'Electrician prices in Cardiff job by job: sockets, lights, tripping fuses, EICRs and fuse boxes, plus hourly rates and how Cardiff compares with London.',
    title: 'How much does an electrician cost in Cardiff? ({YEAR} prices)',
    description: 'Electrician prices in Cardiff job by job: sockets, lights, tripping fuses, EICRs and fuse boxes, plus hourly rates, how Cardiff compares with London and what makes a job cost more.',
    date: '2026-12-01',
    updated: '2026-12-13',
    trade: 'electrician',
    image: { eyebrow: 'Prices · Cardiff', icons: ['electrician', 'tag', 'pin'], alt: 'Fixmet guide: electrician prices in Cardiff' },
    body: (h) => `
<p>Most small electrical jobs in Cardiff cost about <strong>£70 to £130</strong> at local firms. With Fixmet, the minimum price for a booked electrical job in Cardiff is ${h.from('electrician', 'cardiff')} (the visit and first hour), every job is one fixed price shown in the app before you book, and that price always sits inside the range for the job in the table below.</p>
<h2>Electrician prices in Cardiff, job by job</h2>
${h.prices('electrician', 'cardiff', ['socket-switch', 'light-fitting', 'tripping-fuse', 'new-socket', 'eicr-flat', 'eicr', 'fuse-box', 'ev-charger'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available electricians nearby straight away, costs ${h.instantIn('electrician', 'cardiff') - 100}% more. These don't stack: out of hours you pay whichever is higher, so an instant job at night costs the same as booking a night slot.</p>
<h2>How do Cardiff prices compare with London?</h2>
${h.cityCompare('electrician')}
<h2>How much is an electrician per hour and per day in Cardiff?</h2>
<p>Cardiff electricians typically charge about <strong>£35 to £85 an hour</strong> and <strong>£240 to £390 a day</strong> before materials. With Fixmet, the Cardiff electrical rate is ${h.rate('electrician', 'cardiff')} an hour and a full 8-hour day works out at ${h.day('electrician', 'cardiff')}, but most jobs, like an EICR ({job:electrician/eicr/cardiff}) or a new fuse box ({job:electrician/fuse-box/cardiff}), have one fixed price.</p>
<h2>What makes an electrical job cost more?</h2>
<ul>
<li><strong>Finding the fault.</strong> A tripping circuit can take minutes or hours to trace, depending on how many appliances and cables are on it.</li>
<li><strong>Chasing cables into walls.</strong> A new socket with cable hidden in the plaster takes longer than surface trunking.</li>
<li><strong>Certificates.</strong> Work like a new circuit or fuse box must be certified under Building Regulations (Part P), which is part of the price.</li>
<li><strong>Age of the wiring.</strong> Older homes in Roath, Cathays and Canton often need small fixes found along the way. With Fixmet, anything extra needs your approval first.</li>
</ul>
<h2>Do I need a qualified electrician?</h2>
<p>For anything beyond swapping a like-for-like fitting, yes. Ask whether they are registered with a scheme such as NICEIC or NAPIT, which lets them self-certify notifiable work. Check the registration on the scheme's website, and ask to see proof of insurance. If you book with Fixmet, you can see the contractor's rating and any reviews before they arrive, but still ask about registration and insurance for the work you need.</p>
<p>Book an <a href="/electrician/cardiff/">electrician in Cardiff</a>, an <a href="/electrician/cardiff/eicr/">EICR certificate in Cardiff</a>, a <a href="/electrician/cardiff/fuse-box-replacement/">consumer unit replacement in Cardiff</a>, or for something urgent, an <a href="/emergency-electrician/cardiff/">emergency electrician in Cardiff</a>.</p>`,
    faqs: [
      ['What is the minimum charge for an electrician in Cardiff?', 'With Fixmet, the minimum for a booked weekday job covers the visit and the first hour; small jobs like a socket or light swap often fit inside it. The exact price is shown in the app before you book.'],
      ['How much does an EICR certificate cost in Cardiff?', 'Typically about {job:electrician/eicr-flat/cardiff} for a studio or 1-bed flat and {job:electrician/eicr/cardiff} for a 2–3 bed home. Repairs found during the test are priced separately, and with Fixmet they need your approval first.'],
      ['How much is a consumer unit replacement in Cardiff?', 'Usually about {job:electrician/fuse-box/cardiff} in Cardiff for fitting a modern RCD/RCBO consumer unit, testing circuits and Part P certification, before any extra circuit repairs.'],
      ['Is an emergency electrician more expensive?', 'An instant job in Cardiff costs 15% more than booking a time. At night the night rate applies instead; the two do not add together.'],
      ['Do I pay for parts separately?', 'Yes. Sockets, fittings and cable are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'electrician-cost-london',
    cardPhoto: 'electrician-socket',
    seoTitle: 'Electrician cost in London ({YEAR} prices, job by job)',
    seoDescription: 'London electrician prices job by job: sockets, EICRs and fuse boxes, plus hourly rates, leasehold rules, Congestion Charge and ULEZ.',
    title: 'How much does an electrician cost in London? ({YEAR} prices)',
    description: 'Electrician prices in London job by job: sockets, lights, tripping circuits, EICRs, fuse boxes and EV chargers, plus London home types, leasehold rules, Congestion Charge and ULEZ.',
    date: '2026-12-06',
    updated: '2026-12-25',
    trade: 'electrician',
    image: { eyebrow: 'Prices · London', icons: ['electrician', 'tag', 'pin'], alt: 'Fixmet guide: electrician prices in London' },
    body: (h) => `
<p>Most small electrical jobs in London cost about <strong>£85 to £130</strong> at local firms, and the first hour often costs £85 to £140. With Fixmet, the minimum price for a booked electrical job in London is ${h.from('electrician', 'london')} for the visit and first hour. Every job has one fixed price shown in the app before you book, sitting inside the London ranges below.</p>
<h2>Electrician prices in London, job by job</h2>
${h.prices('electrician', 'london', ['socket-switch', 'light-fitting', 'tripping-fuse', 'new-socket', 'eicr-flat', 'eicr', 'fuse-box', 'ev-charger'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job costs ${h.instantIn('electrician', 'london') - 100}% more than booking a time. These extras do not stack: out of hours, you pay whichever rate is higher.</p>
<h2>Hourly and day rates in London</h2>
<p>London electricians typically charge about <strong>£45 to £95 an hour</strong> (around £65 is common) and <strong>£330 to £465 a day</strong>, with emergency work usually £75 to £110 an hour. Fixmet's London rate is ${h.rate('electrician', 'london')} an hour, or ${h.day('electrician', 'london')} for an 8-hour day before parts. Most jobs, from a socket swap to a fuse box change, are priced as one fixed job rather than by the hour.</p>
<h2>What the job looks like in your type of London home</h2>
<p>Access, wall types and where the electrics sit vary across London homes, which affects how long a job takes.</p>
<h3>Victorian and Edwardian conversions</h3>
<p>In divided London houses, the electricity meter often sits in a shared hallway cupboard or basement, while each flat has its own fuse box inside. Older wiring may reveal small faults once a circuit is opened, and with Fixmet any extra work needs your approval first. Lifting floorboards or chasing brick and plaster walls takes longer than surface trunking.</p>
<h3>Mansion blocks and period flats</h3>
<p>Meters and main switches in London mansion blocks may sit in a locked basement or communal riser cupboard that needs a porter, caretaker or managing agent to open. Thick masonry walls and coving often limit chasing, so electricians may suggest neat trunking or routing cables under floorboards. Many blocks also restrict noisy drilling to weekday daytime hours.</p>
<h3>Ex-council flats</h3>
<p>In post-war London blocks, the meter may sit in an outside cupboard on the landing, while the fuse box is often high in the hallway. Concrete walls and ceilings are hard to chase, so adding a socket or light often means running cables in surface trunking or conduit. Mention entry fobs, intercoms or a small lift ahead of the visit.</p>
<h3>New-build flats</h3>
<p>Modern London developments usually have a consumer unit in a hallway or utility cupboard, with meters grouped in a central riser room. Hollow stud walls make running new cables faster than in brick or concrete, though communal fire-stopping rules still apply. Arrange fob access, concierge sign-in and any loading-bay slot before the electrician arrives.</p>
<h2>Leasehold flats: check before you add wiring</h2>
<p>Many London flats are leasehold, and lease rules sit alongside electrical regulations. Depending on your lease, you may need the freeholder's written permission before making alterations, such as adding circuits or moving sockets, even with building regulations approval.</p>
<p>Like-for-like swaps, such as replacing a socket faceplate or light fitting, are usually simpler, but check the lease first. Shared wiring outside the flat, including communal lighting, risers and mains cupboards, is usually for the freeholder or managing agent.</p>
<h2>Parking, Congestion Charge and ULEZ</h2>
<p>Driving a van across London adds costs that affect local quotes. The <a href="https://tfl.gov.uk/modes/driving/congestion-charge" rel="noopener">Congestion Charge</a> is £18 a day in central London (Monday to Friday 07:00 to 18:00, weekends and bank holidays 12:00 to 18:00). ULEZ covers every London borough and costs £12.50 a day for vans up to 3.5 tonnes that don't meet its standards. These are 2026 charges, so check TfL for changes.</p>
<p>Before a visit, say where a van can stop, whether your street has controlled parking hours, and if a visitor permit or loading bay is available. Ask any firm whether parking, Congestion Charge and ULEZ are included. With Fixmet, the app shows the price before you book.</p>
<h2>Renting or letting in London</h2>
<p>Private landlords in London need an EICR at least every five years, and must give tenants a copy. London boroughs enforce these rules across private lets and HMOs. See our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a> or book an <a href="/electrician/london/eicr/">EICR in London</a>.</p>
<p>If you rent, tell your landlord or letting agent first. Fixed wiring is normally their responsibility, so booking repairs without their go-ahead may leave you paying the bill.</p>
<h2>Power cut or tripped switch?</h2>
<p>If your power goes off, check the neighbours. If the street is off, call 105 (free). UK Power Networks covers most of London, and SSEN covers parts of west London.</p>
<p>If only your home is off, read <a href="/blog/electricity-keeps-tripping/">why your electricity keeps tripping</a>. Tracing a tripping circuit can take longer in older London flats with altered wiring. If a socket or switch is scorched, buzzing or hot, stop using it and switch it off at the fuse box.</p>
<h2>Before you book</h2>
<p>For notifiable work such as a new circuit or fuse box under Part P of the Building Regulations, ask about NICEIC or NAPIT registration so the electrician can self-certify the job. Check it on the scheme's website, and ask for proof of insurance.</p>
<p>Book an <a href="/electrician/london/">electrician in London</a>, or for something urgent, an <a href="/emergency-electrician/london/">emergency electrician in London</a>. In Cardiff? See <a href="/blog/electrician-cost-cardiff/">electrician prices in Cardiff</a>.</p>`,
    faqs: [
      ['How much is an electrician per day in London?', 'Usually about £330 to £465 a day at London firms. With Fixmet you pay one fixed price per job instead, shown in the app before you book.'],
      ['What is the minimum charge for an electrician in London?', 'With Fixmet, the minimum for a booked weekday job covers the visit and first hour; small jobs like a socket or light swap often fit inside it. The app shows the exact price before you book.'],
      ['How much is an EICR in London?', 'Typically about {job:electrician/eicr-flat/london} for a studio or 1-bed flat and {job:electrician/eicr/london} for a 2–3 bed home. Repairs found during the test are priced separately, and with Fixmet they need your approval first.'],
      ['Does a London flat need the freeholder\'s permission for electrical work?', 'It may, for alterations like adding circuits or moving sockets. It depends on your lease. Like-for-like swaps are usually simpler, but check your lease first.'],
      ['Do London electricians add Congestion Charge or parking?', 'Many London firms add parking, Congestion Charge or ULEZ, so ask first and say where a van can stop. With Fixmet, the app shows the price before you book.'],
    ],
  },
  {
    slug: 'carpenter-cost-london',
    cardPhoto: 'carpenter-door',
    seoTitle: 'Carpenter cost in London ({YEAR} prices, job by job)',
    seoDescription: 'Carpenter prices in London job by job: sticking doors, hanging doors, skirting and more, plus hourly and day rates and how to find a good carpenter.',
    title: 'How much does a carpenter cost in London? ({YEAR} prices)',
    description: 'Carpenter prices in London job by job: easing a sticking door, hanging a new door and fitting skirting, plus hourly and day rates, how London compares with Cardiff, and how to find a good carpenter.',
    date: '2026-12-06',
    updated: '2026-12-13',
    trade: 'carpenter',
    image: { eyebrow: 'Prices · London', icons: ['carpenter', 'tag', 'pin'], alt: 'Fixmet guide: carpenter prices in London' },
    body: (h) => `
<p>Easing a sticking door costs about <strong>{job:carpenter/ease-door/london}</strong> in London, and hanging a new internal door costs about <strong>{job:carpenter/hang-door-softwood/london}</strong> including a basic softwood door. With Fixmet, the minimum price for a booked carpentry job in London is ${h.from('carpenter', 'london')}, and you see one fixed price in the app before you book.</p>
<h2>Carpenter prices in London, job by job</h2>
${h.prices('carpenter', 'london', ['ease-door', 'hang-door-softwood', 'skirting-room'])}
<p>Carpentry is planned work, so evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${h.t.plannedNight - 100}% more.</p>
<h2>How much do carpenters and joiners charge per hour and per day?</h2>
<p>In London, a carpenter or joiner typically charges about <strong>£38 to £56 an hour</strong>, or <strong>£235 to £420 a day</strong>. In Cardiff it's about £25 to £42 an hour, or £160 to £260 a day.</p>
<p>With Fixmet the London rate is ${h.rate('carpenter', 'london')} an hour (${h.rate('carpenter', 'cardiff')} an hour in Cardiff), and a full 8-hour London day works out at ${h.day('carpenter', 'london')} before materials. Most small jobs, like a door that sticks or a new handle, take an hour or two, so you pay a fixed price for the job, not a day rate.</p>
<h2>How do London prices compare with Cardiff?</h2>
${h.cityCompare('carpenter')}
<h2>What makes a carpentry job cost more?</h2>
<ul>
<li><strong>Door sizes.</strong> Older London homes often have non-standard openings, so a new door has to be cut and planed to fit, which takes longer.</li>
<li><strong>Hardwood or made-to-measure.</strong> Hardwood doors and bespoke joinery cost more in materials and time than softwood.</li>
<li><strong>What's behind the job.</strong> A door that keeps dropping can mean loose hinges, or a frame that has moved. Skirting on uneven walls needs scribing to fit.</li>
<li><strong>Finishing.</strong> Filling, sanding and painting are extra unless agreed up front. With Fixmet, anything extra needs your approval first.</li>
</ul>
<h2>How do I find a good carpenter in London?</h2>
<ul>
<li>Ask for a fixed price for the whole job, not an open-ended hourly rate.</li>
<li>Check what's included: the door or timber, ironmongery, removing waste, and painting.</li>
<li>Ask to see photos of similar work, and proof of public liability insurance.</li>
<li>Agree a time. Small jobs rarely need more than a morning.</li>
</ul>
<p>With Fixmet you add photos of the job and get a fixed price in about a minute, and you can see the carpenter's rating and any reviews before they arrive.</p>
<p>Book a <a href="/carpenter/london/">carpenter in London</a> or a <a href="/carpenter/london/door-repair/">door repair in London</a>.</p>`,
    faqs: [
      ['How much does a carpenter or joiner charge per hour?', 'Usually about £38 to £56 an hour in London and £25 to £42 an hour in Cardiff. With Fixmet you see one fixed price for the job before you book.'],
      ['How much does a carpenter cost per day in London?', 'Usually about £235 to £420 a day at London firms (and £160 to £260 a day in Cardiff). With Fixmet you pay one fixed price per job instead, shown in the app before you book.'],
      ['How much does it cost to hang a door in London?', 'About {job:carpenter/hang-door-softwood/london} for an internal door including a basic softwood door, or more for hardwood or a non-standard size.'],
      ['How much does it cost to fix a sticking door?', 'About {job:carpenter/ease-door/london} in London. The carpenter planes the door or adjusts the hinges so it closes cleanly.'],
      ['Do I pay for materials separately?', 'Some prices include materials, such as a softwood door. Otherwise timber, hinges and handles are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'plumber-cost-cardiff',
    cardPhoto: 'plumber-wrench',
    seoTitle: 'Plumber cost in Cardiff ({YEAR} prices, job by job)',
    seoDescription: 'Plumber prices in Cardiff job by job: leaks, blocked sinks and toilets, taps, radiators and outside drains, plus first-hour and day rates.',
    title: 'How much does a plumber cost in Cardiff? ({YEAR} prices)',
    description: 'Plumber prices in Cardiff job by job: leaks, blocked sinks and toilets, taps, radiators and outside drains, plus first-hour and day rates, how Cardiff compares with London, and how to avoid surprise bills.',
    date: '2026-12-06',
    trade: 'plumber',
    image: { eyebrow: 'Prices · Cardiff', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in Cardiff' },
    body: (h) => `
<p>Most small plumbing jobs in Cardiff cost about <strong>£85 to £130</strong>, done in one visit. With Fixmet, the minimum price for a booked plumbing job in Cardiff is ${h.from('plumber', 'cardiff')} (the visit and first hour), every job is one fixed price shown in the app before you book, and that price always sits inside the range for the job in the table below.</p>
<h2>Plumber prices in Cardiff, job by job</h2>
${h.prices('plumber', 'cardiff', ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'outside-tap', 'external-drain', 'fit-radiator', 'drain-cctv', 'power-flush'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available plumbers nearby straight away, costs ${h.instantIn('plumbing', 'cardiff') - 100}% more. These don't stack: out of hours you pay whichever is higher.</p>
<h2>How much is a plumber per hour and per day in Cardiff?</h2>
<p>Cardiff plumbers typically charge about <strong>£40 to £90 for the first hour</strong> (around £56 is common) and <strong>£200 to £250 a day</strong>. Most firms don't charge a separate call-out. With Fixmet you don't pay by the hour or the day: you pay one fixed price for the job, and most small repairs take an hour or two.</p>
<h2>How do Cardiff prices compare with London?</h2>
${h.cityCompare('plumber')}
<h2>What makes a plumbing job cost more in Cardiff?</h2>
<ul>
<li><strong>Where the pipes run.</strong> In Cathays and Roath terraces the kitchen and bathroom are often in a back extension, away from where the water comes in, so tracing a leak can take longer.</li>
<li><strong>Access.</strong> A leak behind tiles, under floorboards or in a ceiling takes longer to reach than one under the sink.</li>
<li><strong>Apartment blocks.</strong> In Cardiff Bay flats the main valve can be in a locked service cupboard. Ask your managing agent for access before the plumber arrives.</li>
<li><strong>Parts.</strong> Valves, fittings and pipe are extra, added at trade prices. With Fixmet, anything extra needs your approval first.</li>
</ul>
<h2>Before you book a plumber</h2>
<ol>
<li>If the whole street has no water, check with Dŵr Cymru Welsh Water first. It may not be your pipes.</li>
<li>If you rent, tell your landlord or agent. They are usually responsible for the pipes.</li>
<li>Find your stopcock, so you can turn the water off if a leak gets worse.</li>
<li>Take photos of the problem, including under the sink or inside the cistern.</li>
</ol>
<p>Book a <a href="/plumber/cardiff/">plumber in Cardiff</a>, or for a leak right now, an <a href="/emergency-plumber/cardiff/">emergency plumber in Cardiff</a>. In London? See <a href="/blog/plumber-cost-london/">plumber prices in London</a>.</p>
<p>Fixmet doesn't do gas or boiler work. For a boiler, use a Gas Safe registered engineer.</p>`,
    faqs: [
      ['How much is a plumber per hour in Cardiff?', 'Usually about £40 to £90 for the first hour at Cardiff firms. With Fixmet you pay one fixed price for the job instead, shown in the app before you book.'],
      ['How much does it cost to fix a leak in Cardiff?', 'Fixing a leak you can see, on a pipe, tap or under the sink, is typically about {job:plumber/fix-leak/cardiff}. A hidden leak behind a wall or floor costs more because it has to be found first.'],
      ['How much does it cost to unblock a toilet or sink in Cardiff?', 'Typically about {job:plumber/unblock-drain/cardiff}. An outside drain is usually about {job:plumber/external-drain/cardiff}, and a CCTV drain survey about {job:plumber/drain-cctv/cardiff}.'],
      ['Do I pay for parts separately?', 'Yes. Valves, fittings and pipe are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'roofer-cost-cardiff',
    cardPhoto: 'flat-roof-torch-on',
    seoTitle: 'Roofer cost in Cardiff ({YEAR} prices, job by job)',
    seoDescription: 'Roof repair prices in Cardiff: slipped slates and tiles, leaks, inspections and emergency make-safe, plus per m² repair costs and day rates.',
    title: 'How much does a roofer cost in Cardiff? ({YEAR} prices)',
    description: 'Roof repair prices in Cardiff: slipped slates and tiles, finding a leak, inspections and emergency make-safe, plus slate and tile repair costs per m², day rates and what makes a roof job cost more.',
    date: '2026-12-06',
    trade: 'roofer',
    image: { eyebrow: 'Prices · Cardiff', icons: ['roofer', 'tag', 'pin'], alt: 'Fixmet guide: roofer prices in Cardiff' },
    body: (h) => `
<p>Replacing a few slipped tiles or slates from a ladder in Cardiff usually costs about <strong>{job:roofer/slipped-tiles/cardiff/low} to {job:roofer/slipped-tiles/cardiff/high}</strong>, and finding and fixing a roof leak about <strong>{job:roofer/roof-leak/cardiff/low} to {job:roofer/roof-leak/cardiff/high}</strong>, depending on where it is. Roof jobs are hard to judge from photos, so Fixmet gives a guide price from ${h.from('roofer', 'cardiff')} in Cardiff, and the roofer confirms it on site. Any change needs your approval first.</p>
<h2>Roofer prices in Cardiff, job by job</h2>
${h.prices('roofer', 'cardiff', ['slipped-tiles', 'roof-leak', 'roof-inspection', 'make-safe'])}
<p>Larger repairs are priced by area. Repairing natural slate usually costs about £140 to £210 per m², clay tiles about £105 to £150 per m², and concrete tiles about £85 to £115 per m². Scaffolding is extra.</p>
<h2>How much is a roofer per day in Cardiff?</h2>
<p>Cardiff roofers typically charge about <strong>£33 to £60 an hour</strong> and <strong>£140 to £280 a day</strong>, before materials and scaffolding. London costs about 20% more.</p>
<h2>What makes a roof repair cost more in Cardiff?</h2>
<ul>
<li><strong>Slate or tile.</strong> Many of Cardiff's older terraces have natural slate, which is thinner and costs more to repair than concrete or clay tiles.</li>
<li><strong>Matching.</strong> Old slates can be hard to match. Keep any that fall, so the roofer can match size and colour.</li>
<li><strong>Access.</strong> A ladder job on a two-storey terrace is cheaper than one needing scaffolding or a tower.</li>
<li><strong>What's underneath.</strong> Rotten battens or timber found once the slates are off add to the job. With Fixmet, any extra needs your approval first.</li>
<li><strong>Shared roofs.</strong> In a terrace, leaks often start where your roof meets next door's or around a shared chimney. Talk to your neighbour before work starts.</li>
</ul>
<h2>When should you call a roofer?</h2>
<ul>
<li>Slates or tiles have slipped, cracked or landed in the garden.</li>
<li>There's a damp patch on a ceiling or upstairs wall after rain.</li>
<li>Flashing around a chimney or where the roof meets a wall has lifted.</li>
<li>After a storm. Stay away from the house until loose slates are safe, and ask for a make-safe if water is getting in.</li>
</ul>
<p>Book a <a href="/roofer/cardiff/">roofer in Cardiff</a>, or see <a href="/blog/blocked-gutters-signs-and-risks/">the signs of blocked gutters</a>, which are a common cause of damp that looks like a roof leak.</p>`,
    faqs: [
      ['How much does it cost to replace a slipped slate in Cardiff?', 'A few slipped tiles or slates from a ladder usually cost about {job:roofer/slipped-tiles/cardiff/low} to {job:roofer/slipped-tiles/cardiff/high}. The roofer also checks the slates around them, because several slipping together can mean their fixings are failing.'],
      ['How much is a roof inspection in Cardiff?', 'Typically about {job:roofer/roof-inspection/cardiff} for an inspection and report.'],
      ['Is scaffolding included?', 'No. Guide prices assume ladder access. If scaffolding is needed, it is added to the price and you approve it first.'],
      ['Why is a roofer price a guide price?', 'Roof jobs are hard to judge from photos. The roofer confirms the price on site, and if it needs to change you are asked to approve the new price first.'],
    ],
  },
  {
    slug: 'plumber-cost-croydon',
    cardPhoto: 'plumber-radiator',
    seoTitle: 'Plumber cost in Croydon ({YEAR} prices, job by job)',
    seoDescription: 'Plumber prices in Croydon job by job: leaks, blocked sinks and toilets, taps, radiators and outside drains, plus who to call when the water is off.',
    title: 'How much does a plumber cost in Croydon? ({YEAR} prices)',
    description: 'Plumber prices in Croydon job by job: leaks, blocked sinks and toilets, taps, radiators and outside drains, plus first-hour and day rates, and when to call Thames Water or SES Water instead.',
    date: '2026-12-06',
    trade: 'plumber',
    image: { eyebrow: 'Prices · Croydon', icons: ['plumber', 'tag', 'pin'], alt: 'Fixmet guide: plumber prices in Croydon' },
    body: (h) => `
<p>Most small plumbing jobs in Croydon cost about <strong>£95 to £140</strong>, the same as the rest of London. With Fixmet, the minimum price for a booked plumbing job in Croydon is ${h.from('plumber', 'croydon')} (the visit and first hour), every job is one fixed price shown in the app before you book, and that price always sits inside the range for the job in the table below.</p>
<h2>Plumber prices in Croydon, job by job</h2>
${h.prices('plumber', 'croydon', ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'stopcock', 'outside-tap', 'external-drain', 'fit-radiator', 'leak-detection'])}
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job, offered to available plumbers nearby straight away, costs ${h.instantIn('plumbing', 'london') - 100}% more. These don't stack: out of hours you pay whichever is higher.</p>
<h2>How much is a plumber per hour and per day in Croydon?</h2>
<p>Croydon is priced like the rest of London: plumbers typically charge about <strong>£65 to £145 for the first hour</strong> (around £98 is common) and <strong>£350 to £700 a day</strong>. With Fixmet you don't pay by the hour or the day: you pay one fixed price for the job.</p>
<h2>Is it your plumbing or the water company?</h2>
<p>Before you book, check whether the problem is yours to fix:</p>
<ul>
<li><strong>No water at all?</strong> Thames Water supplies most of Croydon and SES Water supplies the south of the borough. Your bill shows which one you have. If your neighbours have no water either, it's their problem, not a plumber's.</li>
<li><strong>Several homes backing up?</strong> A shared sewer may be blocked. Thames Water usually deals with sewers shared with neighbours or outside your boundary.</li>
<li><strong>Only your home, or one tap?</strong> The cause is likely a valve or pipe in your home, and a plumber can fix it.</li>
</ul>
<h2>What makes a plumbing job cost more?</h2>
<ul>
<li><strong>Access.</strong> A leak behind tiles, under floorboards or in a ceiling takes longer to reach than one under the sink.</li>
<li><strong>Finding the problem.</strong> A hidden leak can need tracing equipment, which is why leak detection costs much more than fixing a visible drip.</li>
<li><strong>Older homes.</strong> Victorian and Edwardian terraces in Thornton Heath, Selhurst and South Norwood often have old pipework and seized stopcocks.</li>
<li><strong>Parts.</strong> Valves, fittings and pipe are extra, added at trade prices. With Fixmet, anything extra needs your approval first.</li>
</ul>
<p>Book a <a href="/plumber/croydon/">plumber in Croydon</a>, or for a leak right now, an <a href="/emergency-plumber/croydon/">emergency plumber in Croydon</a>. For a burst pipe, see <a href="/blog/burst-pipe-what-to-do/">what to do in the first 10 minutes</a>.</p>
<p>Fixmet doesn't do gas or boiler work. For a boiler, use a Gas Safe registered engineer.</p>`,
    faqs: [
      ['How much is a plumber per hour in Croydon?', 'Usually about £65 to £145 for the first hour, the same as the rest of London. With Fixmet you pay one fixed price for the job instead, shown in the app before you book.'],
      ['How much does it cost to unblock a toilet in Croydon?', 'Typically about {job:plumber/unblock-drain/croydon}. An outside drain is usually about {job:plumber/external-drain/croydon}.'],
      ['Who supplies water in Croydon?', 'Thames Water supplies most of the borough and SES Water supplies the south. Your bill shows which one you have.'],
      ['Do I pay for parts separately?', 'Yes. Valves, fittings and pipe are added at trade prices and shown before the work goes ahead.'],
    ],
  },
  {
    slug: 'handyman-cost-london',
    cardPhoto: 'handyman-shelf',
    seoTitle: 'Handyman cost in London ({YEAR} prices, job by job)',
    seoDescription: 'Handyman prices in London job by job: TV mounting, shelves, flat-pack, curtain poles, locks and half a day of odd jobs, plus hourly and day rates.',
    title: 'How much does a handyman cost in London? ({YEAR} prices)',
    description: 'Handyman prices in London job by job: TV mounting, shelves, flat-pack, curtain poles, locks and half a day of odd jobs, plus hourly and day rates and how to get more done in one visit.',
    date: '2026-12-06',
    trade: 'handyman',
    image: { eyebrow: 'Prices · London', icons: ['handyman', 'tag', 'pin'], alt: 'Fixmet guide: handyman prices in London' },
    body: (h) => `
<p>Most handyman jobs in London take one to four hours and cost about <strong>£80 to £170</strong>. With Fixmet, the minimum price for a booked handyman job in London is ${h.from('handyman', 'london')} (the first two hours), and you see one fixed price in the app before you book.</p>
<h2>Handyman prices in London, job by job</h2>
${h.prices('handyman', 'london', ['hang-pictures', 'curtain-pole', 'shelves-few', 'flat-pack', 'tv-mount', 'tv-mount-hidden', 'reseal', 'lock-change', 'minor-fix', 'half-day'])}
<p>Handyman work is planned, so evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${h.t.plannedNight - 100}% more.</p>
<h2>How much is a handyman per hour and per day in London?</h2>
<p>London handymen typically charge about <strong>£38 to £84 an hour</strong> (around £51 is common) and <strong>£285 to £430 a day</strong>. Many have a one- or two-hour minimum. With Fixmet the London rate is ${h.rate('handyman', 'london')} an hour with a two-hour minimum, and the whole job is one fixed price.</p>
<h2>How to get more done in one visit</h2>
<p>In London, getting to the job can take as long as the job itself. Parking, a booked lift or a concierge all add time. So put your small jobs on one list:</p>
<ul>
<li>List every job, most important first, with a photo of each.</li>
<li>Tap the wall and say if it sounds solid or hollow. Plasterboard needs different fixings from brick.</li>
<li>Say what's supplied: the TV bracket, the shelves, the curtain pole.</li>
<li>Add parking details. Parking or congestion charges can raise the price, and the app shows why before you book.</li>
</ul>
<p>Half a day of odd jobs usually costs less than booking each one separately.</p>
<h2>What a handyman can't do</h2>
<p>Small fixes like a dripping tap or a loose socket cover are fine. Anything that needs a certificate, like a new electrical circuit or gas work, needs a qualified <a href="/electrician/london/">electrician</a> or a Gas Safe engineer.</p>
<p>Book a <a href="/handyman/london/">handyman in London</a> or a <a href="/handyman/croydon/">handyman in Croydon</a>.</p>`,
    faqs: [
      ['How much does a handyman charge per hour in London?', 'Usually about £38 to £84 an hour, often with a one- or two-hour minimum. With Fixmet you pay one fixed price for the job, shown in the app before you book.'],
      ['How much does it cost to mount a TV in London?', 'About {job:handyman/tv-mount/london} with the bracket supplied, or about {job:handyman/tv-mount-hidden/london} with the cables hidden in the wall.'],
      ['How much is half a day of handyman work in London?', 'About {job:handyman/half-day/london/low} to {job:handyman/half-day/london/high}. It is usually cheaper than booking several small jobs one by one.'],
      ['Can I drill into the walls of a rented London flat?', 'Check your tenancy agreement and get your landlord’s permission in writing first. You may have to fill the holes when you leave.'],
    ],
  },
  {
    slug: 'roofer-cost-london',
    cardPhoto: 'flat-roof-torch-on',
    seoTitle: 'Roofer cost in London ({YEAR} prices, job by job)',
    seoDescription: 'Roof repair prices in London: slipped tiles, leaks, flashing, ridge and emergency make-safe, plus per m² repair costs, day rates and scaffolding.',
    title: 'How much does a roofer cost in London? ({YEAR} prices)',
    description: 'Roof repair prices in London: slipped tiles and slates, finding a leak, lead flashing, dry ridge and emergency make-safe, plus per m² repair costs, day rates and when you need scaffolding.',
    date: '2026-12-06',
    trade: 'roofer',
    image: { eyebrow: 'Prices · London', icons: ['roofer', 'tag', 'pin'], alt: 'Fixmet guide: roofer prices in London' },
    body: (h) => `
<p>Replacing a few slipped tiles from a ladder in London usually costs about <strong>{job:roofer/slipped-tiles/london}</strong>, and finding and fixing a roof leak about <strong>{job:roofer/roof-leak/london}</strong>, though a hard-to-find leak can cost much more. Roof jobs are hard to judge from photos, so Fixmet gives a guide price from ${h.from('roofer', 'london')} in London, and the roofer confirms it on site. Any change needs your approval first.</p>
<h2>Roofer prices in London, job by job</h2>
${h.prices('roofer', 'london', ['slipped-tiles', 'roof-leak', 'roof-inspection', 'make-safe'])}
<p>Larger repairs are priced by area or length. In London, repairing natural slate usually costs about £180 to £265 per m², clay tiles about £130 to £190 per m², and a flat roof patch about £120 to £215 per m². Replacing stepped lead flashing is about £76 to £140 a metre, and a dry ridge system about £72 to £130 a metre. Scaffolding is extra.</p>
<p>Evenings cost ${h.t.evening - 100}% more, Sundays ${h.t.sunday - 100}% more, and nights and bank holidays ${h.t.night - 100}% more. An instant job costs ${h.instantIn('roofer', 'london') - 100}% more; out of hours you pay whichever is higher.</p>
<h2>How much is a roofer per day in London?</h2>
<p>London roofers typically charge about 20% more than in Cardiff: roughly <strong>£40 to £70 an hour</strong> and <strong>£170 to £335 a day</strong>, before materials and scaffolding.</p>
<h2>What makes a roof repair cost more in London?</h2>
<ul>
<li><strong>Scaffolding.</strong> A three-storey house, or a roof you can't reach safely from a ladder, needs scaffolding or a tower. In London a scaffold on the pavement may also need a council licence.</li>
<li><strong>Finding the leak.</strong> Many terraces have a pitched roof at the front and a flat roof over the back extension. A stain near the join could come from a slipped slate, the lead flashing or the flat roof, and water can run along the timbers before it shows.</li>
<li><strong>Slate or tile.</strong> Natural slate costs more to repair than concrete or clay tiles, and old slates can be hard to match.</li>
<li><strong>Conservation areas.</strong> Like-for-like repairs often don't need permission, but changing materials might. Check with your council first.</li>
</ul>
<h2>Who pays for a roof repair in a converted house?</h2>
<p>If you own a flat, your lease decides. The freeholder often arranges roof repairs, with the cost shared between the flats, so tell them or the managing agent before you book.</p>
<p>Book a <a href="/roofer/london/">roofer in London</a> or a <a href="/roofer/croydon/">roofer in Croydon</a>. In Cardiff? See <a href="/blog/roofer-cost-cardiff/">roofer prices in Cardiff</a>.</p>`,
    faqs: [
      ['How much does it cost to fix a roof leak in London?', 'Typically about {job:roofer/roof-leak/london} to find and repair a leak, but it can be {job:roofer/roof-leak/london/low} to over £1,000 depending on where it is and how hard it is to reach.'],
      ['How much does it cost to replace slipped roof tiles in London?', 'About {job:roofer/slipped-tiles/london} for a few tiles reached from a ladder. Scaffolding is extra.'],
      ['Is scaffolding included?', 'No. Guide prices assume ladder access. If scaffolding is needed, it is added to the price and you approve it first.'],
      ['Why is a roofer price a guide price?', 'Roof jobs are hard to judge from photos. The roofer confirms the price on site, and if it needs to change you are asked to approve the new price first.'],
    ],
  },
  {
    slug: 'window-cleaner-cost-london',
    cardPhoto: 'window-pole',
    seoTitle: 'Window cleaning cost in London ({YEAR} prices)',
    seoDescription: 'Window cleaning prices in London by house type: terraced, semi and detached, inside and out, conservatories, and how regular rounds compare with one-off cleans.',
    title: 'How much does window cleaning cost in London? ({YEAR} prices)',
    description: 'Window cleaning prices in London by house type: terraced, semi-detached and detached houses, inside and out, and conservatories, plus how a regular round compares with a one-off clean.',
    date: '2026-12-06',
    trade: 'window-cleaner',
    image: { eyebrow: 'Prices · London', icons: ['window-cleaner', 'tag', 'pin'], alt: 'Fixmet guide: window cleaning prices in London' },
    body: (h) => `
<p>Cleaning the outside windows of a London house usually costs about <strong>{job:window-cleaner/outside-terrace/london} to {job:window-cleaner/outside-detached/london}</strong> a visit. A first or one-off clean costs more than a regular round. With Fixmet, you add photos and see one fixed price in the app before you book.</p>
<h2>Window cleaning prices in London, by house</h2>
${h.prices('window-cleaner', 'london', ['outside-terrace', 'outside-semi', 'outside-detached', 'inside-outside-3bed', 'conservatory'])}
<p>Window cleaning is planned work, so evenings and weekends are the normal price.</p>
<h2>Regular round or one-off clean?</h2>
<p>Window cleaners price per house, not per hour. Regular customers on a 4 to 8 week round pay less per visit. A one-off clean, or the first clean after a long gap, can cost up to twice as much, because dirt has built up and frames and sills need more work.</p>
<h2>What makes window cleaning cost more?</h2>
<ul>
<li><strong>Height.</strong> Windows above the second floor take longer, and some can't be reached safely with a pole or ladder.</li>
<li><strong>Sash windows.</strong> Lots of small panes take longer than one large pane.</li>
<li><strong>Access.</strong> In a terrace with no side gate, the back windows may have to be reached through the house.</li>
<li><strong>Inside and out.</strong> Cleaning inside too roughly doubles the time.</li>
</ul>
<h2>Window cleaning in a London flat</h2>
<p>Many blocks arrange outside cleaning for the whole building through the service charge, so you may only need the inside done. Ask your building manager first, then add photos from outside if you need the outside cleaned too.</p>
<p>Book a <a href="/window-cleaner/london/">window cleaner in London</a> or a <a href="/window-cleaner/croydon/">window cleaner in Croydon</a>. While someone's up there, check your gutters: see <a href="/blog/blocked-gutters-signs-and-risks/">the signs of blocked gutters</a>.</p>`,
    faqs: [
      ['How much does window cleaning cost in London?', 'About {job:window-cleaner/outside-terrace/london} to {job:window-cleaner/outside-detached/london} a visit for the outside of a typical house. Inside and outside for a 3-bed house is about {job:window-cleaner/inside-outside-3bed/london}.'],
      ['How often should windows be cleaned?', 'Most homes are on a 4 to 8 week round. Regular cleans cost less per visit than one-off cleans.'],
      ['Do you clean sash windows?', 'Yes. Lots of small panes take longer, so send a close photo. Mention old paint or loose putty too.'],
      ['Can you clean the outside windows of a London flat?', 'It depends on the floor, the access and your building’s rules. Windows above the second floor can cost more, and some can’t be reached safely.'],
    ],
  },
  {
    slug: 'handyman-cost-cardiff',
    cardPhoto: 'handyman-toolbox',
    seoTitle: 'Handyman cost in Cardiff ({YEAR} prices, job by job)',
    seoDescription: 'Handyman prices in Cardiff job by job: TV mounting, flat-pack, shelves, pictures and half a day of odd jobs, plus hourly and day rates.',
    title: 'How much does a handyman cost in Cardiff? ({YEAR} prices)',
    description: 'Handyman prices in Cardiff job by job: TV mounting, flat-pack, shelves, pictures and half a day of odd jobs, plus hourly and day rates and how landlords can turn a rental round quickly.',
    date: '2026-12-06',
    trade: 'handyman',
    image: { eyebrow: 'Prices · Cardiff', icons: ['handyman', 'tag', 'pin'], alt: 'Fixmet guide: handyman prices in Cardiff' },
    body: (h) => `
<p>Most handyman jobs in Cardiff take one to four hours and cost about <strong>£50 to £150</strong>. With Fixmet, the minimum price for a booked handyman job in Cardiff is ${h.from('handyman', 'cardiff')} (the first two hours), and you see one fixed price in the app before you book.</p>
<h2>Handyman prices in Cardiff, job by job</h2>
${h.prices('handyman', 'cardiff', ['hang-pictures', 'curtain-pole', 'shelves-few', 'flat-pack', 'tv-mount', 'reseal', 'lock-change', 'half-day'])}
<p>Handyman work is planned, so evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${h.t.plannedNight - 100}% more.</p>
<h2>How much is a handyman per hour and per day in Cardiff?</h2>
<p>Cardiff handymen typically charge about <strong>£24 to £47 an hour</strong> (around £33 is common) and <strong>£170 to £305 a day</strong>. Many have a one- or two-hour minimum. With Fixmet the Cardiff rate is ${h.rate('handyman', 'cardiff')} an hour with a two-hour minimum, and the whole job is one fixed price.</p>
<h2>How do Cardiff prices compare with London?</h2>
${h.cityCompare('handyman')}
<h2>Turning round a Cardiff rental</h2>
<p>Summer is busy for landlords in Cathays and Roath, when many student tenancies change and the gap between tenants can be short.</p>
<ul>
<li>List every job (curtain poles, loose handles, worn sealant, furniture) before the old tenants leave, with a photo of each, labelled by room.</li>
<li>Book the repairs before the end of tenancy clean, because drilling and filling make dust.</li>
<li>Half a day of odd jobs usually costs less than booking each job separately.</li>
<li>In Cardiff Bay, add the concierge, entry code and visitor parking details.</li>
</ul>
<h2>Old plaster or plasterboard?</h2>
<p>In older terraces the plaster can be fragile, and in newer flats hollow plasterboard walls need special fixings. Tap the wall and say whether it sounds solid or hollow, so the handyman brings the right fixings.</p>
<p>Book a <a href="/handyman/cardiff/">handyman in Cardiff</a>, or an <a href="/cleaner/cardiff/end-of-tenancy-cleaning/">end of tenancy clean in Cardiff</a> once the repairs are done.</p>`,
    faqs: [
      ['How much does a handyman charge per hour in Cardiff?', 'Usually about £24 to £47 an hour, often with a one- or two-hour minimum. With Fixmet you pay one fixed price for the job, shown in the app before you book.'],
      ['How much is half a day of handyman work in Cardiff?', 'About {job:handyman/half-day/cardiff/low} to {job:handyman/half-day/cardiff/high}. It is usually cheaper than booking several small jobs one by one.'],
      ['How much does it cost to mount a TV in Cardiff?', 'About {job:handyman/tv-mount/cardiff} with the bracket supplied.'],
      ['Can a handyman help between student lets in Cardiff?', 'Yes. Send one list with photos of each job, and say when the home will be empty. Check whether each job is the landlord’s or the tenant’s responsibility first.'],
    ],
  },
  {
    slug: 'cleaner-cost-cardiff',
    cardPhoto: 'ai-tenancy-clean',
    seoTitle: 'Cleaner cost in Cardiff ({YEAR} prices) | Fixmet',
    seoDescription: 'Cleaning prices in Cardiff: regular cleans, end of tenancy cleans by size, ovens and sofas, plus hourly rates and what a student house move-out costs.',
    title: 'How much does a cleaner cost in Cardiff? ({YEAR} prices)',
    description: 'Cleaning prices in Cardiff: regular cleans, end of tenancy cleans by size, ovens, range cookers and sofas, plus hourly rates and how to plan a student house move-out clean.',
    date: '2026-12-06',
    trade: 'cleaner',
    image: { eyebrow: 'Prices · Cardiff', icons: ['cleaner', 'tag', 'pin'], alt: 'Fixmet guide: cleaner prices in Cardiff' },
    body: (h) => `
<p>A regular clean in Cardiff costs about <strong>£17 an hour</strong>, and an end of tenancy clean about <strong>{job:cleaner/eot-2bed/cardiff} to {job:cleaner/eot-3bed/cardiff/high}</strong>, depending on size. With Fixmet, the minimum price for a booked clean in Cardiff is ${h.from('cleaner', 'cardiff')} (two hours), cleaners bring their own products, and you see one fixed price in the app before you book.</p>
<h2>Cleaning prices in Cardiff, job by job</h2>
${h.prices('cleaner', 'cardiff', ['regular-clean', 'deep-clean-2bed', 'eot-1bed', 'eot-2bed', 'eot-3bed', 'eot-4bed', 'oven-clean', 'range-cooker', 'sofa-clean'])}
<p>Cleaning is planned work, so evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${h.t.plannedNight - 100}% more.</p>
<h2>How much is a cleaner per hour in Cardiff?</h2>
<p>Regular cleaning in Cardiff usually costs about <strong>£14 to £23 an hour</strong> (around £17 is common), and deep cleans about £19 to £28 an hour. Most cleaners have a two-hour minimum. With Fixmet you pay one fixed price for the clean instead of an open-ended hourly rate.</p>
<h2>How do Cardiff prices compare with London?</h2>
${h.cityCompare('cleaner')}
<h2>Planning a student house move-out clean</h2>
<p>In Cathays and Roath, many student houses change tenants in the summer. Shared kitchens usually need the most work.</p>
<ul>
<li>Check your contract. Housemates on one contract are often responsible together; with separate contracts you may only be responsible for your room and a share of the shared rooms.</li>
<li>Agree one move-out date, so the clean happens once the house is empty.</li>
<li>Finish repairs and painting first.</li>
<li>Photograph every shared room, and the oven and fridges with their doors open. Give the number of bedrooms, bathrooms and fridges.</li>
</ul>
<p>Book a <a href="/cleaner/cardiff/">cleaner in Cardiff</a>, an <a href="/cleaner/cardiff/end-of-tenancy-cleaning/">end of tenancy clean in Cardiff</a> or <a href="/cleaner/cardiff/oven-cleaning/">oven cleaning in Cardiff</a>.</p>`,
    faqs: [
      ['How much is a cleaner per hour in Cardiff?', 'About £14 to £23 an hour for regular cleaning, and £19 to £28 for a deep clean. Most cleaners have a two-hour minimum.'],
      ['How much is an end of tenancy clean in Cardiff?', 'Typically about {job:cleaner/eot-2bed/cardiff} for a 2-bed home and {job:cleaner/eot-3bed/cardiff} for a 3-bed. A large shared house costs more, depending on bedrooms, bathrooms and kitchens.'],
      ['How much is oven cleaning in Cardiff?', 'About {job:cleaner/oven-clean/cardiff} for a single oven and {job:cleaner/range-cooker/cardiff} for a range cooker.'],
      ['Do cleaners bring their own products?', 'Yes. With Fixmet the cleaner brings their own products. Anything special is added to the price before you book.'],
    ],
  },
  {
    slug: 'cleaner-cost-london',
    cardPhoto: 'ai-tenancy-clean',
    seoTitle: 'Cleaner cost in London ({YEAR} prices) | Fixmet',
    seoDescription: 'What a cleaner costs in London: hourly rates, weekly cleans, deep cleans, ovens and end of tenancy prices by flat size, and what is included.',
    title: 'How much does a cleaner cost in London? ({YEAR} prices)',
    description: 'Cleaning prices in London: regular cleans, end of tenancy cleans by flat and house size, deep cleans, ovens and sofas, plus hourly rates and what affects the price.',
    date: '2026-12-13',
    updated: '2026-12-31',
    trade: 'cleaner',
    body: (h) => `
<p>A regular cleaner in London costs about <strong>£17 to £26 an hour</strong>, with £21 typical, and most ask for at least two hours. A three-hour regular clean with Fixmet is typically {job:cleaner/regular-clean/london}, a deep clean of a 2-bed flat {job:cleaner/deep-clean-2bed/london}, and an end of tenancy clean <strong>{job:cleaner/eot-1bed/london} for a 1-bed</strong> or <strong>{job:cleaner/eot-2bed/london} for a 2-bed</strong>. You see one fixed price in the app before you book.</p>
<h2>Cleaning prices in London, job by job</h2>
${h.prices('cleaner', 'london', ['regular-clean', 'deep-clean-2bed', 'eot-1bed', 'eot-2bed', 'eot-3bed', 'eot-4bed', 'oven-clean', 'oven-double', 'range-cooker', 'sofa-clean', 'mattress-clean'])}
<p>The minimum for a booked clean in London is ${h.from('cleaner', 'london')}, for two hours. Cleaning is planned work, so evenings and weekends are the normal price. Nights (22:00 to 08:00) and bank holidays cost ${h.t.plannedNight - 100}% more.</p>
<h2>How much is a cleaner per hour in London?</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">Hourly cleaning rates in London</caption><thead><tr><th scope="col">Type of clean</th><th scope="col">Local firms, per hour</th></tr></thead><tbody>
<tr><td>Regular weekly or fortnightly clean</td><td>£17–£26</td></tr>
<tr><td>Deep clean</td><td>£24–£42</td></tr>
<tr><td>Clean after building work</td><td>£24–£33</td></tr>
</tbody></table></div>
<p>An hourly rate only tells you the cost if you know how long the clean will take, so ask how many hours a firm expects and what happens if it overruns. With Fixmet you pay one fixed price for the job rather than watching the clock.</p>
<h2>Regular, deep or end of tenancy: which one do you need?</h2>
<ul>
<li><strong>Regular clean.</strong> Keeps a lived-in home on top of things: kitchen surfaces, bathrooms, dusting, hoovering and mopping. Choose it weekly or fortnightly.</li>
<li><strong>Deep clean.</strong> For a home that needs more: descaling, degreasing, skirting, doors and the places a regular clean skips. It suits a first visit, or a home after illness or guests. See <a href="/cleaner/london/deep-cleaning/">deep cleaning in London</a>.</li>
<li><strong>End of tenancy clean.</strong> A full clean of an empty home, including inside the cupboards, to the standard on your check-in inventory. See <a href="/cleaner/london/end-of-tenancy-cleaning/">end of tenancy cleaning in London</a>.</li>
</ul>
<h2>End of tenancy cleaning prices in London, by size</h2>
<p>A studio or 1-bed is typically {job:cleaner/eot-1bed/london}, a 2-bed {job:cleaner/eot-2bed/london}, a 3-bed {job:cleaner/eot-3bed/london} and a 4–5 bed house {job:cleaner/eot-4bed/london}. The outside of the oven and fridge is part of the clean. Cleaning inside the oven, fridge-freezer and washing machine is a £45 add-on in London, so ask for it when you send your photos.</p>
<p>Your landlord can't make you pay for a professional clean: the Tenant Fees Act bans that charge in England. They can expect the home back as clean as it was when you moved in, allowing for fair wear and tear. GOV.UK explains this in its <a href="https://www.gov.uk/guidance/tenant-fees-act-2019-guidance-for-tenants" rel="noopener">guidance for tenants</a>. Doing it yourself? Use our <a href="/blog/end-of-tenancy-cleaning-checklist/">end of tenancy cleaning checklist</a>.</p>
<h2>What makes a London clean cost more?</h2>
<ul>
<li><strong>Hard water.</strong> London's water is hard, so limescale builds up on shower glass, taps and tiles, and takes longer to shift.</li>
<li><strong>Grease.</strong> A built-up oven, hob or extractor adds the most time in a kitchen. A single oven clean is typically {job:cleaner/oven-clean/london} on its own.</li>
<li><strong>Extra bathrooms.</strong> Two bathrooms in a 2-bed flat are common in newer London blocks, and each one adds time. Count en-suites and downstairs toilets too.</li>
<li><strong>Pets and clutter.</strong> Pet hair and full surfaces slow a clean down. Clear what you can before the visit.</li>
<li><strong>Access and parking.</strong> Say if there's a concierge, key safe, small lift or no lift, and where the cleaner can park or which station is closest.</li>
</ul>
<h2>What is usually not included</h2>
<p>Outside windows, carpet shampooing, laundry, ironing and taking rubbish away are normally separate. If you need the outside glass done, see <a href="/blog/window-cleaner-cost-london/">window cleaning prices in London</a>.</p>
<h2>Before you book a cleaner</h2>
<ol>
<li>Take a photo of each room, and close-ups of the oven, shower and any marks you care about.</li>
<li>Write down the number of bedrooms and bathrooms.</li>
<li>For a move-out, book for after your things have gone, and have the inventory to hand.</li>
<li>Agree how the cleaner gets in and how the keys come back.</li>
</ol>
<p>Book a <a href="/cleaner/london/">cleaner in London</a> or an <a href="/cleaner/london/oven-cleaning/">oven clean in London</a>. Cleaners bring their own products.</p>`,
    faqs: [
      ['How much does a cleaner cost per hour in London?', 'Usually about £17 to £26 an hour for regular cleaning and £24 to £42 for a deep clean. Most cleaners have a 2-hour minimum.'],
      ['How much is a weekly cleaner in London?', 'A three-hour regular clean is typically about {job:cleaner/regular-clean/london} a visit with Fixmet. You see the fixed price in the app before you book.'],
      ['How much is an end of tenancy clean in London?', 'Typically about {job:cleaner/eot-1bed/london} for a studio or 1-bed flat, {job:cleaner/eot-2bed/london} for a 2-bed, and {job:cleaner/eot-3bed/london} for a 3-bed home. Cleaning inside the oven, fridge-freezer and washing machine is a £45 add-on.'],
      ['How much does a deep clean cost in London?', 'A deep clean of a 2-bed flat is typically about {job:cleaner/deep-clean-2bed/london}, and usually takes 5 to 7 hours.'],
      ['Can a London landlord force me to pay for a professional clean?', 'No. Under the Tenant Fees Act in England, landlords cannot require you to pay for a professional cleaner, but you must return the home as clean as it was when you moved in.'],
      ['Do cleaners bring their own products in London?', 'Fixmet cleaners bring standard cleaning products and kit. Anything specialist is agreed upfront in your fixed price.'],
    ],
  },
  {
    slug: 'removals-cost-london',
    cardPhoto: 'removals-boxes',
    seoTitle: 'Removals cost in London ({YEAR} prices, by home size)',
    seoDescription: 'Removal prices in London and Croydon by home size: man and van, 1 to 4-bed moves and packing, plus hourly rates, parking and ULEZ.',
    title: 'How much do removals cost in London? ({YEAR} prices)',
    description: 'Removal prices in London and Croydon by home size: man and van, 1 to 4-bed moves and packing, plus hourly rates, parking permits, ULEZ and how to keep the cost down.',
    date: '2026-12-06',
    trade: 'removals',
    image: { eyebrow: 'Prices · London', icons: ['removals', 'tag', 'pin'], alt: 'Fixmet guide: removal prices in London' },
    body: (h) => `
<p>Two movers and a van in London cost about <strong>£57 to £102 an hour</strong>, usually with a two-hour minimum. A full move costs from a few hundred pounds for a one-bed flat to well over £1,000 for a four-bed house. With Fixmet, you add photos and a list of what's moving and see one price in the app before you book.</p>
<h2>Removal prices in London, by home size</h2>
${h.prices('removals', 'london', ['few-items', 'move-1bed', 'move-2bed', 'move-3bed', 'move-4bed', 'packing'])}
<p>Saturday and Sunday moves cost ${h.t.removalsWeekend - 100}% more, and nights and bank holidays ${h.t.plannedNight - 100}% more. Weekday evenings are the normal price. Croydon uses the same prices as the rest of London.</p>
<h2>What's included, and what isn't</h2>
<p>A removal price usually covers loading, transport, unloading into the right rooms, blankets and straps, and basic goods-in-transit cover. Packing and boxes, taking furniture apart, storage and parking permits are extra.</p>
<h2>What makes a London move cost more?</h2>
<ul>
<li><strong>Stairs and lifts.</strong> On a London move, the distance from the door to the van can matter more than the distance between homes. Several flights with no lift, or a long walk to the van, slows every load.</li>
<li><strong>Parking.</strong> Each borough has its own rules for suspending a parking bay. Book it as soon as you know your date. The permit cost isn't included.</li>
<li><strong>Congestion Charge and ULEZ.</strong> These can be added at cost, depending on the van and the route.</li>
<li><strong>Heavy items.</strong> Pianos, safes and large wardrobes need more people or equipment.</li>
<li><strong>Date.</strong> Weekends, bank holidays and the end of the month are the busiest times.</li>
</ul>
<h2>How to keep the cost down</h2>
<ul>
<li>Give the floor and lift details for both addresses, and book the lift or loading bay at each building.</li>
<li>Measure your largest item and the narrowest doorway or turn on the stairs.</li>
<li>In a house, list what's in the loft, garage and shed. They can fill a lot of the van.</li>
<li>Move on a weekday if you can.</li>
</ul>
<p>Book <a href="/removals/london/">removals in London</a> or <a href="/removals/croydon/">removals in Croydon</a>. Moving out of a rental? See our <a href="/blog/end-of-tenancy-cleaning-checklist/">end of tenancy cleaning checklist</a>.</p>`,
    faqs: [
      ['How much does a man and van cost in London?', 'About £57 to £102 an hour for two movers and a van, usually with a two-hour minimum. A short job for a few items is typically about {job:removals/few-items/london}.'],
      ['How much does a 2-bed move cost in London?', 'Typically about {job:removals/move-2bed/london}, depending on stairs, distance, parking and how much you have.'],
      ['Is packing included?', 'No. Packing is a separate service, and boxes are extra.'],
      ['Do I need a parking permit for the removal van?', 'Often, yes. Each borough has its own process for suspending a bay. The permit isn’t included in the price.'],
    ],
  },
  {
    slug: 'emergency-plumber-vs-booking-ahead',
    cardPhoto: 'ai-plumber-sink',
    seoTitle: 'Emergency plumber or book ahead? The real price gap',
    title: 'Emergency plumber or book ahead? What the price difference really is',
    description: 'How much more an emergency plumber costs in London and Cardiff, day and night, why the extras don\'t stack with Fixmet, and when a leak can safely wait.',
    date: '2026-12-01',
    trade: 'plumber',
    image: { eyebrow: 'Prices · Emergency', icons: ['plumber', 'bolt', 'clock'], alt: 'Fixmet guide: emergency plumber or book ahead' },
    body: (h) => `
<p>An emergency plumber usually costs more because of two things: <strong>getting someone now</strong> and <strong>the time of day</strong>. With Fixmet, an instant job adds ${h.instantIn('plumbing', 'london') - 100}% in London and ${h.instantIn('plumbing', 'cardiff') - 100}% in Cardiff, while evenings, Sundays and nights carry their own higher rate. If the problem can safely wait a few hours, booking ahead saves money.</p>
${h.uplifts()}
<h2>The same job, three ways</h2>
${h.emergencyTable('plumber', ['fix-leak', 'unblock-drain', 'burst-pipe'], ['london', 'cardiff'])}
<p>Out of hours, the extras don't stack: you pay whichever is higher, the instant charge or the time-of-day rate, so an instant job at night costs the same as booking a night slot. You see the exact price in the app before anyone is sent. Many plumbing jobs cost about the same in both cities, and some cost less in Cardiff.</p>
<h2>When is it a real emergency?</h2>
<p>Call someone now if:</p>
<ul>
<li>water is coming through a ceiling or near electrics</li>
<li>a pipe has burst and you can't stop it at the stopcock</li>
<li>your only toilet is blocked and overflowing</li>
<li>you have no water at all and your neighbours do</li>
</ul>
<p>It can usually wait for a booked slot if:</p>
<ul>
<li>a tap drips, or a toilet keeps running (turn off its isolating valve)</li>
<li>a sink drains slowly</li>
<li>you have a small, steady drip you can catch in a bowl</li>
</ul>
<h2>How to stop a leak getting worse while you wait</h2>
${h.stopSteps()}
<p>More detail in our <a href="/blog/burst-pipe-what-to-do/">burst pipe guide</a>.</p>
<h2>Avoiding emergency price shocks</h2>
<p>Some firms quote a low "from" price and add call-out, parking and per-hour charges later. Ask for a fixed price before anyone comes, and only pay when the job is done.</p>
<p>Book an <a href="/emergency-plumber/london/">emergency plumber in London</a> or <a href="/emergency-plumber/cardiff/">in Cardiff</a>, or <a href="/plumber/london/">book a plumber for a time</a>.</p>`,
    faqs: [
      ['How much does an emergency plumber cost in London?', 'With Fixmet, an instant daytime job like a blocked toilet or a burst pipe typically costs about {instant:plumber/unblock-drain/london} to {instant:plumber/burst-pipe/london}, plus parts. At night the night rate applies instead, about 75% more than the daytime booked price.'],
      ['Is there a call-out fee on top?', 'No. With Fixmet the call-out is already inside the fixed price you see.'],
      ['Can I book a plumber for later today instead?', 'Yes, if one is free. Booking a time from 2 hours ahead avoids the 5% instant charge.'],
      ['Do you fix boilers?', 'No. Gas and boiler work needs a Gas Safe registered engineer.'],
    ],
  },
  {
    slug: 'landlord-checklist-between-tenants',
    cardPhoto: 'ai-tenancy-clean',
    seoDescription: 'What landlords in England and Wales must fix, clean and certify between tenants: gas, EICR, alarms, EPC, Rent Smart Wales and typical costs.',
    title: 'Landlord\'s checklist between tenants (England and Wales)',
    description: 'What landlords in England and Wales need to fix, clean and certify between tenants: gas, EICR, alarms, EPC, Rent Smart Wales, paperwork, and typical costs in London and Cardiff.',
    date: '2026-12-01',
    trade: 'cleaner',
    image: { eyebrow: 'Landlords · Checklist', icons: ['check', 'electrician', 'cleaner'], alt: 'Fixmet guide: landlord checklist between tenants' },
    body: (h) => `
<p>The weeks between tenants are the best time to fix, clean and certify a rental, while the home is empty. Use this checklist to stay legal, re-let faster and avoid call-outs once the new tenant moves in. Rules differ between England and Wales; check GOV.UK or GOV.WALES for the current position.</p>
<h2>Safety certificates (legal)</h2>
<ul>
<li><strong>Gas safety (England and Wales):</strong> a Gas Safe registered engineer must check gas appliances and flues every 12 months, and tenants get a copy. Fixmet doesn't do gas work; use a Gas Safe engineer.</li>
<li><strong>Electrics (EICR):</strong> at least every 5 years in England and Wales, with a copy to tenants. See our <a href="/blog/eicr-landlords-guide/">EICR guide</a>.</li>
<li><strong>Energy Performance Certificate:</strong> must be valid, and the home must be rated E or better to be let, unless it is registered as exempt.</li>
</ul>
${h.rulesSplit()}
<h2>Repairs and maintenance</h2>
<ul>
<li>Fix dripping taps, running toilets and slow drains</li>
<li>Reseal baths and showers; treat mould</li>
<li>Test every socket and light; replace dead bulbs</li>
<li>Ease sticking doors and windows; check locks work</li>
<li>Clear gutters before winter</li>
<li>Touch up paint on scuffed walls and woodwork</li>
</ul>
<h2>Cleaning</h2>
<p>A professional end of tenancy clean gives the next tenant a good start and a clear standard for the check-in inventory. See our <a href="/blog/end-of-tenancy-cleaning-checklist/">cleaning checklist</a>.</p>
<h2>Paperwork</h2>
<ul>
<li>Update the inventory with dated photos of every room</li>
<li>Change or re-key locks if keys weren't all returned</li>
<li>Protect the new tenant's deposit in a government-backed scheme and give them the prescribed information</li>
<li><strong>England:</strong> give the new tenant the gas certificate, EICR, EPC and the How to Rent guide, with an assured shorthold tenancy agreement</li>
<li><strong>Wales:</strong> make sure you are registered with Rent Smart Wales (and licensed, or using a licensed agent, if you let and manage the home yourself), and give the contract-holder a written occupation contract along with the gas certificate, EICR and EPC</li>
</ul>
${h.checklist('Between-tenants checklist', ['Gas safety check booked (Gas Safe engineer)', 'EICR in date (under 5 years)', 'Smoke and CO alarms fitted and tested', 'EPC valid and rated E or better', 'Leaks, drains and toilets fixed', 'Sockets, lights and locks checked', 'End of tenancy clean done', 'Inventory updated with dated photos', 'Deposit protected; prescribed information sent', 'England: How to Rent guide given', 'Wales: Rent Smart Wales registration in date; occupation contract given'])}
<h2>Typical costs between tenants</h2>
${h.compare([['cleaner', 'eot-2bed'], ['electrician', 'eicr'], ['plumber', 'toilet-repair'], ['handyman', 'reseal'], ['handyman', 'lock-change'], ['handyman', 'half-day']])}
<h2>Using Fixmet between tenants</h2>
<p>Landlords and agents book the cleaner, electrician, plumber and handyman in one app, each at a fixed price agreed before the work. Any change needs your approval. You can download or email a receipt for every job, useful for your accounts and as evidence if a deposit is disputed.</p>
<p>Book <a href="/cleaner/london/end-of-tenancy-cleaning/">end of tenancy cleaning</a>, an <a href="/electrician/london/eicr/">EICR</a>, a <a href="/handyman/london/">handyman</a> or a <a href="/plumber/london/">plumber</a>.</p>`,
    faqs: [
      ['How often does a landlord need an EICR?', 'At least every 5 years in England and Wales, and a copy goes to the tenant.'],
      ['Do smoke alarms have to be mains-wired?', 'In Wales, yes: mains-powered and interlinked on every storey. In England, battery alarms are allowed as long as there is one on every storey used as living space.'],
      ['What EPC rating does a rental need?', 'E or better, unless the property is registered as exempt.'],
      ['Do I need to register as a landlord?', 'In Wales, yes, with Rent Smart Wales. England has no national register, but some councils run selective licensing schemes; check with your council.'],
    ],
  },
  {
    slug: 'checkatrade-alternatives',
    cardPhoto: 'handyman-toolbox',
    seoTitle: 'Checkatrade alternatives: 8 UK options compared',
    seoDescription: 'Eight alternatives to Checkatrade in the UK: how each one works, what it costs you, what it checks, and which suits a small repair or a big project.',
    title: 'Checkatrade alternatives: 8 ways to find a tradesperson in the UK',
    description: 'How Fixmet, TrustATrader, MyBuilder, MyJobQuote, Bark, Which? Trusted Traders, Taskrabbit and Airtasker work, what they cost you, and which one suits your job.',
    date: '2027-01-01',
    // General guide: no trade, so it shows under every trade filter.
    trade: null,
    image: { eyebrow: 'Guide · Hiring', icons: ['search', 'check', 'star'], alt: 'Fixmet guide: Checkatrade alternatives in the UK' },
    body: (h) => `
<p><strong>The main alternatives to Checkatrade in the UK are TrustATrader, MyBuilder, MyJobQuote, Bark, Which? Trusted Traders, Taskrabbit, Airtasker and Fixmet.</strong> They work in different ways. Use a directory or a quote site for a big project, and an app that shows a price before you book for a small repair.</p>
<p>Fixmet is our own app, so we have an interest here. We've listed what each service does best, including where the others suit you better than we do. The details come from each company's own website, checked in December 2026 and January 2027.</p>
<h2>The 8 alternatives at a glance</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">Checkatrade alternatives compared</caption><thead><tr><th scope="col">Service</th><th scope="col">How it works, and what it suits</th></tr></thead><tbody>
<tr><td><a href="#fixmet">Fixmet</a> (our app)</td><td>You send photos, see a price and book. Suits small repairs in our live cities.</td></tr>
<tr><td><a href="#directories">TrustATrader</a></td><td>You search a directory and contact traders. Suits choosing a local firm yourself.</td></tr>
<tr><td><a href="#directories">Which? Trusted Traders</a></td><td>You search traders that Which? has assessed. Suits bigger jobs where background checks matter most.</td></tr>
<tr><td><a href="#quotes">MyBuilder</a></td><td>You post a job and choose who gets your details. Suits comparing quotes.</td></tr>
<tr><td><a href="#quotes">MyJobQuote</a></td><td>You post a job and get up to 3 quotes. Suits comparing a few quotes quickly.</td></tr>
<tr><td><a href="#quotes">Bark</a></td><td>You post a request and professionals contact you. Suits less common services.</td></tr>
<tr><td><a href="#tasks">Taskrabbit</a></td><td>You pick a person by hourly rate. Suits furniture assembly and odd jobs.</td></tr>
<tr><td><a href="#tasks">Airtasker</a></td><td>You set a budget and people make offers. Suits one-off tasks on a budget.</td></tr>
</tbody></table></div>
<h2 id="fixmet">Fixmet: a price from your photos before you book</h2>
${h.appCard('plumber', 'london')}
<p>With Fixmet you don't collect quotes. You add a few photos and a short description, and the app shows a price in about a minute. Most jobs have a fixed price. Roofing and building prices are guides, confirmed on site. Your card is held when you book and charged when the work is finished, and any change on the day needs your approval. If the work isn't right, tell us within 7 days and we'll send someone back to fix it or refund you.</p>
<p>We check each contractor's documents, and you see their rating and any reviews before they arrive.</p>
<p>These are typical handyman prices in London and Croydon:</p>
${h.prices('handyman', 'london', ['tv-mount', 'flat-pack', 'shelves-few'])}
<p><strong>Where it falls short:</strong> Fixmet is new, so there are far fewer reviews than on the older sites. We take bookings in a growing number of UK cities, not the whole country, and some cities don't have every trade yet. <a href="/areas/">Check your area</a> first. We don't do gas or boiler work. If you want to meet several firms before you choose, such as for an extension, use one of the services below.</p>
<h2 id="directories">TrustATrader and Which? Trusted Traders: pick from a directory</h2>
<p>These are the closest to Checkatrade. You search by trade and place, read reviews and contact the firms you like. You agree the price with them.</p>
<ul>
<li><strong><a href="https://www.trustatrader.com/" rel="noopener">TrustATrader</a></strong> says it checks traders' qualifications, references and experience before they join. Its free guarantee covers up to £1,000 a claim, but you must register the job on or before the day it starts, and some trades and rented-out homes aren't covered.</li>
<li><strong><a href="https://trustedtraders.which.co.uk/" rel="noopener">Which? Trusted Traders</a></strong> is free for everyone to search. Its assessment includes a credit check, contact with recent customers and an interview, and it checks for up-to-date insurance. You can use an independent dispute service if a complaint can't be settled.</li>
</ul>
<h2 id="quotes">MyBuilder, MyJobQuote and Bark: post a job and compare quotes</h2>
<p>You describe the job once and tradespeople come to you. Posting is free on all three. This suits bigger or unusual jobs, where prices vary and it's worth comparing.</p>
<ul>
<li><strong><a href="https://www.mybuilder.com/" rel="noopener">MyBuilder</a></strong> shares your contact details only with the tradespeople you choose. They pay a fee each time. It checks their identity, and its terms tell customers to check insurance and qualifications themselves.</li>
<li><strong><a href="https://www.myjobquote.co.uk/" rel="noopener">MyJobQuote</a></strong> puts you in touch with up to 3 local tradespeople.</li>
<li><strong><a href="https://www.bark.com/en/gb/" rel="noopener">Bark</a></strong> covers far more than home repairs. Professionals pay to see your details and then contact you, so be ready for calls and messages.</li>
</ul>
<h2 id="tasks">Taskrabbit and Airtasker: book a person for a task</h2>
<ul>
<li><strong><a href="https://www.taskrabbit.co.uk/" rel="noopener">Taskrabbit</a></strong> shows each person's hourly rate with its service fee included. It says UK Taskers pass an identity check and a criminal record check. The final cost depends on how long the job takes.</li>
<li><strong><a href="https://www.airtasker.com/uk/" rel="noopener">Airtasker</a></strong> lets you post a task with your budget and compare offers. Your payment is held until the task is done.</li>
</ul>
<h2>What about Rated People?</h2>
<p>It's no longer a separate choice. Checkatrade Group <a href="https://www.lewissilkin.com/news/2026/09/24/we-have-advised-checkatrade-group-on-its-acquisition-of-selected-assets-from-rated-people" rel="noopener">bought parts of Rated People</a> in September 2026.</p>
<h2>When Checkatrade is the better choice</h2>
<p>Checkatrade has many more members and reviews than most of these services, covers the whole UK and includes trades that we don't, such as gas engineers. It says members pass up to 12 checks, and it guarantees work booked through it for up to £1,000, with conditions. It also has an instant-price service, Checkatrade Express. If you live outside our cities or need a boiler repaired, start there or with the <a href="https://www.gassaferegister.co.uk/" rel="noopener">Gas Safe Register</a>.</p>
<h2>How to choose</h2>
<ul>
<li><strong>A small repair, such as a leak, a socket or a TV to mount:</strong> use a service that shows the price before you book.</li>
<li><strong>A big project, such as a bathroom, roof or extension:</strong> get at least three written quotes from a directory or quote site.</li>
<li><strong>Gas or boiler work:</strong> only use an engineer on the Gas Safe Register.</li>
<li><strong>Work that must be certified, such as a new fuse box:</strong> check that the electrician is registered with a scheme such as NICEIC or NAPIT.</li>
</ul>
<p>Whichever you use, read what its checks and guarantee really cover, ask to see insurance, and don't pay for the whole job upfront. Our guide to <a href="/blog/how-to-choose-a-tradesperson/">choosing a trustworthy tradesperson</a> has the full list.</p>
<p>Want to try Fixmet? See prices for <a href="/plumber/">plumbers</a>, <a href="/electrician/">electricians</a>, <a href="/handyman/">handymen</a> or <a href="/services/">all services</a>.</p>`,
    faqs: [
      ['What is the best alternative to Checkatrade?', 'It depends on the job. For a small repair in a city that Fixmet covers, Fixmet shows a price from your photos before you book. To choose from a directory, try TrustATrader or Which? Trusted Traders. To compare quotes for a bigger job, try MyBuilder or MyJobQuote.'],
      ['Is there an app like Checkatrade that gives a fixed price?', 'Yes. Fixmet shows a fixed price from photos for most small jobs in its live cities, and charges your card when the work is finished. Roofing and building prices are guides. Checkatrade also has its own instant-price service, Checkatrade Express.'],
      ['Which Checkatrade alternatives are free for homeowners?', 'Searching TrustATrader and Which? Trusted Traders is free, and so is posting a job on MyBuilder, MyJobQuote, Bark or Airtasker. Fixmet has no booking fee: you pay the price shown for the job. Taskrabbit includes its service fee in the hourly rate you see.'],
      ['Is Rated People still separate from Checkatrade?', 'No. Checkatrade Group bought parts of Rated People in September 2026.'],
    ],
  },
  {
    slug: 'how-to-choose-a-tradesperson',
    cardPhoto: 'carpenter-door',
    title: 'How to choose a trustworthy tradesperson',
    description: 'How to find a good plumber, electrician or cleaner: what to check before you book, the warning signs of a rogue trader, and how to pay safely.',
    date: '2026-12-01',
    // General guide: no trade, so it shows under every trade filter.
    trade: null,
    image: { eyebrow: 'Guide · Hiring', icons: ['shield', 'id', 'star'], alt: 'Fixmet guide: how to choose a trustworthy tradesperson' },
    body: (h) => `
<p>Whether you need a good plumber for a leak, an electrician for a new socket or a cleaner at the end of a tenancy, a trustworthy tradesperson is easy to check before they arrive: they can show who they are, that they are insured, what past customers say, and a clear price. Here is what to check, and the warning signs of a rogue trader.</p>
<h2>Before you book</h2>
<ol>
<li><strong>ID and a real business.</strong> A name, a working phone number and, for a company, a registered company number you can look up on Companies House.</li>
<li><strong>Insurance.</strong> Public liability insurance covers damage to your home. Ask to see it.</li>
<li><strong>Reviews.</strong> Recent reviews from real customers, ideally for the same kind of job.</li>
<li><strong>The right registration for the job.</strong> Gas or boiler work: the engineer must be on the <a href="https://www.gassaferegister.co.uk/" rel="noopener">Gas Safe Register</a>; it's the law. Electrical work that needs certifying (new circuits, fuse boxes, bathrooms): an electrician registered with a scheme such as NICEIC or NAPIT can self-certify it.</li>
<li><strong>A clear price in writing.</strong> A fixed price, or a quote that says what's included and what could change it.</li>
</ol>
<h2>Warning signs</h2>
<ul>
<li>They knock on your door saying they've "noticed a problem" with your roof or drains</li>
<li>They want cash, or full payment before they start</li>
<li>The price is only a vague "from", or changes once they're inside</li>
<li>They pressure you to decide today</li>
<li>No address, no company details, no paperwork at the end</li>
</ul>
<p>If you think you've been targeted by a rogue trader, contact the Citizens Advice consumer helpline, which passes reports to Trading Standards.</p>
<h2>Paying safely</h2>
<ul>
<li>Don't pay for the whole job upfront. For small jobs, pay when they're done; for bigger ones, agree stage payments tied to finished work.</li>
<li>Pay by card where you can. Paying by credit card for a job costing over £100 (up to £30,000) gives you extra protection under Section 75 of the Consumer Credit Act: the card company can be jointly liable if the work isn't done properly. Debit cards may be covered by chargeback instead.</li>
<li>Get a receipt, and any certificate (gas, electrical) the work needs.</li>
</ul>
<h2>What you can see in the Fixmet app</h2>
${h.appCard('plumber', 'london')}
<p>We check each contractor's documents, and in the Fixmet app you can see their rating and any reviews before they arrive. You can still ask about insurance, and any registration or certificates the job needs. You get a price from a few photos or a short description first. Most jobs have a fixed price; roofing and building prices are guides, confirmed on site. Any change on the day needs your approval, your card is only held when you book, and it's charged when the work is finished. If the work isn't right, tell us within 7 days and we'll send someone back to fix it or refund you (see the Fixmet guarantee in our <a href="/terms/">terms</a>).</p>
<p>Find <a href="/plumber/">plumbers</a>, <a href="/electrician/">electricians</a>, <a href="/handyman/">handymen</a> or <a href="/services/">all services</a>. Comparing websites and apps? See our guide to <a href="/blog/checkatrade-alternatives/">Checkatrade alternatives</a>.</p>`,
    faqs: [
      ['How do I find a good plumber near me?', 'Check ID, insurance and recent reviews, and get a fixed price in writing before they start. For boilers or gas, they must be on the Gas Safe Register.'],
      ['Should I pay a tradesperson upfront?', 'Not for the whole job. Pay small jobs when they are done, and big ones in stages as work is finished.'],
      ['How can I check an electrician is qualified?', 'Ask whether they are registered with a scheme such as NICEIC or NAPIT, which lets them certify notifiable work, and ask for the certificate when they finish.'],
      ['What should I do if a trader pressures me?', 'Do not agree on the doorstep. Contact the Citizens Advice consumer helpline, which passes reports to Trading Standards.'],
    ],
  },
  {
    slug: 'blocked-gutters-signs-and-risks',
    cardPhoto: 'gutter-overflowing',
    seoTitle: 'Blocked gutters: signs, risks and how often to clean',
    seoDescription: 'How to tell your gutters are blocked, what happens if you leave them, how often to clean them, and when a ladder job is safe to do yourself.',
    title: 'Blocked gutters: the signs, the risks and how often to clean them',
    description: 'How to tell your gutters are blocked, what happens if you leave them, how often to clean them, when a ladder job is safe to do yourself, and when it is really a repair.',
    date: '2026-12-05',
    trade: 'gutter-cleaning',
    image: { eyebrow: 'Guide · Gutters', icons: ['gutter-cleaning', 'clock', 'shield'], alt: 'Fixmet guide: blocked gutters, the signs and the risks' },
    body: (h) => `
<p>If water spills over the edge of your gutter when it rains, or you see damp patches on an outside wall, <strong>your gutters are probably blocked</strong>. Most homes need them cleared once or twice a year, more often under trees. Left alone, a blocked gutter can cause damp inside, rot the woodwork behind it and pull the gutter loose. Here's how to spot it, what to do and when to call someone.</p>
${h.gutterFlow()}
<h2>Signs your gutters are blocked</h2>
<ul>
<li><strong>Water pours over the edge</strong> in rain instead of running to the downpipe. Watch from inside during a heavy shower.</li>
<li><strong>Damp patches or green streaks</strong> on the outside wall below the gutter, or damp on the inside of that wall.</li>
<li><strong>Plants, moss or grass</strong> growing out of the gutter.</li>
<li><strong>A sagging or dipping gutter</strong>, or brackets pulling away from the fascia board.</li>
<li><strong>Dripping at the joints</strong>, even after the rain stops.</li>
<li><strong>Nothing coming out of the downpipe</strong> in heavy rain, or water bubbling up from the drain at the bottom.</li>
</ul>
${h.photo('gutter-overflowing', 'Rainwater pouring over the edge of a gutter instead of running to the downpipe', 'Water pouring over the edge in rain is the most common sign of a blocked gutter or outlet.')}
<h2>What happens if you leave it?</h2>
<ul>
<li><strong>Damp inside.</strong> Water running down the wall soaks into brick and mortar, and can show up as damp patches, peeling paint or mould on the inside.</li>
<li><strong>Rotten fascias and soffits.</strong> Standing water rots the timber boards the gutter is fixed to. Once they go soft, the gutter has nothing firm to hold on to.</li>
<li><strong>A heavier gutter.</strong> Wet leaves and silt are heavy. Over time they bend the gutter, open the joints and break brackets.</li>
<li><strong>Ice in winter.</strong> Trapped water freezes and expands, which can split joints and cast-iron sections.</li>
<li><strong>Problems at ground level.</strong> Water spilling over the same spot can wash out paths, soak the base of the wall and, in time, affect foundations.</li>
</ul>
${h.photo('gutter-icicle', 'An icicle hanging from the end of a downpipe in winter', 'In winter, water that can’t drain freezes. Ice in gutters and downpipes can split joints and crack cast iron.')}
<h2>How often should gutters be cleaned?</h2>
<p>For most UK homes, <strong>once a year in late autumn</strong>, after the leaves have fallen, is enough. Clean them <strong>twice a year</strong> (late autumn and spring) if you have trees nearby, and more often if you are right under large trees or pines. Moss from the roof also washes into gutters, so homes with mossy tiles need more frequent clearing.</p>
<p>Landlords: clearing gutters before winter is a good job to do between tenants. See our <a href="/blog/landlord-checklist-between-tenants/">landlord's checklist</a>.</p>
<h2>Is it safe to clean gutters yourself?</h2>
<p>Falls from ladders are one of the most common causes of serious injuries at home. The Health and Safety Executive's advice for ladder work comes down to a few simple rules, and they apply at home too:</p>
<ul>
<li><strong>Only do it from the ground or a ladder at single-storey height</strong>, such as a garage, porch or bungalow. For a two-storey house or higher, use a pro with the right access kit (a gutter vacuum with long poles, or a properly set-up tower or ladder).</li>
<li><strong>Use the 1 in 4 rule</strong>: one unit out from the wall for every four units up, on firm, level ground. Get someone to foot the ladder.</li>
<li><strong>Keep three points of contact</strong> and don't lean out. Move the ladder instead.</li>
<li><strong>Never climb in wind, rain or frost</strong>, and never stand on a conservatory or flat roof that isn't built for it.</li>
<li><strong>Wear gloves</strong>. Gutters hide sharp edges, broken glass and bird droppings.</li>
</ul>
<p>From the ground, you can still check a lot: watch the gutters in rain, look along them with binoculars, and check the bottom of each downpipe for leaves.</p>
<h2>Cleaning or repair?</h2>
<p>A gutter that overflows only in heavy rain and drips nowhere else usually just needs cleaning. It's more likely to be a repair if:</p>
<ul>
<li>a joint keeps dripping after the gutter has been cleared (see <a href="/blog/gutter-leaking-at-the-joint/">why gutters leak at the joint</a>)</li>
<li>the gutter sags or sits away from the wall, or water collects in a dip</li>
<li>a section is cracked or split (common on old cast iron)</li>
<li>a downpipe is cracked, loose or blocked lower down</li>
<li>the fascia board behind feels soft or looks rotten</li>
</ul>
<p>A gutter cleaner can usually spot these while they are up there. With Fixmet, any extra work needs your approval before it goes ahead. See <a href="/gutter-cleaning/london/#gutter-repair">gutter repair in London</a>, <a href="/gutter-cleaning/croydon/#gutter-repair">in Croydon</a> or <a href="/gutter-cleaning/cardiff/#gutter-repair">in Cardiff</a>.</p>
${h.photo('ai-gutter-terrace', 'Clearing wet leaves from the gutter of a brick terraced house', 'Wet leaves and moss sit at the outlets, where they stop water reaching the downpipe.')}
<h2>What a gutter cleaner does</h2>
<ol>
<li>Clears leaves, moss and silt from every run of gutter, by hand or with a gutter vacuum.</li>
<li>Flushes the gutter with water to check it runs to the downpipe.</li>
<li>Checks the downpipes run freely, and clears blockages they can reach.</li>
<li>Looks for leaking joints, sagging sections and damaged brackets, and tells you what they find.</li>
<li>Takes the waste away or bags it for you.</li>
</ol>
<p>Ask for before and after photos. They show the job was done, and you can see the gutters without getting on a ladder.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, gutter cleaning typically costs:</p>
${h.prices('gutter-cleaning', 'london', ['clean-terrace', 'clean-semi', 'clean-detached', 'gutter-joint'])}
<p>For Cardiff prices and to book, see <a href="/gutter-cleaning/london/">gutter cleaning in London</a>, <a href="/gutter-cleaning/croydon/">in Croydon</a> or <a href="/gutter-cleaning/cardiff/">in Cardiff</a>. Not sure who to use? Read <a href="/blog/how-to-choose-a-tradesperson/">how to choose a trustworthy tradesperson</a>.</p>`,
    faqs: [
      ['How do I know if my gutters are blocked?', 'Water spilling over the edge in rain, damp patches or green streaks on the wall below, plants growing out of the gutter, or a gutter that sags. Watching the gutters during a heavy shower is the easiest check.'],
      ['How often should gutters be cleaned in the UK?', 'Once a year in late autumn for most homes, and twice a year (autumn and spring) if there are trees nearby.'],
      ['Can blocked gutters cause damp inside?', 'Yes. Water spilling down an outside wall can soak through to the inside, showing as damp patches, peeling paint or mould.'],
      ['Is it safe to clean my own gutters?', 'Only from the ground or a ladder at single-storey height, on firm ground, with someone footing the ladder. For a two-storey house or higher, use a professional with the right access equipment.'],
      ['Who is responsible for gutters in a rented home?', 'Usually the landlord, as part of keeping the structure and exterior in repair. Tenants should report overflowing or leaking gutters as soon as they notice them.'],
    ],
  },
  {
    slug: 'blocked-drain-who-is-responsible',
    cardPhoto: 'ai-plumber-sink',
    seoTitle: 'Blocked drain? Who is responsible and who to call (UK)',
    seoDescription: 'Work out where a drain blockage sits, when the water company pays in England and Wales, what you can safely try, and when to call a plumber.',
    title: 'Blocked drain? Find where it is, who pays and who to call',
    description: 'How to tell where a drain blockage is, when it is yours or the water company\'s in England and Wales, safe ways to clear it, what to avoid, and who pays in flats and rentals.',
    date: '2027-01-02',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Plumbing', icons: ['plumber', 'search', 'shield'], alt: 'Fixmet guide: blocked drain responsibility and how to clear it' },
    body: (h) => `
<p><strong>Before you pay anyone to clear a blocked drain, check how many drains are affected.</strong> One slow sink or bath usually means a blockage in your own pipework, which is yours to clear. If several drains back up at once, or your neighbours have the same trouble, the blockage may sit in a shared sewer, which is usually the water company's to clear. Here is how to tell where it is, what is safe to try, and who to call.</p>
<h2>Where is the blockage?</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">How to tell where a drain blockage is located</caption><thead><tr><th scope="col">What you notice</th><th scope="col">Where the blockage usually is</th></tr></thead><tbody>
<tr><td>One sink, basin or bath drains slowly</td><td>Usually the trap or waste pipe right under that fixture</td></tr>
<tr><td>Several fixtures are slow, or pipes gurgle when another drains</td><td>Further down the run, often the outside drain</td></tr>
<tr><td>Neighbours have slow drains or backed-up gullies too</td><td>Likely a shared sewer</td></tr>
</tbody></table></div>
<p>Check outside as well as inside. Look at the gully under the kitchen waste pipe and any inspection cover in the garden, without lifting heavy covers on your own. Water pooling around a gully points to an outside blockage. Ask a neighbour next door whether their sinks or toilets are draining slowly too, as that quick check often tells you straight away if the pipe is shared.</p>
<h2>Yours or the water company's?</h2>
<p>In England and Wales, responsibility depends on where the pipe sits and how many homes it serves. A drain that serves only your home, inside your property boundary, belongs to the homeowner. Shared pipes that carry waste from more than one home, and pipes beyond your boundary that connect to the public sewer, are usually the water company's responsibility. Most private shared sewers transferred to water companies in October 2011.</p>
${h.drainMap()}
<p>There are exceptions, such as some private drainage systems, cesspits and septic tanks, so always ask your water company before paying a private contractor. In most of London and Croydon, the water company is Thames Water. In Cardiff, it is Dŵr Cymru Welsh Water. Blocked road gullies in the street are handled by the local council, not the water company.</p>
<h2>What you can safely try</h2>
<p>If the blockage is only on one indoor sink, basin or bath, these simple checks clear many everyday build-ups of soap, hair and grease:</p>
<ol>
<li><strong>Put on rubber gloves.</strong> Drain water carries bacteria, even from a kitchen sink.</li>
<li><strong>Use a plunger properly.</strong> Cover the overflow opening with a damp cloth so air cannot escape, hold the plunger firmly over the plughole, and pump steadily.</li>
<li><strong>Flush grease with hot tap water.</strong> Pour hot, not boiling, water with a squirt of washing-up liquid down a slow kitchen sink. Boiling water can soften plastic joints and crack ceramic basins.</li>
<li><strong>Clean the trap under the sink.</strong> Put a bucket underneath, unscrew the curved U-bend or bottle trap by hand, rinse out hair and food scraps, and refit the rubber seals carefully before testing for drips. Skip this step if anyone has poured drain cleaner down the sink.</li>
</ol>
${h.photo('ai-plumber-sink', 'Gloved hands working on the waste pipe trap under a kitchen sink', 'A slow single sink is often cleared by emptying and rinsing the trap directly underneath it.')}
<h2>What not to do</h2>
<ul>
<li><strong>Do not mix drain cleaners.</strong> Combining different chemical cleaners can produce dangerous fumes and heat.</li>
<li><strong>Do not pour chemical cleaner into a fully blocked toilet.</strong> It sits in the pan, rarely shifts wipes, and can splash back when a plunger is used.</li>
<li><strong>Tell any plumber if you used a chemical cleaner.</strong> They need to know what is sitting in the pipe before opening a trap or rodding it.</li>
<li><strong>Do not keep flushing</strong> a blocked toilet or running taps into a blocked sink.</li>
<li><strong>Do not lift heavy manhole covers alone</strong>, and never climb into an inspection chamber or drain.</li>
</ul>
<p>Once the drain runs freely again, prevention is simple: keep wet wipes, cooking fat, oils and cotton buds out of sinks and toilets, and use a mesh strainer in the kitchen sink.</p>
<h2>Stop and call a plumber if</h2>
<ul>
<li>plunging and cleaning the trap do not clear it</li>
<li>water backs up into a shower tray, bath or downstairs sink when you flush or run the washing machine</li>
<li>sewage is coming up indoors: stop using all water, keep children and pets away from the area, and call your water company first if it could be a shared sewer</li>
<li>your only toilet is blocked and overflowing</li>
</ul>
<p>If the problem is just the toilet, read our guide to a <a href="/blog/toilet-running-leaking-or-blocked/">running, leaking or blocked toilet</a>. Not sure whether to call someone straight away or book a daytime slot? See <a href="/blog/emergency-plumber-vs-booking-ahead/">emergency plumber versus booking ahead</a>.</p>
<h2>Flats and converted houses</h2>
<p>In a block of flats or a house split into flats, several homes usually share a vertical soil stack and underground drain run. Blockages in a shared stack or communal drain are normally the freeholder's or managing agent's job, while the short waste pipe inside your own flat is usually yours. Check your lease and report a shared blockage to the managing agent before booking anyone yourself.</p>
<h2>Tenant or landlord: who pays?</h2>
<ul>
<li><strong>Landlords</strong> in England and Wales are usually responsible for keeping drains, gutters and pipes in working repair.</li>
<li><strong>Tenants</strong> may have to pay for clearing a blockage if they caused it through misuse, such as flushing wipes or pouring cooking fat down the sink.</li>
<li><strong>Report it early:</strong> tell your landlord or letting agent in writing with clear photos, especially if water is backing up or an outside gully is overflowing.</li>
</ul>
<h2>What a plumber does</h2>
<p>A plumber will first confirm whether the blockage is inside your boundary and clear it using heavy-duty plungers, a drain auger (snake) or drain rods. Once water flows away freely, they flush the line to check the run is clear. If the same drain keeps blocking, they may suggest a CCTV camera survey to look for tree roots, heavy scale or a cracked pipe. Having photos of the affected gully or sink helps them bring the right kit.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, typical prices for clearing indoor and outside blockages are:</p>
${h.prices('plumber', 'london', ['unblock-drain', 'external-drain'])}
<p>To book a local plumber, see <a href="/plumber/london/blocked-drain/">blocked drain clearing in London</a>, <a href="/plumber/cardiff/blocked-drain/">blocked drains in Cardiff</a> or <a href="/plumber/croydon/">plumbers in Croydon</a>. If dirty water is backing up inside right now, see <a href="/emergency-plumber/london/">emergency plumbers in London</a>.</p>`,
    faqs: [
      ['Who pays for a blocked shared drain in England and Wales?', 'Usually the water company, because most shared drains and sewers transferred to them in October 2011. There are exceptions for some private systems, so check with your water company before paying a contractor.'],
      ['Who clears a blocked drain in the road?', 'Road gullies along the kerb are normally the local council\'s responsibility. Report them through your council website rather than booking a private plumber.'],
      ['Can I use chemical drain cleaner before calling a plumber?', 'It is better not to, especially on a fully blocked toilet or standing water. Never mix cleaners, and if you have already put chemicals down the drain, always tell the plumber before they start.'],
      ['Who pays for a blocked drain in a rented home?', 'Landlords in England and Wales normally keep drains and pipes in repair, though a tenant may have to pay if they caused the blockage with items such as wet wipes or fat. Report it in writing with photos.'],
      ['How much does it cost to unblock a drain in London?', 'Clearing a blocked indoor sink, bath or toilet is typically about {job:plumber/unblock-drain/london}, and an outside drain is typically about {job:plumber/external-drain/london}.'],
    ],
  },
  {
    slug: 'frozen-pipes-prevent-and-thaw',
    cardPhoto: 'frozen-outdoor-tap',
    seoTitle: 'How to stop pipes freezing, and what to do if one does',
    title: 'How to stop pipes freezing this winter, and what to do if one does',
    description: 'Which pipes freeze first, simple ways to stop it, how to thaw a frozen pipe safely, what to do if it bursts, and who is responsible if you rent.',
    date: '2026-12-05',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Winter', icons: ['plumber', 'shield', 'clock'], alt: 'Fixmet guide: how to stop pipes freezing' },
    body: (h) => `
<p>Pipes freeze when the water in them gets cold enough to turn to ice, usually in a loft, garage or outside wall during a cold snap. Ice expands, so a frozen pipe can split, and you often only find the leak when it thaws. <strong>Lagging exposed pipes, covering outside taps and keeping some heat on</strong> stops most freezes. If a pipe does freeze, thaw it slowly. If it bursts, turn off the water at the stopcock first.</p>
<h2>Why pipes freeze</h2>
<p>Water in a pipe freezes when the air around it stays below 0°C for long enough. Pipes in heated rooms rarely freeze. The risk is in cold spaces, in pipes that sit still (no water running through them), and in draughts, which cool a pipe much faster than still air.</p>
<h2>Pipes most at risk</h2>
<ul>
<li><strong>Loft pipes and tanks</strong>, especially above insulation, where no heat reaches them.</li>
<li><strong>Outside taps</strong> and the short pipe that feeds them through the wall.</li>
<li><strong>Pipes in garages, sheds, utility rooms and outbuildings.</strong></li>
<li><strong>Pipes on or in outside walls</strong>, and under floors with air bricks.</li>
<li><strong>The condensate pipe</strong> from a condensing boiler, where it runs outside (see the note on boilers below).</li>
</ul>
${h.photo('frozen-outdoor-tap', 'An outside tap in the snow with water dripping from it', 'Outside taps freeze first. Turn them off from the isolating valve inside and drain them before a cold snap.')}
<h2>How to stop pipes freezing</h2>
<ol>
<li><strong>Lag exposed pipes.</strong> Foam pipe lagging from any DIY shop is cheap and easy to fit. Cover loft, garage and under-floor pipes, and the cold-water tank in the loft (but not underneath it, where heat from the house keeps it warm).</li>
<li><strong>Cover or turn off outside taps.</strong> Fit an insulated tap cover. If the tap has an isolating valve inside, turn it off and open the outside tap to drain it.</li>
<li><strong>Keep some heat on.</strong> In a freeze, leave the heating on low rather than off, even when you're out. If you're away for a few days, set it to come on for a few hours a day, or use the frost setting.</li>
<li><strong>Let warm air reach cold spots.</strong> Open the loft hatch and the doors of cupboards with pipes in them during a cold snap.</li>
<li><strong>Fix drips.</strong> A dripping tap or a running overflow can freeze and block. See a plumber about it before winter.</li>
<li><strong>Know where your stopcock is</strong> and check it turns. You'll need it fast if a pipe bursts.</li>
</ol>
<h2>How to thaw a frozen pipe safely</h2>
<p>If you turn on a tap and get nothing or a trickle in freezing weather, a pipe has probably frozen. Look for the cold section, often in the loft, by an outside wall or near the outside tap. It may feel icy or have frost on it.</p>
<ol>
<li><strong>Turn off the water at the stopcock.</strong> If the pipe has already split, this stops a flood when it thaws.</li>
<li><strong>Open the tap it feeds</strong>, so water can escape as the ice melts.</li>
<li><strong>Warm the pipe slowly</strong>, starting at the tap end and working back. Use a hot-water bottle, towels soaked in hot water, or a hairdryer on a low setting, kept moving.</li>
<li><strong>Check for leaks</strong> as it thaws, then turn the water back on slowly and look again.</li>
</ol>
<p><strong>Never use a blowtorch, heat gun or any open flame.</strong> It's a fire risk, and it can damage joints and plastic pipes. Never pour boiling water straight onto a pipe either. Keep electrical items away from any water, and don't use a hairdryer if you're standing on a wet floor.</p>
<p>If you can't find the frozen section, can't reach it safely, or the pipe is split or bulging, call a plumber.</p>
${h.photo('frozen-drain-outlet', 'A frozen pipe outlet at the bottom of a wall, surrounded by snow', 'Pipes on outside walls and in unheated spaces are most at risk when it stays below freezing.')}
<h2>If a pipe bursts</h2>
<p>Turn off the stopcock first, then make the electrics safe and limit the damage:</p>
${h.stopSteps()}
<p>Our <a href="/blog/burst-pipe-what-to-do/">burst pipe guide</a> goes through it step by step.</p>
<h2>Boilers in a freeze</h2>
<p>If your condensing boiler stops in freezing weather, its outside condensate pipe may be frozen. Fixmet doesn't do gas or boiler work: for any boiler fault, use a Gas Safe registered engineer, or check your boiler maker's advice.</p>
<h2>Who is responsible if you rent?</h2>
<ul>
<li><strong>Landlords</strong> are usually responsible for repairing the pipes, water supply and heating, under the repairing duties in your tenancy (England) or occupation contract (Wales). They should also make sure tenants know where the stopcock is.</li>
<li><strong>Tenants</strong> are expected to take reasonable care, such as keeping some heat on in a freeze and not leaving the home unheated for long periods in winter. Check your agreement.</li>
<li><strong>If a pipe freezes or bursts</strong>, turn the water off and tell your landlord or agent straight away, with photos. Report it in writing too.</li>
<li><strong>In a flat</strong>, a leak from above or from shared pipes may be the freeholder's or managing agent's responsibility. Tell them at once.</li>
</ul>
<h2>Typical repair prices</h2>
<p>In London and Croydon, plumbing repairs after a freeze typically cost:</p>
${h.prices('plumber', 'london', ['fix-leak', 'burst-pipe', 'outside-tap', 'stopcock'])}
<p>For Cardiff prices and to book, see <a href="/plumber/london/leak-repair/">leak repair in London</a> or <a href="/plumber/cardiff/leak-repair/">in Cardiff</a>, <a href="/plumber/croydon/">plumbers in Croydon</a>, or for a leak right now, <a href="/emergency-plumber/london/">emergency plumbers in London</a> or <a href="/emergency-plumber/cardiff/">in Cardiff</a>. See also <a href="/plumber/birmingham/">plumbers in Birmingham</a> or <a href="/plumber/sheffield/">plumbers in Sheffield</a>.</p>`,
    faqs: [
      ['At what temperature can pipes freeze?', 'Pipes can freeze when the air around them stays around 0°C or below for several hours. Pipes in cold, draughty places like lofts, garages and outside walls freeze first.'],
      ['How do I know if a pipe is frozen?', 'A tap gives no water or only a trickle in freezing weather, and a pipe feels icy or has frost on it. Turn off the stopcock before you thaw it.'],
      ['Is it safe to use a hairdryer to thaw a frozen pipe?', 'Yes, on a low setting, kept moving from the tap end backwards, after turning off the stopcock and opening the tap. Keep electrics away from water, do not stand on a wet floor, and never use an open flame.'],
      ['Should I leave the heating on when I am away in winter?', 'Yes. In freezing weather, leave the heating on low, set it to come on for a few hours a day, or use the frost setting. That helps keep pipes warm while you are away.'],
      ['What should I do if a pipe freezes or bursts and I rent?', 'Turn off the water at the stopcock straight away, then report it to your landlord or letting agent in writing with photos. Landlords are usually responsible for repairing the pipes, while tenants should take reasonable care in freezing weather.'],
    ],
  },
  {
    slug: 'electricity-keeps-tripping',
    cardPhoto: 'ai-fuse-box',
    seoTitle: 'Why does my electricity keep tripping? RCDs and fuses',
    seoDescription: 'What it means when your power trips, RCDs versus circuit breakers, a safe way to find the faulty appliance, and when to call an electrician.',
    title: 'Why does my electricity keep tripping? A safe guide to RCDs and fuses',
    description: 'What it means when your power trips, how to tell an RCD from a circuit breaker, a safe step-by-step way to find the faulty appliance, and when to stop and call an electrician.',
    date: '2026-12-05',
    trade: 'electrician',
    image: { eyebrow: 'Guide · Electrics', icons: ['electrician', 'shield', 'check'], alt: 'Fixmet guide: why your electricity keeps tripping' },
    body: (h) => `
<p>When your electricity trips, a safety switch in your fuse box (consumer unit) has cut the power because it detected a fault. That's it doing its job. <strong>Most of the time the cause is a faulty appliance</strong>, and you can find it safely by unplugging everything and switching things back on one at a time. If it won't reset, keeps tripping with nothing plugged in, or you smell burning, stop and call an electrician.</p>
${h.photo('ai-fuse-box', 'A hand resetting a switch on a home fuse box', 'Resetting a tripped switch: push it firmly back up, with dry hands, and only after you’ve unplugged things on that circuit.')}
<h2>What tripping means</h2>
<p>Your consumer unit has two main kinds of safety switch:</p>
<ul>
<li><strong>RCD (residual current device).</strong> A switch, usually marked RCD or with a "T" test button, that protects a group of circuits. It trips when electricity leaks somewhere it shouldn't, for example through water or a damaged cable, which could otherwise give someone a shock.</li>
<li><strong>MCB (miniature circuit breaker).</strong> A smaller switch for one circuit, labelled with something like "Sockets downstairs" or "Lights" and a number such as 6, 16 or 32. It trips when that circuit draws too much current (overload) or there's a short circuit.</li>
</ul>
<p>Some homes have RCBOs, which do both jobs for one circuit. Older homes may still have rewirable fuses (pull-out holders with fuse wire), which melt instead of tripping. If you have those, don't rewire them yourself: ask an electrician, and ask about replacing the fuse box.</p>
<h2>RCD or MCB: how to tell which one tripped</h2>
<p>Open the door on the front of the fuse box and look for the switch that's down (or in the middle) while the rest are up.</p>
${h.fuseBox()}
<ul>
<li><strong>The main RCD is down</strong>, and several circuits are off: something on one of those circuits is leaking current. Often an appliance, or water getting in.</li>
<li><strong>One MCB is down</strong>: that circuit was overloaded or has a short. Its label tells you which part of the home to look at.</li>
</ul>
<h2>How to find the cause safely</h2>
<p>These steps only use the switches and plugs. Don't open sockets, fittings or the fuse box itself.</p>
${h.steps('How to find what is tripping your electrics', [
  ['shield', 'Dry hands, dry floor', 'Make sure your hands are dry and you are not standing on a wet floor.'],
  ['close', 'Unplug everything', 'On the circuit that tripped, or on every circuit if the main RCD went. Switch off wired-in appliances, such as an oven or immersion heater, at their switch.'],
  ['bolt', 'Reset the switch', 'Push it firmly back up. If it won’t stay up with everything unplugged, stop here and call an electrician.'],
  ['clock', 'Add things back one by one', 'Plug each appliance back in and switch it on, waiting a minute each time. When it trips again, the last one you added is the likely cause.'],
  ['check', 'Leave that one unplugged', 'Get it checked or replaced. Kettles, washing machines, dishwashers, fridges, outdoor lights and old extension leads are common culprits.'],
])}
<p>If it only trips at random, note when: at night, in heavy rain, or when one thing is running. That pattern helps an electrician find the fault faster.</p>
<h2>Common causes</h2>
<ul>
<li><strong>A faulty appliance</strong>, often one with a heating element, motor or water inside.</li>
<li><strong>Water getting in</strong>: an outside light or socket, a leak through a ceiling light, or damp in a back box. If water is near anything electrical, keep that circuit off.</li>
<li><strong>An overloaded circuit</strong>: too many high-power things at once, such as a heater, kettle and tumble dryer, or extension leads plugged into each other.</li>
<li><strong>Damaged or old wiring</strong>: a nail or screw through a cable, rodents, or wiring that has aged. This needs an electrician to trace.</li>
<li><strong>A worn-out RCD.</strong> RCDs can become over-sensitive with age. Only an electrician can test and replace one.</li>
</ul>
<h2>Stop and call an electrician if</h2>
<ul>
<li>the switch won't reset, even with everything unplugged</li>
<li>it keeps tripping and you can't link it to one appliance</li>
<li>you smell burning, or see scorch marks on a socket, plug or switch</li>
<li>you hear buzzing or crackling from a socket, switch or the fuse box</li>
<li>a socket, plug or the fuse box feels warm</li>
<li>water has got into a light, socket or the fuse box</li>
</ul>
<p>If you smell burning or see smoke, switch off at the main switch if you can do it safely, keep away, and call 999 if there's any sign of fire.</p>
<h2>Landlords and tenants</h2>
<p>If you rent, report repeated tripping to your landlord or agent straight away. Landlords in England and Wales must keep the electrics safe and have them tested at least every 5 years. See our <a href="/blog/eicr-landlords-guide/">EICR guide for landlords</a>.</p>
<h2>Typical prices</h2>
<p>Finding a tripping fault depends on how many appliances and cables are involved. In London and Croydon, typical prices are:</p>
${h.prices('electrician', 'london', ['tripping-fuse', 'socket-switch', 'fuse-box'])}
<p>For Cardiff prices and to book, see <a href="/electrician/london/">electricians in London</a>, <a href="/electrician/croydon/">in Croydon</a> or <a href="/electrician/cardiff/">in Cardiff</a>. If your fuse box is old, see <a href="/electrician/london/fuse-box-replacement/">fuse box replacement in London</a> or <a href="/electrician/cardiff/fuse-box-replacement/">in Cardiff</a>. For no power at all, see <a href="/emergency-electrician/london/">emergency electricians in London</a> or <a href="/emergency-electrician/cardiff/">in Cardiff</a>.</p>`,
    faqs: [
      ['Why does my electricity keep tripping?', 'Most often a faulty appliance, followed by water getting into a fitting, an overloaded circuit or damaged wiring. Unplug everything, reset the switch, and add appliances back one at a time to find the cause.'],
      ['What is the difference between an RCD and an MCB?', 'An RCD protects a group of circuits and trips when current leaks to earth, which could give someone a shock. An MCB protects one circuit and trips when it is overloaded or shorted.'],
      ['What if my RCD will not reset?', 'If it trips again with everything unplugged and wired-in appliances switched off, there is likely a fault in the wiring. Leave it off and call an electrician.'],
      ['Why does my electricity trip when it rains?', 'Usually water getting into an outside light, socket or cable, or through a roof into a ceiling light. Keep that circuit off and have an electrician find where the water gets in.'],
      ['Is it safe to keep resetting a tripping switch?', 'No. Resetting it again and again without finding the cause can be dangerous. Find the faulty appliance or call an electrician.'],
    ],
  },
  {
    slug: 'toilet-running-leaking-or-blocked',
    cardPhoto: 'toilet-dual-flush',
    seoTitle: 'Toilet running, leaking or blocked? What to fix yourself',
    seoDescription: 'Why a toilet keeps running, leaks at the base or flushes weakly, how to clear a blockage safely, and when to call a plumber. UK push-button cisterns.',
    title: 'Toilet running, leaking or blocked? What you can fix and when to call a plumber',
    description: 'Why a toilet keeps running, leaks at the base or flushes weakly, how to clear a blockage safely, what to do with a concealed cistern, and who pays if you rent.',
    date: '2026-12-07',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Plumbing', icons: ['plumber', 'check', 'shield'], alt: 'Fixmet guide: toilet running, leaking or blocked' },
    body: (h) => `
<p>Most toilet problems come down to a few parts inside the cistern, the seal underneath it, or something stuck in the pan. <strong>A running toilet is usually a worn flush valve seal or a fill valve set too high. A leak at the base is usually a seal or the pan connector. A blockage usually clears with a plunger.</strong> Here's how to tell which one you have, what's safe to try, and when to stop and call a plumber.</p>
${h.cistern()}
<h2>First: find the isolation valve</h2>
<p>Before you touch anything, find the small valve on the pipe that feeds the cistern, usually low down behind or beside the toilet. Turn the slot a quarter turn with a flat screwdriver (or turn the little lever) so it sits across the pipe. That stops water reaching the cistern without turning off the whole house. If there isn't one, use the main stopcock.</p>
${h.photo('toilet-dual-flush', 'A white toilet cistern with a round dual-flush push button', 'Most UK toilets have a push-button cistern like this. The parts that cause most problems sit inside, under the lid.')}
<h2>Toilet keeps running</h2>
<p>If you hear water trickling, or see a thin stream running down the back of the pan long after a flush, water is either escaping through the flush valve or the cistern is overfilling into the overflow.</p>
<ul>
<li><strong>Check the water level.</strong> Lift the lid. The water should stop about 2 cm below the top of the overflow tube (most cisterns have a mark). If it's running into the overflow, the fill valve is set too high or isn't shutting off.</li>
<li><strong>Lower the float.</strong> Most modern fill valves have a float that slides on the valve body, with a clip or adjusting screw. Set it a little lower and flush to test.</li>
<li><strong>Do the food colouring test.</strong> If the level is fine, put a few drops of food colouring in the cistern and don't flush for 30 minutes. Colour in the pan means the flush valve seal is letting water through. The washer is a cheap part, but fitting it means taking the flush valve out, so many people call a plumber here.</li>
<li><strong>Fill valve hissing and never stopping?</strong> It may be worn or blocked with grit or limescale. Replacing it is a common plumber's job.</li>
</ul>
<p>A running toilet wastes a lot of water, and if you're on a water meter you pay for every litre. It's worth fixing even if it only trickles.</p>
<h2>Water on the floor around the toilet</h2>
<p>Dry everything with a towel, then wipe each joint with dry tissue to see where the water comes from.</p>
<ul>
<li><strong>From under the cistern</strong> (where it sits on the pan): the seal between them or the cistern bolts. Common on close-coupled toilets.</li>
<li><strong>From the supply pipe or isolation valve</strong>: a loose or worn fitting.</li>
<li><strong>From the back of the pan</strong>, where it joins the soil pipe: the pan connector. This is dirty water, so clean up with gloves and disinfectant.</li>
<li><strong>Beads of water all over the cistern</strong> on cold days: probably condensation, not a leak. Better ventilation usually helps.</li>
</ul>
<p>Don't keep tightening plastic nuts or cistern bolts hard: ceramic cracks easily. If water is coming through the ceiling below, turn off the isolation valve or stopcock and call a plumber.</p>
<h2>Weak flush, or it doesn't flush at all</h2>
<ul>
<li><strong>Not enough water in the cistern</strong>: raise the float slightly, or check the isolation valve is fully open.</li>
<li><strong>The button does nothing</strong>: on push-button cisterns, the button often works the valve through a rod or cable. A rod that has dropped out of place is an easy fix. A snapped cable or worn button needs a new part.</li>
<li><strong>A slow, weak swirl</strong>: limescale in the rim holes or a partial blockage further down. Try the plunger before anything else.</li>
</ul>
<h2>Blocked toilet: what to try</h2>
${h.steps('How to clear a blocked toilet safely', [
  ['close', 'Stop flushing', 'Flushing again just fills the pan higher. Turn off the isolation valve if it keeps refilling.'],
  ['shield', 'Gloves on, floor covered', 'Put old towels down. Bail some water out if the pan is very full.'],
  ['check', 'Use a flange plunger', 'The kind with a soft extra lip that fits the outlet. Push slowly to start, then pump firmly 10 to 15 times, keeping it sealed.'],
  ['clock', 'Try hot, not boiling, water', 'A squeeze of washing-up liquid and a bucket of hot tap water, poured from waist height, then wait 20 minutes. Boiling water can crack the pan.'],
  ['phone', 'Still blocked? Call a plumber', 'They have toilet augers and drain rods, and can check whether the blockage is further down the pipe.'],
])}
<p><strong>Don't mix drain chemicals</strong>, and never use them before you plunge: they can splash back and they don't shift wipes. Most blockages are caused by wet wipes (even ones sold as flushable), cotton pads, sanitary products or too much paper at once.</p>
<p>If other drains gurgle or back up too, such as the bath or a downstairs sink, the blockage is in the main drain, not the toilet. See <a href="/plumber/london/blocked-drain/">blocked drains in London</a>. A blockage in a sewer you share with neighbours is usually the water company's job, so call them first.</p>
<h2>Concealed cisterns</h2>
<p>If your cistern is hidden in the wall or behind a unit and you only see a flush plate, the parts are usually reached by taking the flush plate off. Some makes are easy to service this way, others need the panel removed. If you can't see how it comes apart, leave it to a plumber rather than forcing it.</p>
<h2>Stop and call a plumber if</h2>
<ul>
<li>water is coming through a ceiling or spreading across the floor</li>
<li>the pan or cistern is cracked</li>
<li>the blockage won't clear with a plunger, or other drains are backing up</li>
<li>it's a concealed cistern and you can't reach the parts</li>
<li>you'd need to take the cistern off the pan or the pan off the floor</li>
</ul>
<p>If water is pouring out and won't stop, turn off the stopcock and see <a href="/blog/emergency-plumber-vs-booking-ahead/">when you need an emergency plumber and when you can book ahead</a>.</p>
<h2>Tenants and landlords: who pays?</h2>
<ul>
<li><strong>Landlords</strong> are usually responsible for keeping toilets, pipes and drains in repair, under the repairing duties in your tenancy (England) or occupation contract (Wales). Report the fault in writing with photos.</li>
<li><strong>Tenants</strong> may be asked to pay if the blockage was caused by misuse, such as wipes or sanitary products. Check your agreement.</li>
<li><strong>Landlords</strong>: a toilet check is worth adding to your <a href="/blog/landlord-checklist-between-tenants/">between-tenants checklist</a>.</li>
</ul>
<h2>Typical prices</h2>
<p>In London and Croydon, toilet jobs typically cost:</p>
${h.prices('plumber', 'london', ['toilet-repair', 'toilet-fit', 'unblock-drain'])}
<p>For Cardiff prices and to book, see <a href="/plumber/london/toilet-repair/">toilet repair in London</a>, <a href="/plumber/cardiff/toilet-repair/">in Cardiff</a> or <a href="/plumber/croydon/">plumbers in Croydon</a>. Not sure who to use? Read <a href="/blog/how-to-choose-a-tradesperson/">how to choose a trustworthy tradesperson</a>.</p>`,
    faqs: [
      ['Why does my toilet keep running?', 'Usually either the fill valve is set too high, so water runs into the overflow, or the flush valve seal is worn and lets water through into the pan. Check the water level first, then try the food colouring test.'],
      ['How do I stop a toilet running straight away?', 'Turn off the isolation valve on the pipe feeding the cistern (a quarter turn with a flat screwdriver). If there is no valve, turn off the main stopcock.'],
      ['Why is water leaking from the bottom of my toilet?', 'Usually the seal between the cistern and the pan, the cistern bolts, the supply fitting, or the pan connector at the back. Dry everything and wipe each joint with tissue to find which one.'],
      ['Can I use boiling water to unblock a toilet?', 'No. Boiling water can crack the ceramic pan. Use hot tap water with washing-up liquid, and a flange plunger.'],
      ['Who pays for a blocked toilet in a rented home?', 'Repairs are usually the landlord\'s job, but if the blockage was caused by misuse, such as wet wipes, the tenant may be asked to pay. Check your agreement.'],
    ],
  },
  {
    slug: 'gutter-leaking-at-the-joint',
    cardPhoto: 'gutter-dripping',
    seoTitle: 'Gutter dripping at the joint? Why gutters leak and the fix',
    seoDescription: 'How to tell a leaking gutter joint from an overflow or a blocked downpipe, why joints leak in winter, how they are repaired, and when to replace.',
    title: 'Gutter dripping at the joint? Why gutters leak in winter and how they’re fixed',
    description: 'How to tell a leaking joint from an overflowing gutter or a blocked downpipe, why gutter joints leak in winter, how plastic and cast iron joints are repaired, and when it is time to replace.',
    date: '2026-12-07',
    trade: 'gutter-cleaning',
    image: { eyebrow: 'Guide · Gutters', icons: ['gutter-cleaning', 'check', 'shield'], alt: 'Fixmet guide: why gutters leak at the joint' },
    body: (h) => `
<p>If water drips from the underside of your gutter at the same spot every time it rains, and keeps dripping after the rain stops, <strong>a joint is leaking</strong>. On plastic gutters it's usually a perished rubber seal, dirt under the seal, or a joint that has pulled apart. On cast iron it's usually old sealant or rust. Most leaking joints are a quick repair. Here's how to tell what you're dealing with, why it happens in winter, and when it's time to replace the gutter.</p>
${h.gutterJoint()}
<h2>Leak, overflow or blocked downpipe?</h2>
<p>They look similar from the ground, but the fix is different. Watch in rain:</p>
<ul>
<li><strong>Drips from underneath, at a joint or corner</strong>, even in light rain and after it stops: a <strong>leaking joint</strong>.</li>
<li><strong>Water pours over the front edge</strong> in heavy rain: the gutter is <strong>overflowing</strong>, usually because it's blocked or sagging. See <a href="/blog/blocked-gutters-signs-and-risks/">blocked gutters: the signs and the risks</a>.</li>
<li><strong>Water spills near the downpipe, or leaks from the downpipe joints</strong>, and nothing comes out at the bottom: the <strong>downpipe is blocked</strong>.</li>
<li><strong>A stain or green streak</strong> on the wall below one spot is a strong sign of a leaking joint above it.</li>
</ul>
${h.photo('gutter-dripping', 'Rainwater dripping from the end of a house gutter', 'Drips from the underside of a gutter, at the same spot every time it rains, usually mean a joint or end cap is leaking.')}
<h2>Why gutter joints leak</h2>
<ul>
<li><strong>Perished seals.</strong> Plastic gutters are joined with union brackets that hold a rubber seal. After 10 to 20 years the seals harden, crack and stop sealing.</li>
<li><strong>Dirt under the seal.</strong> Leaves and silt build up at joints and lift the gutter off the seal.</li>
<li><strong>Cold weather movement.</strong> Plastic shrinks in the cold and expands in the sun. Each joint is made with a small gap to allow for this, but if a section was fitted badly or has slipped, the gutter can pull out of the joint in winter.</li>
<li><strong>Sagging brackets.</strong> If a bracket has broken or the fascia board behind it has gone soft, the gutter dips, water sits at the joint and finds its way out.</li>
<li><strong>Old cast iron.</strong> Cast iron sections are bolted together with sealant or putty in between. The sealant dries out and the iron rusts at the joint.</li>
</ul>
<h2>What a repair involves</h2>
<ol>
<li><strong>Clean the gutter</strong> along the whole run, so the repair seals onto a clean surface and the water can drain.</li>
<li><strong>Plastic gutters</strong>: unclip the joint, clean it, and fit a new union bracket or seal of the same make and profile. Reset the gutter in the joint with the right gap.</li>
<li><strong>Cast iron</strong>: undo the bolt, scrape out the old sealant, clean off the rust, re-seal with new sealant and a new bolt, then paint. A cracked section is replaced.</li>
<li><strong>Check the brackets and the fall</strong>: the gutter should run slightly downhill to the outlet, with no dips where water collects. Loose or broken brackets are refixed or replaced.</li>
<li><strong>Test with water</strong> to show the joint no longer drips.</li>
</ol>
<p>A blob of sealant or tape over a leaking plastic joint often fails within a season, because the gutter keeps moving. A new seal or union bracket lasts much longer.</p>
<h2>Is it safe to do yourself?</h2>
<p>Only from a ladder at single-storey height, such as a garage, porch or bungalow, on firm, level ground, with someone footing the ladder and the 1 in 4 angle (one out for every four up). Don't lean out: move the ladder. For a two-storey house or higher, or in wind, rain or frost, use a pro with the right access kit. Ladder falls are one of the most common causes of serious injuries at home.</p>
<h2>Repair or replace?</h2>
<p>A single leaking joint on a gutter in good shape is a repair. It's more likely to be time to replace a run of gutter if:</p>
<ul>
<li>several joints leak, or the plastic has gone brittle and faded</li>
<li>sections are cracked or split, or cast iron has rusted through</li>
<li>the fascia board behind is rotten, so the brackets have nothing solid to hold</li>
<li>the gutter is too small for the roof and overflows even when clean</li>
</ul>
<p>If you live in a conservation area or a listed building, check with your council before swapping cast iron for plastic.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, gutter repairs typically cost:</p>
${h.prices('gutter-cleaning', 'london', ['gutter-joint', 'repair-upvc-m', 'repair-cast-iron-m', 'downpipe-m'])}
<p>For Cardiff prices and to book, see <a href="/gutter-cleaning/croydon/#gutter-repair">gutter repair in Croydon</a>, <a href="/gutter-cleaning/london/#gutter-repair">in London</a> or <a href="/gutter-cleaning/cardiff/#gutter-repair">in Cardiff</a>. If the leak is coming from the roof edge above the gutter, see <a href="/roofer/croydon/">roofers in Croydon</a>.</p>`,
    faqs: [
      ['Why is my gutter dripping at the joint?', 'On plastic gutters it is usually a perished rubber seal, dirt lifting the seal, or a section that has pulled out of the joint. On cast iron it is usually dried-out sealant or rust.'],
      ['Why do gutters leak more in winter?', 'Plastic shrinks in the cold, which can open a badly fitted joint, and heavy rain and wet leaves put more water and weight on every joint.'],
      ['Can I just put sealant on a leaking gutter joint?', 'It may stop the drip for a while, but plastic gutters move with the temperature and sealant often fails within a season. Fitting a new seal or union bracket lasts longer.'],
      ['How do I tell a leaking gutter from an overflowing one?', 'A leak drips from underneath at a joint, even in light rain and after the rain stops. An overflow pours over the front edge in heavy rain.'],
      ['Should I repair or replace my gutters?', 'Repair a single leaking joint on a gutter in good condition. Consider replacing a run if several joints leak, the plastic is brittle, sections are cracked or the fascia behind is rotten.'],
    ],
  },
  {
    slug: 'leaking-garage-roof',
    cardPhoto: 'flat-roof-torch-on',
    seoTitle: 'Leaking garage roof: find the cause, patch or replace?',
    seoDescription: 'Leak or condensation, where garage roofs usually leak, felt, rubber and sheet roofs, asbestos warnings, temporary fixes, and when to patch, re-cover or replace.',
    title: 'Leaking garage roof: find the cause, patch or replace?',
    description: 'How to tell a leak from condensation, where garage roofs usually leak, what your roof is made of (and the asbestos warning), safe temporary fixes, and when to patch, re-cover or replace.',
    date: '2026-12-07',
    trade: 'roofer',
    image: { eyebrow: 'Guide · Roofing', icons: ['roofer', 'shield', 'check'], alt: 'Fixmet guide: leaking garage roof' },
    body: (h) => `
<p>Most garage roofs are flat or shallow, so water sits on them longer than on a house roof, and small splits turn into drips fast. <strong>The usual causes are split or blistered felt, a failed seam, or the flashing where the roof meets the house wall.</strong> A small split on a sound roof can be patched. Widespread blisters, several leaks or soft boards underneath mean it's time to re-cover. Before anything else, check it really is a leak and not condensation, and find out whether the roof sheets could contain asbestos.</p>
${h.garageRoof()}
<h2>Leak or condensation?</h2>
<p>Unheated garages, especially ones with metal or cement sheet roofs, often get condensation on the underside of the roof on cold mornings. It drips just like a leak.</p>
<ul>
<li><strong>Drips on cold, dry mornings</strong>, all over the ceiling, with no rain: probably condensation. More ventilation helps (air bricks, a vent, or leaving the door open a little on dry days).</li>
<li><strong>Drips only during or after rain</strong>, from the same places: a leak.</li>
<li><strong>Water running down the back wall</strong> where the garage joins the house: often the flashing.</li>
</ul>
<h2>Where garage roofs usually leak</h2>
<ul>
<li><strong>Splits, cracks and blisters in the felt</strong>, from age, sun and frost. Mineral felt typically lasts around 10 to 20 years.</li>
<li><strong>Seams and laps</strong> where two pieces of felt or sheet overlap.</li>
<li><strong>Flashing</strong> where the roof meets a wall, often a strip of lead or felt that has lifted or cracked.</li>
<li><strong>Edges and trims</strong>, where the felt turns down over the edge or into the gutter.</li>
<li><strong>Ponding</strong>: puddles that sit for days after rain, because the deck has sagged.</li>
<li><strong>The gutter</strong> at the low edge overflowing back under the felt. See <a href="/blog/blocked-gutters-signs-and-risks/">blocked gutters</a>.</li>
</ul>
<p>Water travels along the deck before it drips, so the drip inside isn't always under the hole. Look on the roof a little uphill from the drip.</p>
<h2>What is your garage roof made of?</h2>
<ul>
<li><strong>Mineral felt</strong> (bitumen felt with a gritty top): the most common. Can be patched, or stripped and re-felted.</li>
<li><strong>Rubber (EPDM) or fibreglass (GRP)</strong>: a smooth single membrane, usually newer. Repaired with the same material.</li>
<li><strong>Corrugated sheets</strong> of metal, plastic or cement (grey ridged sheets).</li>
</ul>
<p><strong>Asbestos warning.</strong> Grey cement sheets on garages built before 2000 may contain asbestos. Don't drill, cut, break, sand or pressure-wash them, and don't climb on them. Get a sample tested, and use a licensed or suitably trained contractor for removal. Cement sheets are also fragile: falls through garage and shed roofs cause serious injuries every year.</p>
<h2>Safe temporary fixes</h2>
<ul>
<li><strong>From inside</strong>: put a bucket under the drip and move anything that can't get wet.</li>
<li><strong>From a ladder at the edge</strong>, on a dry day: roof repair tape or bitumen sealant over a small, visible split, on a clean, dry surface. It buys time, not a fix.</li>
<li><strong>A tarpaulin</strong> held down at the edges with timber battens (not bricks on the roof) can protect the roof through a wet spell.</li>
<li><strong>Don't walk on the roof</strong> unless you know the deck is sound, and never on cement or plastic sheets.</li>
</ul>
<h2>Patch, re-cover or replace?</h2>
${h.steps('Patch, re-cover or replace a garage roof', [
  ['check', 'Patch', 'One or two small splits or a lifted seam on felt that is otherwise sound, and boards underneath that feel firm.'],
  ['roofer', 'Re-cover', 'Blistering or cracking across the roof, several leaks, or felt well past its life. Strip it and lay new felt or a rubber (EPDM) or fibreglass (GRP) roof.'],
  ['close', 'Replace the deck too', 'The boards feel soft or spongy, sag, or are black and rotten from the underside. A new covering on a rotten deck won\'t last.'],
  ['shield', 'Sheet roofs', 'A cracked metal or plastic sheet can usually be swapped. Cement sheets: get them tested for asbestos first.'],
])}
${h.photo('flat-roof-torch-on', 'New torch-on felt being rolled out across a flat roof', 'Re-covering a flat roof: the old covering is stripped and new felt is laid and sealed across the whole roof.')}
<h2>Shared garage blocks: who's responsible?</h2>
<p>Many garages in Croydon, Selsdon and across London are in blocks or courts with one continuous roof. If you rent the garage from the council or a housing association, the roof is usually theirs to repair, so report it. If you own a garage on a lease, check the lease: the roof may belong to the freeholder, with the cost shared through a service charge. If you own the freehold of your garage, the roof is yours, but a repair on a shared roof often needs the neighbours on board, because water runs from one roof to the next.</p>
<h2>Typical prices</h2>
<p>Roofing jobs are hard to price exactly from photos, so these are guide prices that the roofer confirms when they see the roof. In London and Croydon:</p>
${h.prices('roofer', 'london', ['roof-leak', 'flat-roof-m2', 'lead-flashing-m', 'roof-inspection'])}
<p>To book, see <a href="/roofer/croydon/flat-roof-repair/">flat and garage roof repair in Croydon</a>, <a href="/roofer/london/flat-roof-repair/">in London</a> or <a href="/roofer/cardiff/flat-roof-repair/">in Cardiff</a> (or all <a href="/roofer/croydon/">roofers in Croydon</a>). If water is coming from the gutter, see <a href="/gutter-cleaning/croydon/#gutter-repair">gutter repair in Croydon</a>. Not sure who to use? Read <a href="/blog/how-to-choose-a-tradesperson/">how to choose a trustworthy tradesperson</a>.</p>`,
    faqs: [
      ['Why is my garage roof leaking?', 'Usually split or blistered felt, a failed seam, lifted flashing where the roof meets a wall, or water ponding on a sagging deck. Check it is not condensation first.'],
      ['Is it a leak or condensation in my garage?', 'Condensation drips on cold, dry mornings, often all over the ceiling. A leak drips during or after rain, from the same places each time.'],
      ['Can I patch a felt garage roof?', 'Yes, for one or two small splits on felt that is otherwise sound. If the felt is blistered or cracked across the roof, or the boards underneath are soft, it needs re-covering.'],
      ['Could my garage roof contain asbestos?', 'Grey cement sheets on garages built before 2000 may contain asbestos. Do not drill, cut, break or pressure-wash them. Get a sample tested before any work.'],
      ['Who repairs the roof on a garage block?', 'If you rent the garage from a council or housing association, usually them. If you own it on a lease, check the lease: the freeholder may be responsible. Freehold owners repair their own roof.'],
    ],
  },
  {
    slug: 'hidden-water-leak',
    cardPhoto: 'plumber-wrench',
    seoTitle: 'Hidden water leak? How to check your home, step by step',
    seoDescription: 'The signs of a hidden water leak, the water meter test, what to check if you have no meter, who fixes the supply pipe, and when to call a plumber.',
    title: 'Hidden water leak? How to check your home and when to call a plumber',
    description: 'The signs of a hidden water leak, how to do the water meter test, what to check if you have no meter, who fixes the supply pipe, and what a plumber does to find it.',
    date: '2026-12-15',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Plumbing', icons: ['plumber', 'search', 'check'], alt: 'Fixmet guide: how to check for a hidden water leak' },
    body: (h) => `
<p>If your water bill has jumped, a damp patch is growing or the pressure has dropped, you may have a leak you can't see. <strong>The quickest check is your water meter: turn off everything that uses water, and see if the meter still moves.</strong> If it does, water is escaping somewhere. No meter? You can still narrow it down room by room. Here's how to do both, and when it's time to stop looking and call a plumber.</p>
<h2>Signs of a hidden leak</h2>
<ul>
<li><strong>A higher water bill</strong> when you haven't used more (if you're on a meter).</li>
<li><strong>A damp patch, stain or bubbling paint</strong> that doesn't dry out, or keeps coming back.</li>
<li><strong>The sound of running water</strong> when every tap is off. It's easiest to hear at night.</li>
<li><strong>Lower water pressure</strong> than usual, when your neighbours' is fine.</li>
<li><strong>A warm spot on the floor</strong>, which can mean a leaking hot water or heating pipe.</li>
<li><strong>A musty smell</strong>, lifting floor tiles or swollen skirting boards.</li>
<li><strong>A patch of garden or path that stays wet</strong> in dry weather, between the street and your home.</li>
</ul>
<p>If water is near lights, sockets or the fuse box, or a ceiling is sagging, skip the tests. Turn off the stop tap, keep out from under the ceiling, and see <a href="/blog/burst-pipe-what-to-do/">what to do in the first 10 minutes</a>.</p>
<h2>The water meter test</h2>
${h.meterTest()}
${h.steps('How to check for a leak with your water meter', [
  ['close', 'Stop using water', 'Turn off taps, the washing machine and the dishwasher. Wait about 30 minutes so cisterns and tanks can fill.'],
  ['camera', 'Read the meter', 'It may be in the pavement under a small cover, under the sink or in a hall cupboard. Photograph every digit, including the red ones.'],
  ['clock', 'Wait, then read it again', 'Leave it for at least 30 minutes without using any water. A slow leak may need a few hours to show. If the number has gone up, water is escaping.'],
  ['plumber', 'Close the inside stop tap', 'Usually under the kitchen sink. Turn it clockwise, then open a cold tap to check the water has stopped. Read the meter again after another 30 minutes.'],
  ['check', 'Compare', 'If the meter still moves, the leak is likely on the supply pipe outside. If it stops, the leak is likely inside your home.'],
])}
<p>Don't force a stiff stop tap: old ones can snap or start leaking. If it won't turn, leave it for a plumber. In a block of flats, check that the meter you're reading is yours, because it may be in a shared cupboard.</p>
<h2>No water meter? Check these instead</h2>
<p>Many homes don't have a meter, including plenty of older London flats. Start with the most common places, using a torch and some dry tissue:</p>
<ul>
<li><strong>Toilets.</strong> Put a few drops of food colouring in the cistern and don't flush for 30 minutes. Colour in the pan means it's leaking. See <a href="/blog/toilet-running-leaking-or-blocked/">how to fix a running toilet</a>.</li>
<li><strong>Under sinks and basins.</strong> Wipe each joint and valve with dry tissue, then run the water and wipe again.</li>
<li><strong>Baths and showers.</strong> Look at the ceiling below. If a stain only grows after someone showers, the cause is often the sealant, grout or waste pipe, not a supply pipe.</li>
<li><strong>Washing machine and dishwasher.</strong> Pull them out carefully and check the hoses and the floor behind.</li>
<li><strong>Radiators and valves.</strong> Feel under each valve, and look for rust marks or green crust on copper pipe.</li>
<li><strong>The hot water cylinder</strong>, if you have one: check around its base and its pipes.</li>
</ul>
<p>If your boiler keeps losing pressure, the heating side may be leaking. Check the radiators and valves first. If they're dry, the boiler itself needs a Gas Safe registered engineer: Fixmet doesn't do gas or boiler work.</p>
<h2>Is it a leak, rain or condensation?</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">How to tell a leaking pipe from rain and condensation</caption><thead><tr><th scope="col">What you see</th><th scope="col">Likely cause</th></tr></thead><tbody>
<tr><td>Wet all the time, whatever the weather</td><td>A leaking supply or heating pipe</td></tr>
<tr><td>Wet after a bath, shower or wash</td><td>A waste pipe, seal or grout</td></tr>
<tr><td>Worse during or after rain</td><td>The roof, a gutter or an outside wall</td></tr>
<tr><td>Beads of water and mould in cold corners and around windows</td><td>Condensation</td></tr>
</tbody></table></div>
<p>A trick that helps: draw round the edge of the damp patch in pencil and write the date. A patch that grows past the line is still being fed. If it follows the rain, read <a href="/blog/roof-leaking-in-rain/">what to do when a roof leaks</a> or check for <a href="/blog/blocked-gutters-signs-and-risks/">blocked gutters</a>.</p>
<h2>Who fixes it: you, your landlord or the water company?</h2>
<ul>
<li><strong>Inside your home:</strong> the owner.</li>
<li><strong>The supply pipe</strong>, from the edge of your property to your stop tap: usually the owner too. Call your water company before you pay for anything, because some offer help with supply pipe leaks.</li>
<li><strong>The water main and the pipe in the street:</strong> the water company.</li>
<li><strong>Rented homes:</strong> report it to your landlord or agent in writing, with photos. Repairs to the water pipes are usually theirs to arrange.</li>
<li><strong>Flats:</strong> if the water is coming from above, tell your neighbour and the managing agent straight away. Shared pipes are usually the freeholder's responsibility, so check your lease.</li>
</ul>
<p>If you're on a meter, ask your water company about a leak allowance once it's fixed. Many will take some of the wasted water off the bill, but there are conditions and time limits.</p>
<h2>Stop and call a plumber if</h2>
<ul>
<li>the meter test shows a leak indoors and you can't find it</li>
<li>a ceiling, wall or floor is getting wetter</li>
<li>the stop tap is stuck, leaking or won't shut the water off</li>
<li>you'd need to lift floors, remove tiles or cut into a wall to see the pipe</li>
<li>a joint keeps dripping after you've wiped it dry</li>
</ul>
${h.photo('plumber-wrench', 'Gloved hands fitting pipework with a wrench', 'A leak you can reach is usually a quick repair. Finding a hidden one is what takes the time.')}
<h2>What a plumber does to find a hidden leak</h2>
<p>They'll usually start by repeating the checks above and shutting off one section of pipe at a time. If that doesn't find it, leak detection equipment can help: listening devices that pick up escaping water, thermal cameras for hot pipes, and tracer gas or pressure tests for pipes under floors. The aim is to open up one small area, not the whole floor.</p>
<p>Check your home insurance before the work starts. Some policies include "trace and access", which covers finding a leak and making good afterwards. Take photos as you go and keep the invoice.</p>
<h2>Typical prices</h2>
<p>Fixing a leak you can see costs far less than tracing one you can't. In London and Croydon, typical prices are:</p>
${h.prices('plumber', 'london', ['fix-leak', 'leak-detection', 'stopcock'])}
<p>In Cardiff, fixing a leak you can see is typically about {job:plumber/fix-leak/cardiff}. To book, see <a href="/plumber/london/leak-repair/">leak repair in London</a>, <a href="/plumber/cardiff/leak-repair/">in Cardiff</a> or <a href="/plumber/croydon/">plumbers in Croydon</a>. If water is pouring out and won't stop, see <a href="/emergency-plumber/london/">emergency plumbers in London</a>.</p>`,
    faqs: [
      ['How can I tell if I have a hidden water leak?', 'Turn off everything that uses water and read your water meter, then read it again after at least 30 minutes. If the number has gone up, water is escaping. Other signs are a damp patch that never dries, the sound of running water and lower pressure.'],
      ['How do I check for a leak without a water meter?', 'Check the most common places with a torch and dry tissue: toilets (use food colouring in the cistern), under sinks, behind the washing machine and dishwasher, and around radiator valves. If you find nothing and the damp is growing, call a plumber.'],
      ['Who is responsible for a leak on the supply pipe?', 'Usually the property owner, from the edge of the property to the inside stop tap. The water company looks after the main and the pipe in the street. Call your water company first, because some offer help.'],
      ['Does home insurance cover finding a water leak?', 'Some policies include trace and access, which covers finding the leak and repairing the damage done to reach it. Check your policy, or ask your insurer, before the work starts.'],
      ['How much does it cost to find a hidden leak in London?', 'Leak detection is typically about {job:plumber/leak-detection/london} in London. Fixing a leak you can already see is typically about {job:plumber/fix-leak/london}.'],
    ],
  },
  {
    slug: 'dripping-tap-fix-or-replace',
    cardPhoto: 'chrome-tap-dripping',
    seoTitle: 'Dripping tap: fix it yourself or replace it?',
    seoDescription: 'Why taps drip, how to tell a washer tap from a ceramic cartridge, how to fix it safely, and when a new tap or a plumber makes more sense.',
    title: 'Dripping tap: fix it yourself, or replace it?',
    description: 'Why taps drip, how to tell a washer tap from a ceramic cartridge, what you can safely do yourself, and when a new tap or a plumber makes more sense.',
    date: '2026-12-15',
    trade: 'plumber',
    image: { eyebrow: 'Guide · Plumbing', icons: ['plumber', 'check', 'handyman'], alt: 'Fixmet guide: fix or replace a dripping tap' },
    body: (h) => `
<p><strong>Most dripping taps need one small part: a rubber washer or a ceramic cartridge.</strong> If you can turn the water off and the tap is otherwise in good condition, it's often a job you can do yourself. Replace the tap if the body is cracked or corroded, parts aren't available, or it starts dripping again soon after a repair. Here's how to tell which tap you have and which way to go.</p>
${h.photo('chrome-tap-dripping', 'Water dripping from the end of a curved chrome tap', 'A steady drip from the spout usually means a worn washer or cartridge inside the tap.')}
<h2>Where is it dripping from?</h2>
<ul>
<li><strong>The end of the spout:</strong> the washer or cartridge isn't closing fully. This is the most common one.</li>
<li><strong>Around the handle</strong>, when the tap is on: a worn seal (O-ring or gland) around the spindle.</li>
<li><strong>The base of a swivel spout:</strong> the O-rings where the spout turns.</li>
<li><strong>Under the sink:</strong> a loose connection or a failing flexible hose. Turn off the water and deal with this one first, because a hose can burst.</li>
</ul>
<h2>Which type of tap do you have?</h2>
${h.tapTypes()}
<ul>
<li><strong>Washer tap:</strong> you turn it several times, and it feels like you're screwing it down. Common on older pillar taps.</li>
<li><strong>Ceramic cartridge tap:</strong> it goes from off to full in a quarter turn, or has a single lever. Most modern mixers are like this.</li>
</ul>
<h2>What you can safely do yourself</h2>
${h.steps('How to fix a dripping tap', [
  ['close', 'Turn the water off', 'Use the isolation valve under the sink: a quarter turn with a flat screwdriver. If there isn’t one, close the main stop tap. Open the tap to check the water has stopped.'],
  ['shield', 'Put the plug in', 'Lay a towel in the sink too. Small screws vanish down the plughole, and dropped tools chip basins.'],
  ['handyman', 'Take the handle off', 'The screw is often under the hot or cold cap, or a small plug on a lever. Photograph each step so you can put it back.'],
  ['search', 'Take out the old part', 'Unscrew the valve with a spanner, holding the tap body steady. Take the old washer or cartridge to the shop: cartridges have to match exactly.'],
  ['check', 'Refit and test', 'Wipe off any limescale, fit the new part and tighten it gently. Turn the water back on slowly and check for drips, including under the sink.'],
])}
<p>For a hot tap, check the isolation valve really has stopped the flow. Hot water from a storage cylinder may have its own valve, so the main stop tap won't always stop it straight away. If hot water keeps coming, put the tap back together and call a plumber.</p>
<p><strong>Don't just turn the tap off harder.</strong> It crushes the washer, can damage the metal seat underneath, and the drip comes back worse.</p>
<h2>London's hard water makes taps drip sooner</h2>
<p>London and Croydon have hard water. Limescale builds up on washers, seats and cartridges and stops them closing properly. If a new washer drips within weeks, the metal seat it presses on may be rough or pitted. A plumber can often smooth it with a reseating tool. Cardiff's water is much softer, so there it's more likely to be plain wear.</p>
<h2>Repair or replace? A quick guide</h2>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">When to repair a dripping tap and when to replace it</caption><thead><tr><th scope="col">What you find</th><th scope="col">Best choice</th></tr></thead><tbody>
<tr><td>First drip, tap in good condition</td><td>Repair: new washer or cartridge</td></tr>
<tr><td>Drips again weeks after a new washer</td><td>Repair: have the seat checked</td></tr>
<tr><td>You can't find a matching cartridge</td><td>Replace</td></tr>
<tr><td>Cracked, badly corroded or leaking in more than one place</td><td>Replace</td></tr>
<tr><td>You're redoing the kitchen or bathroom soon</td><td>Repair now, replace with the rest</td></tr>
</tbody></table></div>
<p>If you replace it, check three things before you buy: how many holes your sink or basin has, the size of the tap's connections, and whether it suits your water pressure. Some mixers need higher pressure than a tank-fed system gives.</p>
<h2>Stop and call a plumber if</h2>
<ul>
<li>the isolation valve or stop tap won't turn, or leaks when you touch it</li>
<li>a nut is seized and the whole tap starts to twist</li>
<li>it still drips after a new washer or cartridge</li>
<li>water is coming from under the sink, or from a hose or pipe</li>
<li>it's a boiling water tap, or a shower or bath valve set into the wall</li>
</ul>
<h2>Can it wait?</h2>
<p>A slow drip isn't an emergency, but it's worth fixing soon. It can waste thousands of litres a year, which you pay for if you're on a meter, and it leaves limescale stains on the basin. It's a good job to book ahead, at a normal daytime price. See <a href="/blog/emergency-plumber-vs-booking-ahead/">when you need an emergency plumber and when you can book ahead</a>.</p>
<h2>Renting? Who fixes a dripping tap</h2>
<p>Usually the landlord, who is normally responsible for keeping basins, sinks, baths and the water pipes in repair. Report it in writing with a photo or short video. Landlords: check every tap as part of your <a href="/blog/landlord-checklist-between-tenants/">between-tenants checklist</a>, when the home is empty and several small jobs can be done in one visit.</p>
<h2>Typical prices</h2>
<p>In London and Croydon, typical prices for tap jobs are:</p>
${h.prices('plumber', 'london', ['fix-leak', 'replace-tap', 'outside-tap'])}
<p>You buy the new tap, and the price is for the labour. In Cardiff, replacing a tap is typically about {job:plumber/replace-tap/cardiff}. To book, see <a href="/plumber/london/tap-replacement/">tap replacement in London</a>, <a href="/plumber/cardiff/tap-replacement/">in Cardiff</a> or <a href="/plumber/croydon/">plumbers in Croydon</a>. Got a toilet that won't stop running as well? Read <a href="/blog/toilet-running-leaking-or-blocked/">what you can fix yourself</a>.</p>`,
    faqs: [
      ['Why is my tap dripping when it is turned off?', 'Usually a worn rubber washer (on taps that take several turns) or a worn ceramic cartridge (on quarter-turn and lever taps). Limescale can also stop either one closing properly.'],
      ['Can I fix a dripping tap myself?', 'Often, yes, if you can turn the water off and get the matching part. Stop and call a plumber if a valve or nut is seized, or if it still drips after the new part goes in.'],
      ['Is it better to repair or replace a dripping tap?', 'Repair it if the tap is in good condition and the part is available. Replace it if it is cracked or corroded, leaks in more than one place, or you cannot get a matching cartridge.'],
      ['How much does it cost to replace a tap in London?', 'Typically about {job:plumber/replace-tap/london} for the labour. You buy the tap yourself.'],
      ['Should a landlord fix a dripping tap?', 'Usually, yes. Landlords are normally responsible for keeping sinks, basins, baths and water pipes in repair. Report it in writing with a photo.'],
    ],
  },
  {
    slug: 'roof-leaking-in-rain',
    cardPhoto: 'rain-on-roof-tiles',
    seoTitle: 'Roof leaking in the rain? What to do first',
    seoDescription: 'What to do in the first 10 minutes when your roof leaks, how to tell a roof leak from a pipe leak, how to find where rain gets in, and who to call in a flat.',
    title: 'Roof leaking in the rain? What to do first, and how to tell where it’s coming in',
    description: 'What to do in the first 10 minutes when your roof leaks, how to tell a roof leak from a pipe leak, how to find where the rain gets in, and who to call if you live in a flat.',
    date: '2026-12-15',
    trade: 'roofer',
    image: { eyebrow: 'Guide · Roofing', icons: ['roofer', 'shield', 'check'], alt: 'Fixmet guide: what to do when your roof leaks in the rain' },
    body: (h) => `
<p><strong>Catch the water, keep away from wet electrics, and stay off the roof.</strong> A roofer usually can't make a lasting repair in heavy rain, so your first job is to limit the damage inside and work out where the water is coming from. It may not be the roof at all: a leaking pipe can look exactly the same from the room below. Here's what to do now, and how to tell the two apart.</p>
<h2>The first 10 minutes</h2>
${h.steps('What to do when water comes through the ceiling', [
  ['electrician', 'Think about electrics first', 'If water is near a light or socket, don’t touch it or its switch. Turn the power off at the fuse box, only if you can reach it safely and it’s dry.'],
  ['close', 'Keep clear of a bulging ceiling', 'A sagging ceiling can be holding a lot of water and may come down. Keep everyone, including pets, out of the room below it.'],
  ['shield', 'Catch the drips', 'Use a bucket with an old towel in the bottom to stop splashes. Move furniture and rugs, and cover what you can’t move.'],
  ['camera', 'Take photos and video', 'The drip, the stain and anything you can see from the ground outside. They help the roofer, and your insurer.'],
  ['phone', 'Call for help', 'If water is pouring in or the ceiling is bulging, don’t wait for the rain to stop before you call.'],
])}
<h2>Is it the roof or a pipe?</h2>
<p>Getting this right saves you paying the wrong person to come out.</p>
<div class="panel"><table class="prices prices--text"><caption class="sr-only">How to tell a roof leak from a leaking pipe</caption><thead><tr><th scope="col">What you notice</th><th scope="col">Points to</th></tr></thead><tbody>
<tr><td>Starts during or soon after rain, then stops</td><td>The roof or gutter</td></tr>
<tr><td>Only happens when the wind blows from one side</td><td>Flashing, or slipped tiles</td></tr>
<tr><td>Carries on in dry weather</td><td>A pipe or tank</td></tr>
<tr><td>Appears after someone has a bath or shower</td><td>A waste pipe, seal or grout</td></tr>
<tr><td>There's a bathroom, tank or pipes above it</td><td>Check the plumbing first</td></tr>
<tr><td>Widespread drips in the loft on cold, dry mornings</td><td>Condensation</td></tr>
</tbody></table></div>
<p>If it looks like a pipe, turn off the stop tap. If the drip slows, you need a plumber: see <a href="/plumber/london/leak-repair/">leak repair in London</a>, or <a href="/blog/hidden-water-leak/">how to check for a hidden leak</a>.</p>
<h2>How to find where the rain gets in</h2>
${h.roofLeak()}
<p>Water can travel a long way along felt and timber before it drips. Look higher up the slope than the stain.</p>
<ul>
<li><strong>From the loft</strong>, if it's safe: take a torch and stand only on the joists or proper boards, never on the plasterboard between them. Look for wet timber, dark trails and daylight. Follow the trail uphill. Don't go up if water is near the wiring.</li>
<li><strong>From the ground:</strong> look for slipped or missing tiles, lifted lead around the chimney, and gutters overflowing. Binoculars or a phone camera on zoom help.</li>
<li><strong>Mark it:</strong> note how far the wet spot is from an outside wall and the chimney, so the roofer can find the same place from outside.</li>
</ul>
<h2>The usual causes</h2>
<ul>
<li><strong>Slipped, cracked or missing tiles or slates</strong>, often after high winds.</li>
<li><strong>Flashing</strong> that has lifted or split, around chimneys, skylights and where an extension meets the house.</li>
<li><strong>Loose ridge tiles</strong> or cracked mortar along the top of the roof.</li>
<li><strong>Blocked valleys and gutters</strong>, which push water back under the tiles. See <a href="/blog/blocked-gutters-signs-and-risks/">the signs of blocked gutters</a>.</li>
<li><strong>Split felt or failed seams</strong> on a flat roof. If it's over the garage, see <a href="/blog/leaking-garage-roof/">leaking garage roofs</a>.</li>
</ul>
${h.photo('rain-on-roof-tiles', 'Rain running down a tiled roof and over the edge', 'Heavy, wind-driven rain finds gaps that a light shower never reaches, so some roofs only leak in storms.')}
<h2>What not to do</h2>
<ul>
<li><strong>Don't go on the roof</strong>, or up a ladder in wind or rain.</li>
<li><strong>Don't seal it from the inside.</strong> It traps the water, which then finds another way through.</li>
<li><strong>Don't switch the lights back on</strong> in that room until an electrician has checked any fitting that got wet.</li>
<li><strong>Don't ignore it once it dries.</strong> Wet insulation and timber stay wet long after the ceiling looks dry.</li>
</ul>
<h2>Live in a flat? Tell the right person first</h2>
<p>If you own a flat, the roof usually belongs to the freeholder or a residents' company, even if you're on the top floor. Report the leak to the managing agent in writing, with photos, and say if it's urgent. Check your lease before you book anyone yourself: you may not get the money back. If the water comes from the flat above, tell your neighbour as well.</p>
<p>If you rent, tell your landlord or agent straight away. Repairs to the roof are normally the landlord's responsibility.</p>
<h2>What a roofer will do</h2>
<p>In bad weather the first visit is often to make it safe, for example with a sheet over the damaged area. The lasting repair usually waits for a dry spell, because many materials won't stick or set on a wet roof and it isn't safe to work up there. Then they'll trace the entry point, replace tiles or flashing, and check the felt and timber underneath. Scaffolding, if it's needed, adds to the cost.</p>
<h2>Will insurance pay?</h2>
<p>Buildings insurance often covers sudden storm damage, but not usually wear and tear or poor upkeep. Call your insurer early, ask before you agree to permanent repairs, and keep your photos and receipts. Reasonable emergency work to stop more damage is usually fine, but check with them.</p>
<h2>Typical prices</h2>
<p>Roofing jobs are hard to price exactly from photos, so these are guide prices, not fixed ones. The roofer confirms the price when they see the roof. In London and Croydon:</p>
${h.prices('roofer', 'london', ['roof-leak', 'slipped-tiles', 'make-safe', 'roof-inspection'])}
<p>See <a href="/roofer/london/roof-leak-repair/">roof leak repair in London</a>, <a href="/roofer/croydon/roof-leak-repair/">in Croydon</a> or <a href="/roofer/cardiff/roof-leak-repair/">in Cardiff</a> for local guide prices and to book.</p>`,
    faqs: [
      ['What should I do first if my roof is leaking?', 'Keep away from wet electrics and any bulging ceiling, catch the water, move what you can and take photos. Do not go on the roof. If water is pouring in or the ceiling is sagging, call for help straight away.'],
      ['How do I know if it is the roof or a pipe?', 'A roof leak follows the rain. A leak that carries on in dry weather, or appears after someone uses the bath or shower, is more likely to be plumbing. Turning off the stop tap helps you check.'],
      ['Can a roofer fix a leak while it is raining?', 'They can often make it safe with a temporary cover if the weather allows. The lasting repair usually waits for a dry spell, because many materials will not stick to a wet roof.'],
      ['Who pays for a roof leak in a flat?', 'Usually the freeholder or residents\' company arranges it and shares the cost through the service charge. Check your lease and report it to the managing agent in writing.'],
      ['Does home insurance cover a leaking roof?', 'Often if a storm caused sudden damage, but not usually for wear and tear or poor upkeep. Call your insurer early and keep photos and receipts.'],
    ],
  },
];

// The 14 jobs in the UK Home Repair Price Index. The post's address
// has no year, so links to it stay right when the prices are rechecked.
const INDEX_JOBS = [
  ['plumber', 'fix-leak'],
  ['plumber', 'unblock-drain'],
  ['plumber', 'replace-tap'],
  ['electrician', 'socket-switch'],
  ['electrician', 'eicr'],
  ['electrician', 'fuse-box'],
  ['cleaner', 'deep-clean-2bed'],
  ['cleaner', 'eot-2bed'],
  ['handyman', 'tv-mount'],
  ['carpenter', 'hang-door-softwood'],
  ['gutter-cleaning', 'clean-semi'],
  ['roofer', 'slipped-tiles'],
  ['window-cleaner', 'outside-semi'],
  ['removals', 'move-2bed'],
];
