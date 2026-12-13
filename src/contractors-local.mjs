// 10 local trade x city contractor recruitment pages served at /contractors/<slug>/.
// Each page carries distinct local housing, demand, onboarding doc and FAQ copy,
// plus a live take-home table pulled directly from src/price-guides.json via build.mjs.

export const contractorRoles = [
  {
    slug: 'plumber-cardiff',
    trade: 'plumber',
    town: 'cardiff',
    title: 'Plumber jobs in Cardiff | Keep 80–90% per job | Fixmet',
    description: 'Get Cardiff plumbing jobs sent to your phone with photos and fixed pay upfront. Zero lead fees for plumbers covering CF postcodes. Payouts via Stripe.',
    h1: 'Plumber jobs in <span class="accent">Cardiff</span>',
    eyebrow: 'Cardiff · CF10–CF24',
    heroLead: 'Take local plumbing repairs across Cardiff with customer photos attached and your payout shown before you accept. Keep 80% as standard, or up to 90% on lowered-fee offers — zero lead charges.',
    jobKeys: ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'outside-tap', 'fit-radiator'],
    demandHeading: 'Where Cardiff plumbing work comes from',
    demandParagraphs: [
      'Cardiff jobs lean heavily toward Victorian and Edwardian red-brick terraces in Roath, Cathays, Canton and Riverside, where ageing stopcocks, trap leaks under galley sinks and tight upstairs bathroom pipework create steady weekday demand. Student lets along Crwys Road and Albany Road keep toilet cistern repairs, dripping taps and slow waste traps moving all year.',
      'Closer to the waterfront, Cardiff Bay and Penarth Marina apartments generate predictable indoor maintenance — dual-flush valve swaps, mixer-tap cartridges and radiator bleed/valve replacements where parking permits and concierge access are noted upfront in the job card. No gas or boiler work is dispatched through Fixmet, keeping requests focused on wet plumbing.'
    ],
    localWhy: [
      ['Paid per repair, not per lead', 'See photos of the leak, tap or cistern alongside your exact net payout before tapping Accept. Passing on an offer costs nothing.'],
      ['Compact CF postcode runs', 'Filter availability around central Cardiff, Llanishen, Whitchurch or Penarth Road so you avoid crossing the M4 in rush hour.'],
      ['No gas registration needed', 'Work covers wet plumbing, drainage clears, radiators and sanitaryware. Fixmet never dispatches Gas Safe or boiler installations.'],
      ['Prompt Stripe Connect settlements', 'Funds clear automatically once the homeowner signs off, or 24 hours after job completion if they have not queried it.']
    ],
    docsHeading: 'Documents to onboard in Cardiff',
    docs: [
      'Valid UK driving licence or passport plus proof of right to work in the UK',
      'Recent UK proof of address (utility bill or bank statement under 3 months old)',
      'Public liability insurance certificate covering £1m+ for domestic plumbing repairs',
      'Asbestos awareness certificate and G3 unvented ticket (G3 required only if taking unvented cylinder work)'
    ],
    faqs: [
      ['How much can a self-employed plumber earn per job in Cardiff?', 'On Fixmet, a booked Cardiff tap swap sits around {job:plumber/replace-tap/cardiff} customer price, while an external drain clear averages {job:plumber/external-drain/cardiff}. You keep 80% at the 20% standard fee, or 90% on 10% lowered-rate slots, plus trade parts approved by the customer.'],
      ['Do Cardiff plumbers cover student lets and Cardiff Bay flats?', 'Yes. Landlord-authorised toilet repairs, trap leaks and radiator swaps across Cathays, Roath and Cardiff Bay are regular bookings, with parking notes shown upfront.'],
      ['Is boiler servicing or Gas Safe work included on Fixmet?', 'No. All Cardiff plumbing jobs dispatched through the contractor app are cold/hot water pipework, taps, toilets, sinks, radiators and domestic drainage only.'],
      ['What happens if hidden pipework makes a Roath terrace repair bigger?', 'Send an updated variation price directly inside the contractor app with photos and a brief reason before proceeding. The customer must approve any extra before you do the work.']
    ]
  },
  {
    slug: 'electrician-cardiff',
    trade: 'electrician',
    town: 'cardiff',
    title: 'Electrician jobs Cardiff | Paid per job | Fixmet',
    description: 'Join Fixmet Contractors as a Cardiff electrician. Accept local EICRs, fault-finding and consumer unit work across South Wales with clear net payouts.',
    h1: 'Electrician jobs in <span class="accent">Cardiff</span>',
    eyebrow: 'Cardiff · Part P &amp; EICR work',
    heroLead: 'Fill gaps between rewires across Cardiff and the Vale with pre-priced fault finding, socket swaps, landlord EICRs and consumer unit upgrades. Zero lead credits to buy.',
    jobKeys: ['socket-switch', 'light-fitting', 'tripping-fuse', 'new-socket', 'eicr', 'fuse-box'],
    demandHeading: 'Consistent electrical demand across South Wales',
    demandParagraphs: [
      'Wales’s Renting Homes (Wales) Act requires five-year EICRs across private rentals, driving continuous inspection and remedial work through Cathays, Pontcanna, Adamsdown and Grangetown. Homeowners in Llanishen, Cyncoed and Lisvane regularly book outdoor weatherproof sockets, pendant replacements and EV charger circuits.',
      'Older bay-fronted terraces often run dated consumer units or mixed ring mains that trigger nuisance RCD trips, giving qualified sparks profitable diagnostic visits without driving out to write free evening estimates.'
    ],
    localWhy: [
      ['Pre-scoped electrical photos', 'Inspect pictures of the consumer unit, scorched faceplate or room layout before committing a van slot anywhere in CF postcodes.'],
      ['Weekend &amp; emergency uplifts', 'Choose instant emergency callouts or planned daytime slots; any extra fee applies automatically with no haggling at the door.'],
      ['Part P work kept compliant', 'EICRs, new circuits and consumer unit swaps match your registered competent person scheme credentials straight in the app.'],
      ['Fast parts variation workflow', 'Need an extra RCBO or deep backbox? Submit the trade-price variation inside the app for instant customer sign-off.']
    ],
    docsHeading: 'Credentials required for Cardiff sparks',
    docs: [
      'UK passport or driving licence plus right-to-work verification',
      'NICEIC, NAPIT or ELECSA registration details for self-certifying Part P work',
      '18th Edition Wiring Regulations (BS 7671) and asbestos awareness certificate',
      'Public liability insurance (£1m+ cover) and test-equipment calibration readiness'
    ],
    faqs: [
      ['What does a typical Cardiff EICR or fuse box job pay an electrician?', 'Customer prices in Cardiff sit near {job:electrician/eicr/cardiff} for a 2–3 bed EICR and around {job:electrician/fuse-box/cardiff} for a consumer unit swap. You keep 80% under the standard 20% fee, rising to 90% on lowered 10% rate windows.'],
      ['Can I restrict my Cardiff jobs to fault finding and small installations?', 'Yes. You inspect each incoming job brief — socket, light, tripping MCB or EICR — and decide individually whether to accept.'],
      ['How quickly are Renting Homes Wales EICRs settled?', 'Once you finish the inspection and close out the job in the app, Stripe Connect releases your payout upon customer confirmation or within 24 hours.'],
      ['Are there monthly fees or quote fees in CF postcodes?', 'Never. Creating an account is free, turning online costs nothing, and declined offers carry zero penalty.']
    ]
  },
  {
    slug: 'gutter-cleaner-cardiff',
    trade: 'gutter-cleaning',
    town: 'cardiff',
    title: 'Gutter cleaning jobs in Cardiff | Fixmet Contractors',
    description: 'Pick up residential gutter clearing, downpipe unblockings and uPVC joint repairs across Cardiff without doorknocking or paid lead sites.',
    h1: 'Gutter cleaner jobs in <span class="accent">Cardiff</span>',
    eyebrow: 'Cardiff &amp; Vale · Seasonal &amp; repair work',
    heroLead: 'Turn rainy South Wales weather into booked gutter clears, moss removals and leaking union repairs across Cardiff terraces, semis and three-storey townhouses.',
    jobKeys: ['clean-terrace', 'clean-semi', 'clean-detached', 'clean-three-storey', 'gutter-joint', 'downpipe-m'],
    demandHeading: 'Why Cardiff keeps gutter specialists busy all year',
    demandParagraphs: [
      'Cardiff’s coastal Atlantic rainfall combined with leafy avenues around Roath Park, Bute Park, Pontcanna and Rhiwbina packs roof valleys and box gutters with moss and autumn sycamore leaves. Continuous shared guttering across Victorian terraces causes regular overflows onto pebble-dash and brick walls.',
      'Many homeowners only notice an issue when water stains the upstairs lintel — meaning requests frequently bundle a full perimeter vac clean with sealing a perished rubber union bracket or unblocking a swan-neck downpipe.'
    ],
    localWhy: [
      ['House type verified upfront', 'Every offer tells you whether the property is a terrace, semi, detached or three-storey home so you bring the right vac poles or ladders.'],
      ['Clear repair upsell path', 'Spot a cracked downpipe shoe or rotten fascia bracket on site? Price the repair cleanly in-app and wait for tap-to-approve.'],
      ['Clustered local rounds', 'Accept afternoon fills near Whitchurch, Birchgrove or St Mellons right alongside your existing exterior maintenance route.'],
      ['Zero wasted quoting journeys', 'Front-and-back elevation photos mean you do not spend evenings driving past properties just to count storeys.']
    ],
    docsHeading: 'Onboarding kit &amp; paperwork',
    docs: [
      'Photo ID, UK right to work and current UK address document',
      'Public liability insurance (minimum £1m cover for working at height)',
      'Your own gutter vacuum, standoff ladders and inspection pole/camera setup',
      'Lower-tier or upper-tier waste carrier licence if you bag and remove green waste off-site'
    ],
    faqs: [
      ['What are typical customer job prices for Cardiff gutter clears?', 'Cardiff terraced clears run around {job:gutter-cleaning/clean-terrace/cardiff}, semis about {job:gutter-cleaning/clean-semi/cardiff} and three-storey homes near {job:gutter-cleaning/clean-three-storey/cardiff}. Contractors earn 80%–90% depending on active fee tier.'],
      ['Do I need scaffolding to work on Fixmet Cardiff gutter jobs?', 'Standard two- and three-storey residential gutter jobs are cleared using ground-based gutter vacuums or safe ladder work. Jobs needing scaffolding are priced or declined transparently before starting.'],
      ['What if a neighbour shares the cast-iron guttering on a terrace?', 'Fixmet advises homeowners to get permission beforehand, and if access stops at the boundary, note it with photos in the job log.'],
      ['Does Fixmet send exterior cleaning leads outside autumn?', 'Yes — winter storm overflows, spring blossom debris and dripping uPVC joints keep bookings steady across 12 months.']
    ]
  },
  {
    slug: 'handyman-cardiff',
    trade: 'handyman',
    town: 'cardiff',
    title: 'Handyman jobs in Cardiff | Direct work | Fixmet',
    description: 'Steady TV mounting, flat-pack assembly, curtain poles, lock changes and odd-job repairs in Cardiff. Pre-priced jobs straight to Fixmet Contractors.',
    h1: 'Handyman jobs in <span class="accent">Cardiff</span>',
    eyebrow: 'Cardiff · Multi-trade repairs',
    heroLead: 'Take pre-priced odd jobs — TV brackets, flat-pack furniture, blind rails, bathroom resealing and lock swaps — across Cardiff homes without spending Sundays quoting small tasks.',
    jobKeys: ['minor-fix', 'tv-mount', 'flat-pack', 'shelves-few', 'lock-change', 'reseal'],
    demandHeading: 'Everyday multi-trade jobs across Cardiff postcodes',
    demandParagraphs: [
      'Busy professionals in Pontcanna, Heath and Cardiff Bay constantly need two-hour jobs knocked out cleanly: heavy mirror hanging into plasterboard, bath-to-tile silicone resealing, Pax wardrobe builds or Euro-cylinder lock changes after moving in.',
      'Traditional quoting kills the margin on £65–£130 handyman visits. With Fixmet, homeowners upload pictures of the wall, wardrobe box or worn seal, confirm the upfront fixed price, and hand the job straight to an available multi-trader nearby.'
    ],
    localWhy: [
      ['No half-hour quote visits', 'Photos show masonry vs stud walls and flat-pack box counts before you set off from your previous job.'],
      ['Stack short jobs in one postcode', 'Combine morning TV mounting in Canton with afternoon shelving in Llandaff for full productive days.'],
      ['Scheduled around your week', 'Toggle online when your calendar has gaps — keep regular private clients while using Fixmet for infills.'],
      ['Materials stay separate', 'Customer-approved anchors, heavy-duty wall plugs or new silicone cartridges add smoothly at trade cost.']
    ],
    docsHeading: 'What Cardiff handymen need to join',
    docs: [
      'Passport or UK driving licence and proof of right to work in the UK',
      'Proof of home address matching your Stripe payout registration',
      'Public liability insurance certificate (£1m+ cover)',
      'Your own cordless drills, stud finder, spirit levels, multi-tool and hand tool kit'
    ],
    faqs: [
      ['What do typical Cardiff handyman tasks pay on Fixmet?', 'Customer prices sit around {job:handyman/tv-mount/cardiff} for TV wall mounting, {job:handyman/flat-pack/cardiff} for flat-pack assembly and {job:handyman/reseal/cardiff} for bath resealing. Your share is 80% standard (or 90% on 10% lowered-fee windows).'],
      ['What if a stud wall cannot hold a heavy swivel TV bracket without extra timber?', 'Photograph the wall inside the app and send a fair variation before drilling; the homeowner approves or declines in-app.'],
      ['Can I decline painting or heavy outdoor tasks and stick to indoor fixes?', 'Yes. Each offer card lists the exact scope and photos — only tap Accept on jobs matching your tools and van stock.'],
      ['How fast do Stripe Connect payouts arrive in my bank?', 'Payout triggers immediately on customer approval or automatically 24 hours after marking the visit finished.']
    ]
  },
  {
    slug: 'cleaner-cardiff',
    trade: 'cleaner',
    town: 'cardiff',
    title: 'Cleaner jobs in Cardiff | Keep 80–90% | Fixmet',
    description: 'Flexible domestic deep cleans, oven cleans and end-of-tenancy cleaning jobs across Cardiff. Bring your supplies, pick your slots and earn direct payouts.',
    h1: 'Cleaner jobs in <span class="accent">Cardiff</span>',
    eyebrow: 'Cardiff · Domestic &amp; EOT',
    heroLead: 'Accept high-value end-of-tenancy cleans, two-bed deep cleans and oven degreases across Cardiff & the Bay on days that suit your schedule — never pay agency intro fees.',
    jobKeys: ['regular-clean', 'deep-clean-2bed', 'eot-2bed', 'eot-3bed', 'oven-clean', 'after-builders'],
    demandHeading: 'Peak cleaning turnovers across Cardiff',
    demandParagraphs: [
      'Cardiff’s massive student and young-renter turnover creates intense demand for deep cleans and inventory-ready end-of-tenancy packages in Cathays, Roath and Cardiff Bay apartments. Between changeover peaks, working families in Whitchurch, Cyncoed and Penarth book one-off spring deep cleans and double-oven degreases.',
      'Unlike hourly domestic agencies that clip recurring margins indefinitely, Fixmet matches you to pre-paid deep cleans, after-builders dusts and move-out cleans with property room counts confirmed in advance.'
    ],
    localWhy: [
      ['High-value deep &amp; move-out tickets', 'Move beyond minimum-wage hourly cleans with {job:cleaner/eot-2bed/cardiff} 2-bed and {job:cleaner/eot-3bed/cardiff} 3-bed end-of-tenancy jobs.'],
      ['Supplies baked into pricing', 'Bring your preferred vacuum, steam mop and eco degreasers without hiding receipts — supply effort is built into job rates.'],
      ['Work solo or as your own firm', 'Accept morning slots between school runs or fill whole days across central Cardiff flats.'],
      ['No invoice chasing from landlords', 'Tenants and homeowners pre-authorise their card before you step through the front door.']
    ],
    docsHeading: 'Requirements for Cardiff cleaners',
    docs: [
      'Valid photo ID (passport or BRP/driving licence) and UK right-to-work share code if applicable',
      'Proof of UK address under 3 months old',
      'Your own domestic cleaning kit, vacuum cleaner and sprays (Fixmet does not supply consumables)',
      'Optional DBS check and public liability insurance — helpful to upload for homeowner confidence'
    ],
    faqs: [
      ['How much do Fixmet cleaning jobs charge customers in Cardiff?', 'Typical Cardiff deep cleans run near {job:cleaner/deep-clean-2bed/cardiff}, 2-bed end-of-tenancy cleans near {job:cleaner/eot-2bed/cardiff} and single oven cleans around {job:cleaner/oven-clean/cardiff}. You keep 80% standard or 90% during 10%-fee promotions.'],
      ['Do I need public liability insurance to join as a cleaner in Cardiff?', 'Public liability cover is not mandatory to apply as a cleaner, though uploading active cover (and any basic DBS certificate) helps win customer trust faster.'],
      ['What if a student house in Cathays is twice as dirty as described?', 'Take clear photos before starting and raise an extra-hours variation through the app so you never scrub unpaid overtime.'],
      ['Can I pick only daytime Monday–Friday bookings?', 'Yes. Go online purely during hours you want to work and pass on weekends or evenings freely.']
    ]
  },
  {
    slug: 'plumber-london',
    trade: 'plumber',
    town: 'london',
    title: 'Plumber jobs in London | Local fixed-price work | Fixmet',
    description: 'Join Fixmet Contractors across Greater London boroughs. Accept local tap, toilet, leak and drainage jobs with photos upfront — zero lead fees.',
    h1: 'Plumber jobs in <span class="accent">London</span>',
    eyebrow: 'Greater London · Zones 1–6',
    heroLead: 'Cut dead mileage between jobs. Get fixed-price London plumbing offers matched tightly to your chosen boroughs — from Camden and Hackney to Wandsworth and Greenwich.',
    jobKeys: ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'burst-pipe', 'power-flush'],
    demandHeading: 'Targeted borough runs instead of London-wide traffic',
    demandParagraphs: [
      'Victorian conversions in Camden, Islington and Hackney throw up constant trap leaks, concealed-cistern failures and seized isolating valves, while high-pressure flats across Tower Hamlets, Lambeth and Southwark demand fast monobloc mixer swaps and burst flexi-hose rescues.',
      'Traditional lead platforms charge £25–£40 per shared enquiry across half of London before you even know if the customer has a realistic budget. Fixmet locks the customer’s payment method first and limits offers to tradespeople within tight local travel distance.'
    ],
    localWhy: [
      ['Borough-controlled job filtering', 'Accept work close to your patch — whether North London terraces, East London conversions or South West family homes.'],
      ['Clear upfront London rates', 'London pricing reflects travel, parking realities and local firm rates rather than undercut national averages.'],
      ['Photos show access before driving', 'Spot boxed-in macerators, high-floor flats or tight under-sink cabinets from photos before committing your afternoon.'],
      ['100% of tips + zero subscriptions', 'Keep every pound of customer tips plus 80%–90% of the labour value, with no monthly directory fees.']
    ],
    docsHeading: 'Documentation for London plumbers',
    docs: [
      'UK driving licence or passport and right-to-work verification',
      'UK proof of address and active bank account for Stripe Connect payouts',
      'Public liability insurance certificate (£1m+ minimum cover)',
      'Asbestos awareness certificate plus G3 unvented qualification only if accepting unvented cylinder tasks'
    ],
    faqs: [
      ['What are customer plumbing prices in London on Fixmet?', 'Simple London leaks run around {job:plumber/fix-leak/london}, blocked sinks or toilets near {job:plumber/unblock-drain/london} and burst pipes about {job:plumber/burst-pipe/london}. Contractors take home 80% standard (or 90% on 10%-fee offers).'],
      ['How are congestion charges or visitor parking handled in Zone 1–3?', 'Parking arrangements are noted cleanly, and unforeseen congestion or permit expenses that apply directly to the job can be agreed before starting via variation.'],
      ['Does Fixmet send boiler breakdowns or gas work in London?', 'No. Requests stay strictly within wet plumbing, cisterns, taps, radiators, power flushes and domestic drainage.'],
      ['Can an experienced London plumber join without leaving private clients?', 'Yes — Fixmet acts as flexible overflow when an afternoon job finishes early or a morning slot cancels.']
    ]
  },
  {
    slug: 'electrician-london',
    trade: 'electrician',
    town: 'london',
    title: 'Electrician jobs London | Direct work | Fixmet',
    description: 'Part P fault finding, EICRs, EV chargers and consumer units across Greater London. Get pre-priced electrical work with zero lead costs on Fixmet.',
    h1: 'Electrician jobs in <span class="accent">London</span>',
    eyebrow: 'Greater London · Faults, EICRs &amp; EVs',
    heroLead: 'Win high-intent London electrical work — tripping RCBO diagnostics, 5-year landlord EICRs, fuse-board swaps and home EV chargers — with customer cards verified first.',
    jobKeys: ['socket-switch', 'tripping-fuse', 'new-socket', 'eicr-flat', 'eicr', 'ev-charger'],
    demandHeading: 'Where London electrical demand concentrates',
    demandParagraphs: [
      'Greater London’s dense private rented sector keeps flat EICRs, C2 remedial swaps and emergency tripping-circuit calls active across every borough — especially Victorian mansion blocks in Hammersmith &amp; Fulham, HMOs in Newham and Brent, and converted flats in Clapham and Walthamstow.',
      'Outer boroughs like Barnet, Bromley and Richmond also see high demand for Type 2 home EV chargers, garden power circuits and full 18th Edition SPD/RCBO board upgrades where homeowners prefer transparent fixed pricing over day-rate guesswork.'
    ],
    localWhy: [
      ['Card-held emergency callouts', 'Instant fault-finding calls in London trigger a higher daytime rate automatically with the customer’s card already authorised.'],
      ['Inspection of board photos first', 'View existing consumer unit labels and accessories in photos before travelling through London traffic.'],
      ['Built for Part P compliance', 'Only qualified scheme members take notifiable consumer unit, new-circuit and EV charger bookings.'],
      ['No race-to-the-bottom bidding', 'Fixed platform rate ranges stop rogue uncertified handymen underquoting qualified London sparks.']
    ],
    docsHeading: 'Onboarding documents for London sparks',
    docs: [
      'Photo ID, UK right-to-work verification and current address check',
      'NICEIC, NAPIT or ELECSA registration for domestic Part P self-certification',
      '18th Edition Wiring Regulations (BS 7671) and asbestos awareness training',
      'Public liability insurance certificate with at least £1m indemnity cover'
    ],
    faqs: [
      ['What do London EICRs and EV charger jobs cost customers on Fixmet?', 'A London studio/1-bed flat EICR sits near {job:electrician/eicr-flat/london}, a 2–3 bed EICR around {job:electrician/eicr/london} and an EV charger install around {job:electrician/ev-charger/london}. You retain 80%–90% depending on the active service fee tier.'],
      ['Do landlords use Fixmet in London for C2 remedial follow-up works?', 'Yes. When an EICR reveals faulty sockets or missing bonding, submit a variation with photos so the landlord can approve the fix straight away.'],
      ['Do I pay anything for alerts sent when I am offline?', 'No. Alerts only ring when you switch Online, and passing on an alert carries zero charge.'],
      ['When does my payout reach my business or sole-trader account?', 'Stripe Connect settles within 24 hours of job completion, or sooner as soon as the client confirms satisfaction in the app.']
    ]
  },
  {
    slug: 'cleaner-london',
    trade: 'cleaner',
    town: 'london',
    title: 'Cleaner jobs in London | Keep 80–90% | Fixmet',
    description: 'Direct London end-of-tenancy, deep clean, oven and after-builders jobs with upfront pay and zero franchise cuts. Set your own hours across London boroughs.',
    h1: 'Cleaner jobs in <span class="accent">London</span>',
    eyebrow: 'Greater London · Deep &amp; EOT',
    heroLead: 'Take high-paying London end-of-tenancy cleans, after-builders scrubs and deep flat refreshes in boroughs near you — pre-paid, photo-scoped and settled directly to your bank.',
    jobKeys: ['regular-clean', 'deep-clean-2bed', 'eot-1bed', 'eot-2bed', 'oven-double', 'after-builders'],
    demandHeading: 'Fast-moving London tenancy &amp; deep clean market',
    demandParagraphs: [
      'At the end of every month across Canary Wharf, Stratford, Battersea, Kensington and Camden, renters rush to clear deposit checkouts while landlords turn flats around between tenancies. Pre-priced 1-bed and 2-bed end-of-tenancy bookings — often paired with double-oven degreasing — create strong full-day earnings.',
      'Refurbishments across Victorian terraces and new-build developments also trigger heavy after-builders dust cleans, letting experienced cleaners with their own HEPA vacuums earn proper London rates without losing half their week to agency commissions.'
    ],
    localWhy: [
      ['Pre-checked London flat sizes', 'See bedroom/bathroom count and kitchen oven type before accepting so two-person teams or solo pros gauge hours accurately.'],
      ['Stick to Zones near home', 'Pick offers within your short bus or Tube commute instead of hauling equipment across town.'],
      ['Higher-ticket deep cleans', 'Move-out packages like {job:cleaner/eot-2bed/london} customer value pay far better than basic two-hour regular cleans.'],
      ['Tips stay 100% yours', 'Grateful tenants and hosts can tip straight inside the app after checkout inspection, with zero platform fee taken off tips.']
    ],
    docsHeading: 'Sign-up checklist for London cleaners',
    docs: [
      'Valid passport, driving licence or UK right-to-work share code',
      'Proof of London or UK residential address under 3 months old',
      'Your own domestic cleaning equipment, cloths, degreasers and vacuum',
      'Optional public liability insurance and DBS certificate (recommended to boost client trust)'
    ],
    faqs: [
      ['How much are London end-of-tenancy and deep clean jobs priced at?', 'Customer totals sit around {job:cleaner/eot-1bed/london} for a 1-bed checkout clean, {job:cleaner/eot-2bed/london} for a 2-bed and {job:cleaner/after-builders/london} for an after-builders clean. Cleaners receive 80% standard or 90% during 10%-fee promotions.'],
      ['Who provides bin bags, oven gel and vacuum cleaners?', 'Contractors bring their own cleaning products and kit — factor consumables into the jobs you accept.'],
      ['What if a London flat is far heavier soiled than the photos showed?', 'Send clear before-work photos through the app’s variation tool before starting so extra time is approved and locked onto the card.'],
      ['Is insurance mandatory to get approved as a cleaner in London?', 'It is optional for cleaning applicants, alongside a DBS check — though ID, right to work and bank payout setup are mandatory for every account.']
    ]
  },
  {
    slug: 'plumber-birmingham',
    trade: 'plumber',
    town: 'birmingham',
    title: 'Plumber jobs Birmingham | Launch trade | Fixmet',
    description: 'Be among the first Birmingham plumbers on Fixmet. Pre-priced wet plumbing, tap, toilet and drain jobs across B postcodes with zero lead fees.',
    h1: 'Plumber jobs in <span class="accent">Birmingham</span>',
    eyebrow: 'Birmingham · Early partner rollout',
    heroLead: 'Plumbing is Fixmet’s live launch trade in Birmingham. Secure early partner priority across B postcodes — fixed-price wet plumbing, radiator swaps and drainage without paid lead credits.',
    jobKeys: ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'outside-tap', 'stopcock'],
    demandHeading: 'Birmingham plumbing launch areas &amp; housing mix',
    demandParagraphs: [
      'Fixmet opened Birmingham exclusively with plumbing first, giving early local tradespeople clean coverage across high-density suburbs like Selly Oak, Edgbaston, Harborne, Moseley, Kings Heath, Erdington and Sutton Coldfield.',
      'Shared student HMOs near the universities drive frequent toilet-fill valve swaps, blocked kitchen wastes and radiator leaks, while family semis in Hall Green, Solihull borders and Four Oaks regularly book outside garden taps, stopcock replacements and outside drain rodding.'
    ],
    localWhy: [
      ['First-mover local demand', 'Fewer contractors live in Birmingham right now means early approved plumbers see a high share of nearby offers first.'],
      ['Agreed personal rates possible', 'Under Fixmet contractor terms, early rollout partners may agree lowered service fee tiers (10%–20%) in writing for eligible jobs.'],
      ['Clean non-gas job scope', 'Taps, toilets, concealed cisterns, pipe leaks, drain unblocks and stopcocks — zero Gas Safe boiler tickets required.'],
      ['Card security before every trip', 'Homeowners across B postcodes pre-authorise payment in the Fixmet app prior to dispatch.']
    ],
    docsHeading: 'Onboarding docs for Birmingham plumbers',
    docs: [
      'Photo ID (UK passport or driving licence) and UK right-to-work verification',
      'UK residential address proof and Stripe Connect payout bank details',
      'Public liability insurance covering £1m+ for domestic plumbing work',
      'Asbestos awareness certificate and G3 ticket only if handling unvented hot-water cylinders'
    ],
    faqs: [
      ['Why is Fixmet launching Birmingham with plumbers first?', 'Plumbing is the highest-demand urgent home repair category. Launching plumbing in Birmingham ahead of other trades builds local reliability while giving early Birmingham plumbers priority access.'],
      ['What do Birmingham customers typically pay for plumbing jobs?', 'Visible leak repairs sit near {job:plumber/fix-leak/birmingham}, tap swaps around {job:plumber/replace-tap/birmingham} and outside taps near {job:plumber/outside-tap/birmingham}. You keep 80% standard or up to 90% on lowered-rate terms.'],
      ['Do I cover Sutton Coldfield or Solihull or stay central?', 'You manage your active working radius inside the app and decline jobs outside the postcodes you want on a given day.'],
      ['When are payouts cleared to my UK account?', 'After the homeowner marks the job complete, or automatically 24 hours after finish via Stripe Connect.']
    ]
  },
  {
    slug: 'plumber-croydon',
    trade: 'plumber',
    town: 'croydon',
    title: 'Plumber jobs in Croydon | South London | Fixmet',
    description: 'Local plumbing jobs across Croydon, Purley, Coulsdon and Thornton Heath on Fixmet Contractors. See photos and fixed payout upfront with zero lead fees.',
    h1: 'Plumber jobs in <span class="accent">Croydon</span>',
    eyebrow: 'Croydon · CR0–CR8 &amp; South London',
    heroLead: 'Avoid driving up into Central London every morning. Pick up pre-priced plumbing repairs closer to home across East & South Croydon, Purley, Coulsdon, Addiscombe and Sanderstead.',
    jobKeys: ['fix-leak', 'unblock-drain', 'toilet-repair', 'replace-tap', 'outside-tap', 'toilet-fit'],
    demandHeading: 'Strong suburban &amp; commuter-belt plumbing work',
    demandParagraphs: [
      'Croydon blends modern high-rise apartments around East Croydon station with 1930s semis and detached homes through Purley, Coulsdon, Shirley and South Norwood. Hard London-fringe water scales up ballcocks, cartridge taps and toilet flush seals constantly.',
      'Taking local CR0–CR8 offers keeps van fuel low and avoids central Congestion Charge headaches while still tapping Fixmet’s London rate card — delivering proper suburban margins on half-day multi-job runs.'
    ],
    localWhy: [
      ['London rate card close to home', 'Croydon uses Fixmet’s London plumbing prices without forcing you across the Thames for every leaky tap.'],
      ['Zero shared lead auctions', 'No racing four rival firms on Bark or Checkatrade to call a homeowner first — accepted offers lock exclusively to you.'],
      ['Photos &amp; distance before you roll', 'Check whether the leak is in Thornton Heath, Addiscombe or Coulsdon alongside exact net earnings before leaving home.'],
      ['Protected extras via app variation', 'If an old bath waste crumbles on removal, price the replacement cleanly in-app for tap approval first.']
    ],
    docsHeading: 'Ready to join in Croydon?',
    docs: [
      'Passport or UK driving licence and proof of right to work in the UK',
      'Recent address proof and bank verification for Stripe Connect',
      'Public liability insurance certificate (minimum £1m cover)',
      'Asbestos awareness certificate and G3 unvented qualification only if working on unvented cylinders'
    ],
    faqs: [
      ['Do Croydon plumbing jobs pay London prices?', 'Yes — Croydon shares Fixmet’s London plumbing pricing, such as around {job:plumber/fix-leak/croydon} for a visible leak repair or {job:plumber/toilet-repair/croydon} for toilet repairs, with 80%–90% going to you depending on active fee rate.'],
      ['Can I cover neighbouring Sutton, Bromley or Mitcham borders too?', 'Yes — alerts reach nearby available plumbers across adjacent South London areas when you toggle online.'],
      ['What if I only want scheduled weekday slots and no late nights?', 'Simply toggle offline outside your preferred hours; daytime booked requests never trigger overnight surprises.'],
      ['Does Fixmet take commission on tips or approved parts?', 'Homeowners can leave 100% tips tax-free of platform fee, and necessary trade parts are clearly itemised in approved variations.']
    ]
  }
];
