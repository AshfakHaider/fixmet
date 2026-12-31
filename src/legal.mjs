// Legal text for the website. Plain data so it is easy to review and edit.
// Each section: [heading, paragraphs[], optionalId]; a paragraph that is an array is a list.

export const LEGAL_UPDATED = '29 November 2026';

export const privacy = (site) => {
  const c = site.company;
  return [
    ['Who we are', [
      `${c.legalName} ("Fixmet", "we", "us") runs the Fixmet app for customers, the Fixmet Contractors app for tradespeople, and this website. We are registered in England & Wales (company no. ${c.number}) and our registered office is ${c.address}.`,
      `We are the controller of the personal data described in this policy. You can contact us about privacy at ${site.supportEmail}.`,
    ]],
    ['What we collect', [
      'Depending on how you use Fixmet, we collect:',
      [
        'Account details: your name, email address, phone number, password (stored only in a scrambled, hashed form) and, if you add one, a profile photo.',
        'Job details: the type of job, your description, photos, voice notes, the address and map location of the job, and when you want it done.',
        'Bookings and payments: prices, booking history, receipts, card holds and charges. You enter card details directly with Stripe, our payment provider. We never see or store your full card number.',
        'Messages: chats between a customer and a contractor about a job, and messages you send to our support team.',
        'Location: the customer app uses your location only when you choose to use it to find your address. The contractor app shares the contractor\'s location while they are online and during a job, including in the background while a job is active, so we can offer nearby jobs and the customer can see them arrive.',
        'Reviews and ratings that customers and contractors give each other.',
        'Device and technical data: push notification tokens, device type, app version, IP address, crash and error reports, and server logs.',
        'App usage: which screens and steps you use in our apps (for example signing up, seeing a price, booking, going online or finishing a job), with the trade and price of a job, linked to a random app ID rather than your name. We do not collect advertising IDs.',
      ],
      'If you are a contractor, we also collect your trade and experience, the areas and hours you work, identity documents, DBS (criminal record) check, insurance, trade certificates and company details, your reliability record (for example cancellations), and your bank details for payouts. Bank details are collected and held by Stripe Connect.',
    ]],
    ['How we use your data and why', [
      [
        'To provide Fixmet (performance of our contract with you): to give you a price, take bookings, find and offer jobs to nearby contractors, hold and take payments, pay contractors, run in-app chat, send notifications and receipts, and give support.',
        'To price your job (performance of contract): your description, photos and voice note are analysed by OpenAI so we can estimate the work involved. Voice notes are turned into text first. The price itself is worked out by our own rate card. Under OpenAI\'s API terms, this data is not used to train their models.',
        'To keep people safe (legitimate interests and legal obligations): to check contractors\' identity and DBS checks before they can take jobs, to review any insurance they send us, to prevent fraud and misuse, and to investigate problems and complaints. We only use DBS information to decide whether someone is suitable to work in people\'s homes, with strict access controls.',
        'To meet legal duties (legal obligation): for example keeping accounting and tax records and answering lawful requests.',
        'To improve Fixmet (legitimate interests): using combined figures such as how many quotes are booked, how often prices change and how long it takes to find a contractor. We use Google Analytics for Firebase to count how the apps are used; we do not use it for advertising or to track you across other companies\' apps or websites.',
        'Marketing: we only send marketing messages if you have agreed to receive them, and you can stop them at any time. Service messages about your jobs are not marketing.',
      ],
    ]],
    ['Who we share it with', [
      'We do not sell your personal data. We share it only as follows:',
      [
        'Between customer and contractor on a job: the customer sees the contractor\'s name, photo, rating, checks and live location while they are on the way; the contractor sees the job details, photos and voice note, and the address once they accept the job, and can message or call the customer.',
        'Stripe, for card payments and contractor payouts.',
        'OpenAI, to analyse job requests and transcribe voice notes.',
        'Google, for maps, address search and road routes, Firebase Cloud Messaging for Android notifications, and Google Analytics for Firebase to measure how the apps are used; Apple, for iPhone notifications.',
        'Our hosting providers for the apps, database and file storage, and Vercel, which hosts this website.',
        'Our email delivery provider, for account and receipt emails.',
        'Professional advisers, insurers, the police or other authorities where the law requires it or to protect people from harm, and a buyer if our business is ever sold.',
      ],
      'These providers act on our instructions and must keep your data secure.',
    ]],
    ['International transfers', [
      'Some providers, such as OpenAI, Stripe and Google, may process data outside the UK, including in the United States. When that happens we rely on UK adequacy regulations, the UK International Data Transfer Agreement or Addendum, or other safeguards allowed by UK law.',
    ]],
    ['How long we keep it', [
      [
        'Job photos and voice notes: deleted 180 days after the job request, unless the job is still open or a problem report is being looked into.',
        'Chat messages: deleted 365 days after the job ends.',
        'Booking, payment and receipt records: kept for 6 years, as tax and accounting law requires.',
        'Contractor checks and documents: kept while the contractor uses Fixmet, then for as long as we need them to deal with complaints or legal claims.',
        'Your account: kept while it is open. When you delete it, we delete your profile, or anonymise it if it is linked to past bookings, and keep only what the law requires.',
      ],
    ]],
    ['Your rights', [
      'Under UK data protection law you can ask to see the personal data we hold about you, correct it, delete it, restrict or object to how we use it, and receive a copy in a portable format. Where we rely on your consent, you can withdraw it at any time.',
      `To use any of these rights, email ${site.supportEmail}. We will reply within one month. You can also complain to the Information Commissioner's Office at ico.org.uk or on 0303 123 1113, although we would like the chance to put things right first.`,
    ]],
    ['Deleting your account', [
      'You can delete your account in either app under Profile, then Delete account. See our Delete your account page for the steps and what happens to your data.',
    ]],
    ['How we protect your data', [
      [
        'All connections to our apps, servers and website are encrypted.',
        'Passwords are hashed and never stored in a readable form, and staff accounts use two-step sign-in.',
        'Card details are handled only by Stripe.',
        'Contractor documents are stored privately, and job photos and voice notes can only be opened through links that expire.',
        'Access to personal data is limited to people who need it to run Fixmet.',
      ],
    ]],
    ['Children', [
      'Fixmet is for adults. You must be 18 or over to book a job or work as a contractor, and we do not knowingly collect data from children.',
    ]],
    ['This website', [
      'We do not show adverts on this website. We count page visits with Vercel Web Analytics, which sets no cookies and does not identify you. If you accept, we also use Google Analytics, which sets cookies to measure how the site is used; Google processes that data for us.',
      'If you accept, we also use Microsoft Clarity to see how people use our pages, through heatmaps and recordings of visits: clicks, taps, scrolling, mouse movement, the pages viewed, and device and browser details. What you type into forms is hidden from recordings. Microsoft collects this data as a separate controller, and may use it to improve its own products and for advertising (Microsoft Advertising). Its privacy statement is at privacy.microsoft.com/privacystatement.',
      'We rely on your consent for Google Analytics and Microsoft Clarity. You can say no, or change your mind at any time with "Cookie settings" at the bottom of any page. See our Cookie policy for details.',
    ]],
    ['Job requests sent from our website', [
      `If you send a job request using the form on our website, we collect your name, phone number and/or email address, postcode (and town if you give it), the description of the job and when you'd like it done. We use these only to reply to you about that job and arrange it. The lawful basis is taking steps at your request before entering into a contract. Requests are stored on our servers in the UK/EU and seen only by Fixmet staff and, if you go ahead, the tradesperson who does the job. We delete requests 12 months after they were sent. You can ask us to delete yours sooner at ${site.supportEmail}.`,
    ], 'web-requests'],
    ['Changes to this policy', [
      'We will update this policy when the way we use data changes. If a change is significant, we will tell you in the app or by email.',
    ]],
    ['Contact us', [
      `Email ${site.supportEmail}, or write to ${c.legalName}, ${c.address}.`,
    ]],
  ];
};

export const terms = (site) => {
  const c = site.company;
  return [
    ['About these terms', [
      `These terms apply when you use the Fixmet app, the Fixmet Contractors app or this website. They are provided by ${c.legalName}, registered in England & Wales (company no. ${c.number}), ${c.address}. By creating an account or booking a job, you agree to them.`,
    ]],
    ['What Fixmet does', [
      'Fixmet is a platform that connects people who need work done at home with independent, self-employed tradespeople ("contractors"). The contract for the work itself is between you and the contractor who accepts your job. Fixmet arranges the booking, takes payment on the contractor\'s behalf and supports both sides.',
      'Fixmet does not offer gas work. By law, work on gas appliances and pipes must be done by a Gas Safe registered engineer.',
    ]],
    ['Your account', [
      'You must be 18 or over and live in the UK to use Fixmet. Keep your login details private and make sure the information you give us is accurate. You are responsible for activity on your account.',
    ]],
    ['Prices', [
      'When you describe a job, we show you a price before you book. It is worked out from a rate card for each trade (hourly rate, call-out fee and minimum time), plus parts, and is checked by our system against your photos and description.',
      [
        'Instant ("as soon as possible") plumbing, electrical and roofing jobs cost a little more than booking a time (currently 5% to 15%, depending on the trade and city). The app shows the exact price before you book.',
        'Jobs in London cost more, in line with local trade rates.',
        'Some larger jobs, such as roofing and building work, show a guide price because they are hard to judge from photos.',
      ],
      'If the job turns out to be different when the contractor arrives, the contractor can send you a new price with a reason. The new price only applies if you approve it. If you decline, the agreed price stays and the contractor can either do the job at that price or cancel without charge to you.',
    ]],
    ['Payment', [
      'When you book, an amount is held on your card. This can be a little more than the price, so that an approved price change can be paid without asking for your card again. You are only charged the final agreed price, after the contractor marks the job as finished. Any unused part of the hold is released by your bank, which can take a few days.',
      'Payments are processed by Stripe. Fixmet collects payment for the contractor and passes it on after keeping its fee.',
    ]],
    ['Cancelling a job', [
      [
        'Before a contractor accepts, and for 3 minutes after, you can cancel for free.',
        'After that, and until the work starts, a cancellation fee of 10% of the price applies (at least £5). Most of this fee goes to the contractor who set off.',
        'Once work has started, the job cannot be cancelled in the app. If something is wrong, use Report a problem.',
        'If you are not there when the contractor arrives, they will wait 10 minutes and may then report a no-show. A no-show fee of 20% of the price applies (at least £10, never more than the price).',
        'Scheduled jobs follow the cancellation rules shown in the app when you book.',
      ],
      'These fees cover the contractor\'s time and travel. They do not affect your legal rights.',
    ]],
    ['Your right to cancel (cooling-off)', [
      'As a consumer you normally have 14 days to cancel a services contract. If you ask for work to start sooner, including any instant job, you will be asked to agree to this when you book. If you then cancel during the 14 days, you may have to pay for work already done, and you lose the right to cancel once the work is complete.',
    ]],
    ['The Fixmet guarantee', [
      site.guarantee,
      'This guarantee is in addition to your legal rights, including your right under the Consumer Rights Act 2015 to have services carried out with reasonable care and skill.',
    ]],
    ['Contractors and checks', [
      'Before contractors can take jobs, we check their identity and ask for a DBS check. Public liability insurance is optional for contractors, so ask your contractor about it before work starts. We take reasonable care with these checks, but contractors are independent businesses responsible for their own work, tools, insurance and tax.',
    ]],
    ['What we expect from you', [
      [
        'Describe the job honestly and give safe access to the property.',
        'Treat contractors and our team with respect. We do not tolerate abuse, discrimination or unsafe behaviour.',
        'Do not arrange to pay a contractor you met through Fixmet outside the app for the same job.',
        'Do not misuse the apps, for example by making fake bookings or reviews.',
      ],
      'We may suspend or close accounts that break these terms.',
    ]],
    ['Contractor terms', [
      'If you join as a contractor, you also agree to our Contractor terms (www.fixmet.co.uk/contractor-terms), including how jobs are offered, Fixmet\'s fee, payouts and the rules on cancellations.',
    ]],
    ['Our responsibility to you', [
      'We are responsible for losses you suffer that are a foreseeable result of us breaking these terms or failing to use reasonable care and skill. We are not responsible for losses that were not foreseeable, or for business losses. Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law.',
    ]],
    ['Complaints', [
      `If something goes wrong, tell us in the app or email ${site.supportEmail}. We aim to reply within 2 working days.`,
    ]],
    ['Changes to these terms', [
      'We may update these terms. If a change is significant, we will tell you in the app or by email before it takes effect.',
    ]],
    ['Law', [
      'These terms are governed by the law of England and Wales. If you live in Scotland or Northern Ireland, you can also bring proceedings in your local courts.',
    ]],
  ];
};

export const cookies = (site) => [
  ['Our website', [
    'We do not show adverts on this website, and nothing beyond a simple page count runs unless you accept it.',
    'We count page visits with Vercel Web Analytics, which sets no cookies and does not identify you: it records the page, where you came from, and your country and device type, so we can see which pages are useful.',
    'Google Analytics cookies are set only if you tap "Accept" in the cookie banner. They are _ga and _ga_<id>, last up to 2 years, and let us see how visitors use the site, for example which pages lead people to download the app. Google provides this service for us, with advertising features turned off. If you tap "Reject", no Google Analytics code runs.',
    'Microsoft Clarity cookies are also set only if you tap "Accept". Clarity gives us heatmaps and recordings of how visitors click and scroll; what you type into forms is hidden. Its cookies on our site are _clck, which remembers your Clarity ID, and _clsk, which joins the pages of one visit together. Microsoft may also set its own cookies, such as MUID and CLID, which can recognise your browser on other websites. We turn Clarity\'s advertising storage setting off, but Microsoft may still use the data for advertising, as its privacy statement explains: privacy.microsoft.com/privacystatement. If you tap "Reject", no Clarity code runs.',
    'To change your choice at any time, use "Cookie settings" at the bottom of any page.',
    'Pages load fonts from Google Fonts, which means Google receives your IP address to send the font files. Our hosting provider, Vercel, keeps short-term technical logs to run the site securely.',
  ]],
  ['Our apps', [
    'The Fixmet apps store a sign-in token securely on your phone so you stay logged in, and a few settings such as your chosen address. They use Google Analytics for Firebase, which keeps a random app ID on your phone to count how the apps are used. They do not use advertising IDs or advertising trackers.',
  ]],
  ['Managing cookies', [
    'You can also block or delete cookies in your browser settings. This website works without them.',
  ]],
  ['Contact', [
    `Questions? Email ${site.supportEmail}.`,
  ]],
];

/**
 * Terms for contractors (Fixmet Contractors app). Figures match the live
 * defaults in the backend (operations settings and DEFAULT_PLATFORM_FEE_PERCENT);
 * update both together.
 */
export const CONTRACTOR_TERMS_VERSION = '2026-12-07';

export const contractorTerms = (site) => {
  const c = site.company;
  return [
    ['About these terms', [
      `These terms apply when you use the Fixmet Contractors app to find and do work. They are an agreement between you and ${c.legalName}, registered in England & Wales (company no. ${c.number}), ${c.address} ("Fixmet", "we"). You accept them when you create a contractor account or tick to accept them in the app. Our Terms of service and Privacy policy also apply.`,
    ]],
    ['Your status: an independent business', [
      'You are a self-employed tradesperson or a company, not an employee or worker of Fixmet. You decide when you are online, which jobs you accept and how you do the work. You may work for anyone else, including other platforms.',
      'You are responsible for your own tax, National Insurance and VAT (if you are registered), your tools, materials, vehicle and transport, and any staff you use. Fixmet does not deduct tax from your payouts.',
      'The contract for each job is between you and the customer. Fixmet arranges the booking, takes payment for you and supports both sides.',
    ]],
    ['Who can join', [
      [
        'You must be 18 or over and have the right to work in the UK. We will ask you for evidence and may check it with the Home Office, including by video call.',
        'You must hold the qualifications and registrations the law and good practice require for your trade, and any insurance the law requires. The app lists the documents we ask for each trade.',
        'Fixmet does not take gas work. Never work on gas appliances or pipes through Fixmet.',
        'You must give us accurate information and tell us straight away if anything changes, for example if your insurance ends or a registration is withdrawn.',
      ],
      'An admin must approve your account before you can take jobs. We may ask for documents at any time, including after approval, and may pause your account if they are missing, out of date or rejected.',
    ]],
    ['Documents and checks', [
      'You confirm that every document you upload is genuine, belongs to you or your business, and is current. Sending a false document is a serious breach of these terms and we may report it.',
      'Our checks help us decide who can use Fixmet. They do not replace your own legal duties, and they are not a promise to customers about your work.',
    ]],
    ['Insurance', [
      'You do not need public liability insurance to join Fixmet, but we strongly recommend it. If you cause damage or injury and are not insured, you may have to pay for it yourself.',
      'If you add an insurance policy in the app, it must be genuine and current, with cover of at least £1 million (£2 million for roofing and building work). If a customer asks whether you are insured, you must answer honestly.',
      'You must hold any insurance the law requires, such as employers\' liability if you have staff. This section does not change your responsibility for your work, set out under "Responsibility" below.',
    ]],
    ['Getting jobs', [
      [
        'When you are online, the app may offer you jobs near you. You can accept or ignore any offer.',
        'Only go online when you are ready to take work. If you accept a job, you agree to do it at the price shown, at the time agreed.',
        'Instant jobs need you to set off straight away. For scheduled jobs, the app tells you when to set off.',
        'Each offer shows the customer\'s price and what you will earn. The customer\'s exact address is shared once you accept.',
      ],
    ]],
    ['Prices and changing the price', [
      'Fixmet sets the customer\'s price from a rate card for each trade, with parts where needed. If the job is different from the description when you arrive, you can send the customer a new price with a reason in the app. The new price only applies if the customer approves it. If they decline, you can do the job at the agreed price or cancel without a fee to either side.',
      'Never ask a customer for more money outside the app, and never arrange to be paid directly for a job you got through Fixmet.',
    ]],
    ['Fixmet\'s fee', [
      'Fixmet keeps a service fee of between 10% and 20% of each job price. The standard fee is 20%. From time to time we may lower it, for example at weekends or on bank holidays, for some types of job, through perks and offers, or with a personal rate we agree with you in writing. A personal rate applies to jobs you accept after we set it. The app shows what you will earn before you accept. Tips go 100% to you.',
      'We will tell you in the app at least 14 days before we raise our fee. The new fee only applies to jobs you accept after that date.',
    ]],
    ['Payment and payouts', [
      'Customers pay through the app. The card is held when they book and charged when you mark the job as finished.',
      'We pay you once the customer confirms the job is done. If they neither confirm nor report a problem, we pay you automatically, normally 24 hours after you finish.',
      'Payouts are made by our payment provider, Stripe, to the bank account you add in the app. To receive payouts you must give Stripe the identity and bank details it asks for. These go straight to Stripe and Fixmet does not store your bank details. Stripe\'s Connected Account Agreement also applies.',
      'If a customer reports a problem, we hold the payout for that job until it is resolved. If we refund the customer because the work was not done, or not done with reasonable care and skill, we may reduce or recover the payout for that job, after hearing your side.',
    ]],
    ['Cancellations and no-shows', [
      [
        'If a customer cancels after the free period and before work starts, you receive most of the cancellation fee (currently 90%).',
        'When you arrive, tap "I\'ve arrived" in the app (we check your location). If the customer is not there after the free wait (currently 10 minutes), you may report a no-show and receive most of the no-show fee (currently 75%).',
        'Only cancel an accepted job if you really must, and tell the customer through the app. Repeated late cancellations or not turning up may lead to fewer offers or a paused account.',
      ],
    ]],
    ['Doing the work', [
      [
        'Do the work with reasonable care and skill, safely, and in line with the law, building regulations and your trade\'s standards.',
        'Use the app for the job: confirm arrival, start and finish, and keep messages with the customer in the app chat.',
        'Use suitable materials and give the customer any certificates the work needs (for example an electrical certificate).',
        'Treat customers, their homes and our team with respect. We do not tolerate abuse, discrimination, harassment or unsafe behaviour.',
        'If you feel unsafe, leave and use the SOS button in the app. In an emergency, call 999.',
      ],
    ]],
    ['The Fixmet guarantee', [
      `Customers can tell us within 7 days if work is not right. If it is your work, we will ask you to go back and put it right at no extra cost, at a time that suits the customer. If that is not possible, or the customer does not want you back, we may arrange another contractor or a refund, and section 9 applies.`,
    ]],
    ['Ratings', [
      'Customers rate each job and you rate each customer. Ratings help keep Fixmet fair. Do not ask for, offer anything for, or fake ratings. A low average rating, or serious complaints, may lead to fewer offers or a paused account.',
    ]],
    ['Customer data', [
      'You will see some personal data about customers, such as their name, address and photos of the job. Use it only to do that job, keep it safe and never share it. Do not contact customers outside the app for marketing. Our Privacy policy explains how we use your data.',
    ]],
    ['Pausing or closing your account', [
      'You can stop using Fixmet and delete your account at any time in the app, once you have no job in progress.',
      'We may pause or close your account if you break these terms, if your documents are missing or not valid, if we receive serious complaints, or if we have to by law. Where it is safe and lawful, we will tell you why and give you a chance to respond. Money already due to you for completed work will still be paid, less any amount under section 9.',
    ]],
    ['Responsibility', [
      'You are responsible for your work and for any loss or damage you cause to a customer or their property. Fixmet is not responsible for the work you do.',
      'We are responsible for losses you suffer that are a foreseeable result of us breaking these terms. We are not responsible for loss of business, profit or opportunity, or for times when the app is unavailable. Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law.',
    ]],
    ['Changes to these terms', [
      'We may update these terms. If a change matters to you, we will tell you in the app or by email at least 14 days before it takes effect, and may ask you to accept the new version before you take more jobs.',
    ]],
    ['Questions and complaints', [
      `Contact us in the app or at ${site.supportEmail}. We aim to reply within 2 working days.`,
    ]],
    ['Law', [
      'These terms are governed by the law of England and Wales, and the courts of England and Wales can decide any dispute. If you are based in Scotland or Northern Ireland, you can also use your local courts.',
    ]],
  ];
};
