'use strict';
// Page content for the Xtreme Living Studio Two site, taken from the approved prototype.
const EXPLAINER = 'https://headless-xpimtxyomkx-becausemarketing-1410.wix-site-host.com';
const APPLY = '/apply';

const pages = [];

// ---------------- HOME ----------------
pages.push({
  slug: '(home)', id: 'c1dmp', prefix: 'h', title: 'Home',
  seo: { title: 'Xtreme Living | The Million Dollar Portfolio Program', description: 'Self-funded luxury rentals. Down payment subsidized, tenants found for you, portfolio built. Fifteen Beyond Brix homes in five years.' },
  sections: [
    { tone: 'dark', bgImage: 'hero.jpg', mediaOpacity: 0.55, focusX: 70, minH: 720, mminHcss: 'min(560px, calc(100svh - 120px))', vcenter: true, padT: 140, padB: 120, mpadT: 48, mpadB: 40, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'The Million Dollar Portfolio Program' },
        { t: 'h1', x: 'Self-funded luxury rentals.', w: '62%' },
        { t: 'lead', x: 'Down payment subsidized. Tenants found for you. Portfolio built.', w: '48%' },
        { t: 'buttons', mb: 56, mmb: 40, items: [{ label: 'Check eligibility', href: APPLY }, { label: 'How it works', href: '/program' }] },
        { t: 'cards', cols: 3, mcols: 1, mrotate: true, card: 'rgba(11, 23, 41, 0.55)', pad: 24, gap: 16, w: '70%', items: [
          { stat: '$0 down', text: 'On qualifying packages' },
          { stat: '21–30 days', text: 'To assemble each home' },
          { stat: 'Tenants placed', text: 'For you, from day one' }] },
      ] },
    { tone: 'paper', anchor: 'Challenge',
      blocks: [
        { t: 'eyebrow', x: 'The challenge' },
        { t: 'h2', x: 'Most people never own one investment home. This program helps you own fifteen in five years.', w: '78%' },
        { t: 'lead', x: 'The down payment is covered and the tenants are found for you.', w: '60%' },
        { t: 'cards', cols: 3, items: [
          { k: '01', title: 'We build', text: 'Luxury homes made by Beyond Brix, delivered in weeks and fitted with solar.' },
          { k: '02', title: 'Subsidies fund your start', text: 'The solar systems qualify each package for green energy subsidies through our solar subsidy partner, applied to your equity and closing costs.' },
          { k: '03', title: 'We fill them', text: 'Xtreme Leasing finds tenants and manages every home for you.' }] },
      ] },
    { tone: 'light', anchor: 'Homes', valign: 'center',
      cells: [
        [
          { t: 'eyebrow', x: 'The homes' },
          { t: 'h2', x: 'Built like an aircraft. Made to last a century.' },
          { t: 'stat', x: '21–30 days' },
          { t: 'p', x: "Beyond Brix's assembly process was modeled on aircraft manufacturing by a former Boeing engineer.", mb: 26 },
          { t: 'stat', x: '95% automated' },
          { t: 'p', x: 'Factory precision on equipment from VDL, who builds lines for Tesla and BMW.', mb: 26 },
          { t: 'stat', x: '100 years' },
          { t: 'p', x: 'IRC-coded permanent homes that qualify for conventional mortgages.', mb: 36 },
          { t: 'buttons', items: [{ label: 'Explore the homes', href: '/homes', style: 'secondary' }] },
        ],
        [ { t: 'image', src: 'white.jpg', alt: 'A Beyond Brix timber and glass home at dusk', h: 620, mh: 260 } ],
      ] },
    { tone: 'paper', anchor: 'HowItWorks',
      blocks: [
        { t: 'eyebrow', x: 'How it works' },
        { t: 'h2', x: 'From raw land to rent, in five steps', w: '70%', mb: 40 },
        { t: 'explainer', mb: 64, mmb: 40, items: [
          { img: 'sheet-1c.png', title: 'Land partners', text: 'We partner with land owners on development-ready parcels, starting with 160 homes in Houston.', list: [['Development-ready land', 'Parcels are ready to build, so you carry no land risk'], ['A growth market', 'The first 160 homes are in Houston, Texas'], ['Homes held for you', 'Each yearly package is reserved in the build pipeline']] },
          { img: 'sheet-2c.png', title: 'Built by Beyond Brix', text: 'Homes are made in the Austin factory and assembled on site in 21 to 30 days.', list: [['Speed to rent', 'Assembled on site in 21 to 30 days, so income starts sooner'], ['Factory precision', '95% automated production modeled on aircraft manufacturing'], ['Built to last', 'IRC-coded, 100-year homes that qualify for conventional mortgages']] },
          { img: 'sheet-3c.png', title: 'Solar installed', text: 'Each home gets a green energy system, which qualifies your package for subsidies.', list: [['Unlocks the subsidy', 'The solar system is what qualifies your package for green subsidies'], ['Lower running costs', 'Designed to cut energy bills, a selling point for tenants'], ['Installed for you', 'About 7 days after closing, weather permitting']] },
          { img: 'sheet-4c.png', title: 'You buy, subsidies applied', text: 'Your equity, closing costs and a cash incentive are covered by the subsidy package.', list: [['$0 down', 'The equity package covers your 20% down payment on qualifying packages'], ['Closing costs covered', 'A 3% contribution takes care of closing'], ['Cash or retirement', 'Take the incentive as cash, or grow it in a self-directed IRA']] },
          { img: 'sheet-5c.png', title: 'Tenants placed', text: 'Xtreme Leasing finds your tenants and manages the home from day one.', list: [['Protected income', 'Rent-loss protection for up to the first 12 months'], ['Hands-off ownership', 'Xtreme Leasing places tenants and manages every home'], ['Clear reporting', 'Portal access to profit-and-loss for each property']] }] },
        { t: 'video', video: 'how-it-works', poster: 'how-it-works-poster.jpg', h: 610, mh: 210 },
      ] },
    { tone: 'dark', anchor: 'Portfolio',
      blocks: [
        { t: 'eyebrow', x: 'Featured' },
        { t: 'h2', x: 'The Million Dollar Portfolio Program', w: '70%' },
        { t: 'lead', x: 'Fifteen homes in five years, with the down payment supported by green energy subsidies. Take the incentive as cash, or hold it in a self-directed IRA.', w: '60%' },
        { t: 'cards', cols: 4, mcols: 2, pad: 28, gap: 16, mb: 40, items: [
          { stat: '15 homes', text: 'Three a year' }, { stat: '5 years', text: 'One recurring commitment' },
          { stat: '$0 down', text: 'On qualifying packages' }, { stat: 'Up to 12 mo', text: 'Rent-loss protection' }] },
        { t: 'note', x: 'Program terms are illustrative and depend on each transaction. Not a guarantee of returns.', w: '70%', mb: 32 },
        { t: 'buttons', items: [{ label: 'Plan your five years', href: '/program' }] },
      ] },
    { tone: 'paper', anchor: 'WhatYouGet',
      blocks: [
        { t: 'eyebrow', x: 'What you get' },
        { t: 'h2', x: 'Four things that change the math' },
        { t: 'lead', x: 'Each year you buy a three-townhome package. Here is what comes with it.', w: '60%' },
        { t: 'cards', cols: 4, mcols: 1, mb: 48, items: [
          { stat: '$200k+', title: 'Equity package', text: 'Approximately $200,000 or more toward your 20% down payment on qualifying packages.' },
          { stat: '3%', title: 'Closing costs', text: 'A 3% contribution covers your closing costs.' },
          { stat: 'Up to $40k', title: 'Green cash incentive', text: 'Paid to you once the solar systems are installed.' },
          { stat: 'Up to 12 mo', title: 'Rent-loss protection', text: 'Rent-loss protection for up to the first 12 months while tenants are placed.' }] },
        { t: 'cards', cols: 3, mcols: 1, card: '#F3F4F6', items: [
          { title: 'Projected cash flow', text: 'Illustrative: about $350 a month per home, based on 7.5% DSCR in-house financing. Actual figures depend on each transaction.' },
          { title: 'The long-term option', text: 'Apply the subsidy inside a self-directed IRA with a certified IRA consultant, subject to IRS rules.' },
          { title: 'Your commitment', text: 'Buy three townhomes a year for five consecutive years. This is what reserves the subsidy package for you as homes are completed.' }] },
      ] },
    { tone: 'light', anchor: 'Qualify', valign: 'center',
      cells: [
        [
          { t: 'eyebrow', x: 'Do I qualify?' },
          { t: 'h2', x: 'Simple to qualify, by design' },
          { t: 'lead', x: "No credit check to start. Tell us a little about yourself and an advisor will tell you where you stand." },
          { t: 'buttons', items: [{ label: 'Check eligibility', href: APPLY }] },
        ],
        [
          { t: 'cards', cols: 1, pad: 28, gap: 12, items: [
            { title: 'A qualified home borrower', text: 'A 680+ credit score, checked with a soft pull, and a current government ID.' },
            { title: 'An appetite for real estate investing', text: 'You want to build a portfolio, not just own a home.' },
            { title: 'A five-year horizon', text: 'Ready to grow with three homes a year while we handle the heavy lifting.' }] },
        ],
      ] },
    { tone: 'paper', anchor: 'Momentum',
      blocks: [
        { t: 'eyebrow', x: 'Already moving' },
        { t: 'h2', x: 'The 30-day beta test beat its target five times over', w: '70%' },
        { t: 'lead', x: 'Realtors offered the program to their clients for 30 days. Because every buyer commits to three homes a year for five years, a baseline of 100 sales became 500 committed homes.', w: '64%' },
        { t: 'cards', cols: 2, mcols: 2, pad: 28, gap: 16, card: '#F3F4F6', mb: 40, items: [
          { stat: '34', text: 'Investors credit-approved and signed in the beta' }, { stat: '500', text: 'Homes committed' },
          { stat: '160', text: 'Homes underway in Houston' }, { stat: 'July', text: 'First 10 homes complete' }] },
        { t: 'video', video: 'film-site', poster: 'film-site.jpg', h: 560, mh: 210 },
      ] },
    { tone: 'light', anchor: 'Team',
      blocks: [
        { t: 'eyebrow', x: "Who's behind it" },
        { t: 'h2', x: 'Five firms. One team for every step.' },
        { t: 'lead', x: 'You deal with one program. Behind it, specialists handle the sale, the loan, the build, the subsidy and the tenants.', w: '62%' },
        { t: 'cards', cols: 5, mcols: 1, pad: 26, gap: 14, mb: 36, items: [
          { title: 'Sears Group', text: 'Real estate brokerage. Your agent.' },
          { title: 'Countryside Mortgage', text: 'In-house financing.' },
          { title: 'Beyond Brix', text: 'Builds the homes.' },
          { title: 'Solar subsidy partner', text: 'Applies the green subsidies.' },
          { title: 'Xtreme Leasing', text: 'Finds tenants and manages.' }] },
        { t: 'buttons', items: [{ label: 'Meet the people', href: '/company', style: 'secondary' }] },
      ] },
    { tone: 'paper', anchor: 'FAQ',
      cells: [
        [
          { t: 'eyebrow', x: 'Questions' },
          { t: 'h2', x: 'Plain answers' },
          { t: 'p', x: 'Still unsure? A program advisor can walk you through it.', mb: 28 },
          { t: 'buttons', items: [{ label: 'Talk to an advisor', href: APPLY, style: 'secondary' }] },
        ],
        [
          { t: 'h3', x: "What's the catch?" },
          { t: 'p', x: "Spots are limited, and incentives for early adopters may not be offered to people who join later. You have to qualify and complete the XL Training certification, an online course paid for early adopters. Every deal is different: outcomes depend on the home, your rate and terms, the market and the subsidies.", mb: 32 },
          { t: 'h3', x: 'Do I need money for the down payment?' },
          { t: 'p', x: "On qualifying packages, no. The subsidy's equity package is designed to cover your 20% down payment, and a 3% contribution goes toward closing costs.", mb: 32 },
          { t: 'h3', x: 'Why three homes a year for five years?' },
          { t: 'p', x: 'The recurring commitment is what qualifies buyers for the subsidy package and lets homes be built ahead for you.', mb: 32 },
          { t: 'h3', x: "What if a home isn't rented?" },
          { t: 'p', x: 'Rent-loss protection covers up to your first 12 months while Xtreme Leasing places tenants and manages the home. Final terms are confirmed in your contract.', mb: 32 },
          { t: 'h3', x: 'What happens after closing?' },
          { t: 'p', x: "Solar is installed about a week after closing, weather permitting. The subsidy is typically funded within about 60 days, as cash or into your self-directed IRA. Xtreme Leasing begins renting the homes, and you get portal access to each home's profit-and-loss reporting.", mb: 32 },
          { t: 'h3', x: 'What credit score do I need, and who can apply?' },
          { t: 'p', x: '680 or higher, checked with a soft credit pull. Income is stated, with no income or asset verification. U.S. citizens, green card holders and work visa holders with a current government ID can apply.', mb: 32 },
          { t: 'h3', x: 'Where are the homes?' },
          { t: 'p', x: 'The first 160 homes are in Houston, Texas, at Dolly Wright and Little York.' },
        ],
      ], tracks: 'minmax(0px, 2fr) minmax(0px, 3fr)' },
    { tone: 'light', anchor: 'Partners', padT: 100, padB: 100,
      blocks: [
        { t: 'cards', cols: 2, mcols: 1, pad: 44, gap: 20, items: [
          { k: 'For realtors', title: 'Earn for five years on every investor', text: 'Get certified and track your clients in your own portal. Visit the realtor page to request a seat in the next class.' },
          { k: 'For land owners', title: 'Bring the land. We bring the rest.', text: 'Homes, buyers and tenants for development-ready parcels. Visit the partner page to tell us about your parcel.' }] },
        { t: 'buttons', mb: 0, items: [{ label: 'For realtors', href: '/realtors', style: 'secondary' }, { label: 'For land owners', href: '/partners', style: 'secondary' }] },
      ] },
    { tone: 'dark', bgImage: 'bb-dusk.jpg', mediaOpacity: 0.45, minH: 560, vcenter: true, anchor: 'Begin', center: true,
      blocks: [
        { t: 'eyebrow', x: 'Begin' },
        { t: 'h2', x: 'Your first three homes start with a short conversation', w: '70%' },
        { t: 'lead', x: 'Check your eligibility in a minute. An advisor follows up with your options.', w: '55%' },
        { t: 'buttons', items: [{ label: 'Check if you qualify', href: APPLY }] },
      ] },
  ],
});

// ---------------- PROGRAM ----------------
pages.push({
  slug: 'program', id: 'pprog', prefix: 'p', title: 'Program',
  seo: { title: 'The Program | Xtreme Living', description: 'Three homes a year for five years. Equity package, closing costs, green cash incentive and 12 months of rent-loss protection.' },
  sections: [
    { tone: 'dark', bgImage: 'bb-row.jpg', mediaOpacity: 0.45, minH: 560, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'The program' },
        { t: 'h1', x: 'Three homes a year. Five years. Fifteen homes.', w: '70%' },
        { t: 'lead', x: 'The Million Dollar 5-Year Portfolio Program pairs new Beyond Brix townhomes in Houston with green energy subsidies, in-house financing and full leasing support.', w: '58%' },
        { t: 'buttons', items: [{ label: 'Check eligibility', href: APPLY }] },
      ] },
    { tone: 'paper', anchor: 'Included',
      blocks: [
        { t: 'eyebrow', x: "What's included" },
        { t: 'h2', x: 'Every part of the package', mb: 40 },
        { t: 'cards', cols: 4, mcols: 1, items: [
          { stat: '$200k+', title: 'Equity package', text: 'Approximately $200,000 or more toward your 20% down payment.' },
          { stat: '3%', title: 'Closing contribution', text: 'Covers closing costs.' },
          { stat: 'Up to $40k', title: 'Short-term green incentive', text: 'Cash paid to you once systems are installed.' },
          { stat: 'Up to 12 mo', title: 'Rent-loss protection', text: 'Rent covered for up to the first 12 months.' },
          { stat: '~$350/mo', title: 'Illustrative cash flow', text: 'Per home, with 7.5% DSCR in-house financing. Depends on each transaction.' },
          { stat: 'IRA', title: 'Long-term green option', text: 'Hold the subsidy in a self-directed IRA, subject to IRS rules.' },
          { stat: '12 months', title: 'Repeat program', text: 'Unlocked after 12 on-time months.' },
          { stat: 'Exclusive', title: 'Subsidy application', text: 'Our solar subsidy partner organizes the green requirements. Xtreme Living holds exclusive rights to this subsidy application program.' }] },
      ] },
    { tone: 'light', anchor: 'Value',
      blocks: [
        { t: 'eyebrow', x: 'Where the value comes from' },
        { t: 'h2', x: 'Three parts, one transaction' },
        { t: 'lead', x: 'A subsidy is financial support, usually from a government, that lowers costs to encourage something. Here, the solar system on every home qualifies your package for green energy subsidies.', w: '66%' },
        { t: 'cards', cols: 3, mcols: 1, mb: 24, items: [
          { k: 'A', title: 'Capital', text: "Program capital covers your down payment and closing costs, so you don't rely on your existing equity." },
          { k: 'B', title: 'Green energy credit', text: 'The solar installation adds subsidy value on top of the purchase, paid as cash or placed in an IRA.' },
          { k: 'C', title: 'The property', text: 'A new, professionally managed rental home that produces income from the first tenant.' }] },
        { t: 'note', x: 'Illustrative. Actual financing, rent, expenses, credits, cash flow and program terms depend on each transaction.' },
      ] },
    { tone: 'paper', anchor: 'Path',
      blocks: [
        { t: 'eyebrow', x: 'Your path' },
        { t: 'h2', x: 'From application to keys' },
        { t: 'lead', x: 'Twelve steps, two phases. Your account manager and agent guide each one.', w: '60%' },
        { t: 'cards', cols: 2, mcols: 1, pad: 40, mb: 24, items: [
          { k: 'Phase 1', title: 'Application and approval', list: [
            '01 Overview. Your agent walks you through the program.',
            '02 Apply online. A short application and a soft credit pull.',
            '03 Decision. Your account manager reports approval.',
            '04 Documents. Government ID and a few supporting documents.',
            '05 Letter of intent. Signed. You receive an investor allotment number and an estimated completion date.',
            '06 Check-ins. A short credit verification call every 90 days until your homes are complete.'] },
          { k: 'Phase 2', title: 'Closing and management', list: [
            '07 Contracts. Real estate contracts are executed.',
            '08 Disclosures. You return updates and sign loan disclosures.',
            '09 Solar documents. Separate solar loan documents for each home.',
            '10 Closing day. All three homes close together, with a mobile notary.',
            '11 Solar installed. About 7 days after closing, weather permitting.',
            "12 Funded and leased. About 60 days later the subsidy is funded, as cash or into your IRA. Leasing begins, with portal access to each home's reporting."] }] },
        { t: 'note', x: 'About 60 days before your homes are complete, updated contracts and documents are requested and loan disclosures are sent for signature. Installation and funding times are estimates and depend on weather, documents and program terms.', w: '80%' },
      ] },
    { tone: 'dark', anchor: 'Options',
      blocks: [
        { t: 'eyebrow', x: 'Short or long term' },
        { t: 'h2', x: 'Two ways to use the subsidy', mb: 40 },
        { t: 'cards', cols: 2, mcols: 1, pad: 40, mb: 32, items: [
          { k: 'Short term', title: 'Cash and equity now', text: 'Take the cash incentive once solar systems are installed, and build real estate equity with each yearly package.' },
          { k: 'Long term', title: 'Grow it inside an IRA', text: 'Pair the subsidy with a certified IRA consultant. A self-directed IRA may let eligible investors hold qualifying real estate, subject to IRS rules, combining rent, principal reduction, appreciation and potential tax-advantaged growth.' }] },
        { t: 'note', x: 'Talk to a qualified tax or financial professional before choosing an option. Not a guarantee of returns.', w: '80%' },
      ] },
    { tone: 'light', center: true, anchor: 'Next',
      blocks: [
        { t: 'h2', x: 'See where you stand' },
        { t: 'lead', x: 'A few questions tell you if the program fits.', w: '60%' },
        { t: 'buttons', items: [{ label: 'Take the eligibility check', href: APPLY, w: 280 }] },
      ] },
  ],
});

// ---------------- HOMES ----------------
pages.push({
  slug: 'homes', id: 'phome', prefix: 'm', title: 'Homes',
  seo: { title: 'The Homes | Beyond Brix TESS homes | Xtreme Living', description: 'Timber Engineered Super Structures: built in 21 to 30 days, up to 95% automated, IRC-coded and made to last 100 years.' },
  sections: [
    { tone: 'dark', bgImage: 'bb-courtyard.jpg', mediaOpacity: 0.45, minH: 560, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'Built by Beyond Brix' },
        { t: 'h1', x: 'Twice the quality in half the time', w: '62%' },
        { t: 'lead', x: 'Timber Engineered Super Structures (TESS®) bring an aerospace-style assembly line to home building.', w: '55%' },
      ] },
    { tone: 'paper', anchor: 'Why',
      blocks: [
        { t: 'cards', cols: 3, mcols: 1, items: [
          { img: 'robot.jpg', title: 'Built in weeks', text: 'Townhomes delivered in 21 to 30 days, against 6 to 16 months for a typical stick-built home.' },
          { img: 'timber.jpg', title: 'Up to 95% automated', text: 'Controlled-environment production on VDL equipment, the firm behind lines for Tesla, Ford, Volvo and BMW.' },
          { img: 'luxury.jpg', title: 'Made for a century', text: 'IRC-coded permanent homes, not manufactured housing. No roof replacements. Smart-home tech standard.' }].map((c) => ({ ...c, imgH: 300 })) },
      ] },
    { tone: 'light', anchor: 'Build',
      blocks: [
        { t: 'eyebrow', x: 'The build' },
        { t: 'h2', x: 'From slab to move-in', mb: 40 },
        { t: 'video', video: 'film-assembly', poster: 'film-assembly.jpg', h: 560, mh: 260, mb: 40, mmb: 28 },
        { t: 'cards', cols: 3, mcols: 1, pad: 0, gap: 20, card: 'transparent', items: [
          { img: 'step-foundation.jpg' }, { img: 'step-delivery.jpg' }, { img: 'step-assembly.jpg' },
          { img: 'step-floor2.jpg' }, { img: 'step-windows.jpg' }, { img: 'step-interior.jpg' },
          { img: 'step-floors.jpg' }, { img: 'step-baths.jpg' }, { img: 'step-exterior.jpg' }].map((c) => ({ ...c, imgH: 200, imgMH: 170 })), flush: true },
      ] },
    { tone: 'paper', anchor: 'Townhome', valign: 'center',
      cells: [
        [ { t: 'image', src: 'kitchen.jpg', alt: 'Kitchen in a Beyond Brix townhome', h: 520, mh: 240 } ],
        [
          { t: 'eyebrow', x: 'The Houston townhome' },
          { t: 'h2', x: 'Designed for living, built for renting' },
          { t: 'cards', cols: 2, mcols: 2, pad: 22, gap: 12, card: '#F3F4F6', mb: 28, items: [
            { stat: '1,500', text: 'Square feet' }, { stat: '3', text: 'Bedrooms' }, { stat: '3.5', text: 'Bathrooms' }, { stat: '2-car', text: 'Garage' }] },
          { t: 'p', x: 'Beyond Brix builds 2 to 4 bedroom homes from 900 to 2,400 sq ft on one production line, with superior R-values and water and energy-saving features.' },
        ],
      ] },
    { tone: 'dark', anchor: 'Factory',
      cells: [
        [
          { t: 'eyebrow', x: 'The factory' },
          { t: 'h2', x: 'Sized for a seven-year pipeline' },
          { t: 'lead', x: 'The Austin, Texas facility can produce over 3,000 homes a year. A second facility is underway to reach about 9,000.' },
          { t: 'cards', cols: 3, mcols: 1, pad: 22, gap: 12, items: [
            { stat: '14,000', text: 'VDL employees' }, { stat: '55 years', text: 'VDL experience' }, { stat: '$5B', text: 'VDL revenue' }] },
        ],
        [ { t: 'image', src: 'tri.jpg', alt: 'Three gabled Beyond Brix homes', h: 460, mh: 200 } ],
      ] },
    { tone: 'light', center: true, anchor: 'Next',
      blocks: [
        { t: 'h2', x: 'Own fifteen of them in five years' },
        { t: 'buttons', items: [{ label: 'Check eligibility', href: APPLY }, { label: 'See the program', href: '/program' }] },
      ] },
  ],
});

// ---------------- REALTORS ----------------
pages.push({
  slug: 'realtors', id: 'prealt', prefix: 'r', title: 'Realtors',
  seo: { title: 'For Realtors | Xtreme Living', description: 'One client, five years of commission. Get certified to offer the Million Dollar Portfolio Program.' },
  sections: [
    { tone: 'dark', bgImage: 'rlt-handshake.jpg', mediaOpacity: 0.4, minH: 560, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'For realtors' },
        { t: 'h1', x: 'One client. Five years of commission.', w: '62%' },
        { t: 'lead', x: 'In a slow market, the Million Dollar Portfolio Program gives investor clients a reason to buy every year, and gives you a reason to keep earning.', w: '55%' },
        { t: 'buttons', items: [{ label: 'Request a seat', href: APPLY }] },
      ] },
    { tone: 'paper', anchor: 'Earnings',
      blocks: [
        { t: 'eyebrow', x: 'Your earnings' },
        { t: 'h2', x: 'How many investors could you sign?' },
        { t: 'lead', x: 'Commission is paid each year as your investors buy their next three homes.', w: '60%' },
        { t: 'cards', cols: 3, mcols: 1, mb: 24, items: [
          { k: '1 investor', stat: '$100,000', text: 'Over five years' },
          { k: '3 investors', stat: '$300,000', text: 'Over five years' },
          { k: '5 investors', stat: '$500,000', text: 'Over five years' }] },
        { t: 'note', x: 'Illustrative: $100,000 over five years per signed investor ($20,000 a year), paid under the commission agreement. Not a guarantee of earnings.' },
      ] },
    { tone: 'light', anchor: 'Steps',
      blocks: [
        { t: 'eyebrow', x: 'How it works' },
        { t: 'h2', x: 'Three steps to your first investor', mb: 40 },
        { t: 'cards', cols: 3, mcols: 1, items: [
          { img: 'rlt-office.jpg', k: '01', title: 'Get certified', text: 'A short course prepares you to present the program to your existing clients.' },
          { img: 'rlt-clients.jpg', k: '02', title: 'Introduce investors', text: 'Qualification is simple: 680 credit, no income or asset documents. Financing and subsidy are handled for you.' },
          { img: 'rlt-keys.jpg', k: '03', title: 'Track and get paid', text: 'Follow every investor from first call to tenant placement in your realtor portal.' }].map((c) => ({ ...c, imgH: 240 })) },
      ] },
    { tone: 'paper', anchor: 'Certification',
      cells: [
        [
          { t: 'eyebrow', x: 'Certification' },
          { t: 'h2', x: 'Four steps to get certified' },
          { t: 'p', x: 'Certification lets you present the program and earn on every package your investors buy.' },
        ],
        [
          { t: 'cards', cols: 1, pad: 26, gap: 12, card: '#F3F4F6', items: [
            { k: '01', title: 'Overview meeting', text: 'Get the presentation and script for the program.' },
            { k: '02', title: 'Onboarding paperwork', text: 'Affiliate agreement, W-9 and network referral sheet.' },
            { k: '03', title: 'License and agreement', text: 'Apply for the TDLR green sales license and sign the commission agreement. Required before commissions are paid.' },
            { k: '04', title: 'Team building', text: 'Ongoing training sessions to grow your business and your team.' }] },
        ],
      ] },
    { tone: 'dark', center: true, anchor: 'NextClass',
      blocks: [
        { t: 'eyebrow', x: 'Next class' },
        { t: 'h2', x: 'Join the January certification', w: '70%' },
        { t: 'lead', x: 'The next campaign runs January 10 to April 10, with 500 Sears Group agents certifying. The network includes about 9,000 agents across California, Texas, Nevada and Arizona.', w: '62%' },
        { t: 'buttons', items: [{ label: 'Request a seat', href: APPLY }] },
      ] },
  ],
});

// ---------------- TENANTS ----------------
pages.push({
  slug: 'tenants', id: 'ptena', prefix: 't', title: 'Tenants',
  seo: { title: 'For Tenants | Xtreme Living', description: 'Rent a brand-new Beyond Brix home in Houston, professionally managed by Xtreme Leasing.' },
  sections: [
    { tone: 'dark', bgImage: 'street.jpg', mediaOpacity: 0.45, minH: 560, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'For tenants' },
        { t: 'h1', x: 'A new home, professionally managed', w: '62%' },
        { t: 'lead', x: 'Rent a brand-new Beyond Brix home in Houston. Xtreme Leasing handles your lease, your move-in and everything after.', w: '55%' },
        { t: 'buttons', items: [{ label: 'Join the list', href: APPLY }] },
      ] },
    { tone: 'paper', anchor: 'Why',
      blocks: [
        { t: 'eyebrow', x: 'Why rent here' },
        { t: 'h2', x: 'Built new. Built better.', mb: 40 },
        { t: 'cards', cols: 3, mcols: 1, items: [
          { img: 'bb-interior.jpg', title: 'Brand new', text: 'Every home is newly built in timber and glass, with solar and water and energy-saving features designed to keep bills down.' },
          { img: 'kitchen.jpg', title: 'Room to live', text: 'The Houston townhome has 1,500 square feet, three bedrooms, three and a half baths and a two-car garage.' },
          { img: 'bb-terrace.jpg', title: 'Managed for you', text: 'Xtreme Leasing is your single point of contact for the lease, maintenance requests and renewals.' }].map((c) => ({ ...c, imgH: 260 })) },
      ] },
    { tone: 'light', anchor: 'Where', valign: 'center',
      cells: [
        [
          { t: 'eyebrow', x: 'Where' },
          { t: 'h2', x: 'Opening in phases in Houston' },
          { t: 'lead', x: 'The first homes are at Dolly Wright in Houston, with new homes released as each phase is completed.' },
          { t: 'buttons', items: [{ label: 'See the homes', href: '/homes', style: 'secondary' }] },
        ],
        [ { t: 'image', src: 'bb-row.jpg', alt: 'A row of new homes', h: 440, mh: 220 } ],
      ] },
    { tone: 'dark', center: true, anchor: 'List',
      blocks: [
        { t: 'eyebrow', x: 'Get on the list' },
        { t: 'h2', x: 'Be first to hear when a home opens', w: '70%' },
        { t: 'lead', x: "Tell us what you're looking for and Xtreme Leasing will reach out as homes become available.", w: '60%' },
        { t: 'buttons', items: [{ label: 'Join the list', href: APPLY }] },
      ] },
  ],
});

// ---------------- PARTNERS (land owners + service providers) ----------------
pages.push({
  slug: 'partners', id: 'ppart', prefix: 'v', title: 'Partners',
  seo: { title: 'Partners | Land owners and service providers | Xtreme Living', description: 'Partner your land or join the provider network building the program in Houston.' },
  sections: [
    { tone: 'dark', bgImage: 'bb-courtyard.jpg', mediaOpacity: 0.4, minH: 520, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'Partners' },
        { t: 'h1', x: 'Build the program with us', w: '62%' },
        { t: 'lead', x: 'Land owners bring development-ready parcels. Trades and professional partners help us deliver each phase to the same standard.', w: '58%' },
      ] },
    { tone: 'paper', anchor: 'Land', valign: 'center',
      cells: [
        [
          { t: 'eyebrow', x: 'For land owners' },
          { t: 'h2', x: 'Bring the land. We bring the rest.' },
          { t: 'lead', x: 'We secure development-ready parcels and build them out about ten homes at a time, with buyers and tenants lined up through the program.' },
          { t: 'buttons', items: [{ label: 'Partner your land', href: APPLY }] },
        ],
        [ { t: 'image', src: 'bb-row.jpg', alt: 'New homes on a partner parcel', h: 440, mh: 220 } ],
      ] },
    { tone: 'light', anchor: 'Providers',
      blocks: [
        { t: 'eyebrow', x: 'For service providers' },
        { t: 'h2', x: 'Six ways to partner' },
        { t: 'lead', x: 'As homes roll out in phases, we work with trades, property services and professional partners who share our standard of quality.', w: '62%' },
        { t: 'cards', cols: 3, mcols: 1, items: [
          { title: 'Site and trades', text: 'Foundations, utilities, finishing and landscaping.' },
          { title: 'Solar installation', text: 'Installing the system on every home.' },
          { title: 'Property services', text: 'Cleaning, maintenance and unit turnover.' },
          { title: 'Inspection and appraisal', text: 'Inspections, appraisals and surveys.' },
          { title: 'Title, insurance and lending', text: 'Closing and coverage for every package.' },
          { title: 'Marketing and media', text: 'Photography, video and listings.' }] },
      ] },
    { tone: 'paper', anchor: 'Join',
      blocks: [
        { t: 'eyebrow', x: 'How it works' },
        { t: 'h2', x: 'Three steps to join the network', mb: 40 },
        { t: 'cards', cols: 3, mcols: 1, card: '#F3F4F6', mb: 40, items: [
          { k: '01', title: 'Apply', text: 'Tell us about your company, services and the areas you cover.' },
          { k: '02', title: 'Get vetted', text: 'We review licensing, insurance and references.' },
          { k: '03', title: 'Get scheduled', text: 'Approved providers are scheduled as each phase begins.' }] },
        { t: 'buttons', items: [{ label: 'Join our provider network', href: APPLY, w: 290 }] },
      ] },
  ],
});

// ---------------- COMPANY ----------------
pages.push({
  slug: 'company', id: 'pcomp', prefix: 'c', title: 'Company',
  seo: { title: 'Company | Xtreme Living', description: 'A joint venture connecting real estate professionals, investment buyers, advanced manufacturing, green energy incentives, financing and property management.' },
  sections: [
    { tone: 'dark', bgImage: 'bb-terrace.jpg', mediaOpacity: 0.4, minH: 520, vcenter: true, padT: 140, anchor: 'Top',
      blocks: [
        { t: 'eyebrow', x: 'Company' },
        { t: 'h1', x: 'Not just selling homes. Building a platform.', w: '66%' },
        { t: 'lead', x: 'Xtreme Living connects real estate professionals, investment buyers, advanced manufacturing, green energy incentives, financing and property management under one joint venture.', w: '58%' },
      ] },
    { tone: 'paper', anchor: 'People',
      blocks: [
        { t: 'eyebrow', x: 'The joint venture' },
        { t: 'h2', x: 'The people behind the program', mb: 40 },
        { t: 'cards', cols: 3, mcols: 1, items: [
          { title: 'Will Williams', text: 'Solar subsidy and equipment leasing partner. 30 years in development, mortgage and green energy finance. Leads Xtreme Living.' },
          { title: 'Chris Sears', text: 'Broker and CEO, Sears Group. 30-year broker leading 400 agents.' },
          { title: 'Ramaj Bally', text: 'Countryside Mortgage. Executive board member with 40 years in finance.' },
          { title: 'Arthur Miller', text: 'Beyond Brix. Aerospace engineer, formerly with Boeing.' },
          { title: 'Afrouz Rezaie', text: 'Xtreme Leasing and Management. 10 years in property management and leasing.' },
          { title: 'Because Marketing', text: 'Brandon Bain and Stephen Ferguson. Brand and marketing.' }].map((c) => ({ ...c, card: undefined })), card: '#F3F4F6' },
      ] },
    { tone: 'light', anchor: 'Land',
      blocks: [
        { t: 'eyebrow', x: 'Land partners' },
        { t: 'h2', x: '160 homes underway in Houston' },
        { t: 'lead', x: 'We secure development-ready parcels and build them out about ten homes at a time.', w: '60%' },
        { t: 'cards', cols: 3, mcols: 1, mb: 24, items: [
          { k: 'Phase 1', title: '80 homes', text: '1757 Dolly Wright and Little York. A secured 2.2-acre parcel being replatted for about 40 homes, plus a negotiated adjoining parcel for 40 more. A $4M construction line of credit is approved. The first 10 homes are scheduled for July.' },
          { k: 'Phase 2', title: '80 homes', text: '2202 Dolly Wright Street. Two replatted, permitted parcels of about 39 homes each, under negotiation for a potential January construction start.' },
          { k: 'Build pace', title: '10 homes per rotation', text: 'About 10 homes per 60-day rotation today, moving toward 30-day cycles by year end.' }] },
      ] },
    { tone: 'dark', center: true, anchor: 'Contact',
      blocks: [
        { t: 'h2', x: 'Talk to the team' },
        { t: 'lead', x: 'Investors, realtors, land owners and partners can reach us through one short form.', w: '60%' },
        { t: 'buttons', items: [{ label: 'Get in touch', href: '/apply' }] },
      ] },
  ],
});

// ---------------- APPLY ----------------
pages.push({
  slug: 'apply', id: 'pappl', prefix: 'a', title: 'Apply',
  seo: { title: 'Check eligibility | Xtreme Living', description: 'Tell us about yourself and a program advisor will follow up.' },
  sections: [
    { tone: 'paper', anchor: 'Top', padT: 140,
      cells: [
        [
          { t: 'eyebrow', x: 'Eligibility' },
          { t: 'h1', x: "Let's see if it fits" },
          { t: 'lead', x: 'No credit check to start. Tell us who you are and what you are interested in, and a program advisor will follow up with your options.' },
          { t: 'note', x: 'Investors, realtors, land owners, tenants and service providers can all use this form. We only use your details to respond to you.' },
        ],
        [ { t: 'form', formId: '62c24c1e-21cb-4b19-8c1c-de23ec8fcccd' } ],
      ] },
  ],
});

module.exports = { pages };
