// Occupation profiles used by the 2026 US 1099 tax calculator and its pSEO pages.
// Typical deduction amounts are illustrative ranges based on common industry expense patterns,
// not IRS guidance. Replace them with the user's own receipts and Schedule C figures.

import type { FilingStatus } from './us1099Tax';

export interface OccupationDeduction {
  item: string;
  how: string;
  typical: string;
}

export interface OccupationFaq {
  q: string;
  a: string;
}

export interface Occupation {
  slug: string;
  name: string;
  shortName: string;
  emoji: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  incomeRange: string;
  reporting: string;
  deductions: OccupationDeduction[];
  mileage: string;
  defaults: {
    gross1099: number;
    expenses: number;
    wages: number;
    filing: FilingStatus;
    state: string;
    sstb: boolean;
  };
  exampleNote: string;
  pitfalls: string[];
  faqs: OccupationFaq[];
}

export const US_OCCUPATIONS: Occupation[] = [
  {
    slug: 'uber-lyft-driver',
    name: 'Uber & Lyft driver',
    shortName: 'Rideshare driver',
    emoji: '🚗',
    metaTitle: 'Uber & Lyft Driver Tax Calculator 2026 — 1099 Taxes, Mileage & Quarterly Payments',
    metaDescription:
      'Estimate 2026 taxes for Uber and Lyft drivers: self-employment tax, federal and state income tax, the 72.5¢/76¢ per-mile deduction, and quarterly estimated payments.',
    intro:
      'Rideshare drivers are independent contractors, so nothing is withheld from the money Uber or Lyft deposits. Every dollar of gross fares, tips and quest bonuses arrives before federal income tax (10%–37%), self-employment tax (15.3%) and state tax are taken out. Because the platform pays you the gross amount and then subtracts its service fee, two numbers decide your tax bill: your net profit after the service fee and your business miles.',
    incomeRange: 'Most full-time drivers report $45,000–$80,000 of gross platform earnings a year.',
    reporting:
      'Uber and Lyft report your gross earnings on Form 1099-K when you clear $20,000 and 200 transactions, and on Form 1099-NEC for other incentive payments. You owe tax on the income whether or not a form arrives.',
    deductions: [
      {
        item: 'Business mileage',
        how: 'Vehicle miles driven with a passenger or while waiting for a request, using the standard mileage rate (72.5¢ per mile January–June 2026, 76¢ July–December).',
        typical: '20,000–35,000 miles a year, worth $14,500–$26,600',
      },
      {
        item: 'Platform service fee',
        how: 'Uber and Lyft list booking and service fees on their annual tax summaries. Your 1099-K shows gross fares, so the fee is a deductible expense rather than money you never earned.',
        typical: '25%–35% of gross fares',
      },
      {
        item: 'Phone and data plan',
        how: 'The business share of your monthly bill while the app is running and the phone is mounted in the car.',
        typical: '$600–$1,200',
      },
      {
        item: 'Rideshare endorsement insurance',
        how: 'The extra coverage your personal auto policy charges for driving with passengers.',
        typical: '$300–$900',
      },
      {
        item: 'Supplies and cleaning',
        how: 'Water, mints, phone mount, charger cables, dashcam, car washes and interior cleaning between shifts.',
        typical: '$400–$1,200',
      },
      {
        item: 'Tolls and airport fees',
        how: 'Tolls, airport pickup fees and parking paid while working, which the apps do not always reimburse.',
        typical: '$200–$800',
      },
    ],
    mileage:
      'Keep a log from day one: date, miles, and whether the app was on. Without a log the IRS can disallow the whole deduction. Once you claim the standard mileage rate in the first year the car was used for business, you can switch to actual expenses later, but not the other way around.',
    defaults: { gross1099: 60_000, expenses: 21_000, wages: 0, filing: 'single', state: 'california', sstb: false },
    exampleNote:
      'A driver with $60,000 of gross fares, $21,000 of expenses (mostly 28,000 business miles) and no other job.',
    pitfalls: [
      'Commuting miles from home to the first pickup are not deductible; miles between trips are.',
      'You cannot deduct both the standard mileage rate and gas, insurance and repairs for the same car.',
      'The IRS treats a vehicle used entirely for rideshare as listed property, so keep the log and odometer readings.',
    ],
    faqs: [
      {
        q: 'Do Uber and Lyft drivers pay self-employment tax?',
        a: 'Yes. Because you are an independent contractor, you pay the full 15.3% self-employment tax on 92.35% of your net profit: 12.4% Social Security up to the $184,500 wage base and 2.9% Medicare with no cap. The employer half your driver friends who are employees never see is your responsibility, but you deduct half of it before income tax.',
      },
      {
        q: 'Should I use the mileage deduction or actual car expenses?',
        a: 'For most drivers the standard mileage rate wins, because it bundles depreciation, insurance, repairs and fuel into 72.5¢–76¢ per mile. Actual expenses can be better with an expensive car and very high repair costs, but you then have to track every receipt and split personal use.',
      },
      {
        q: 'How much should I set aside each week?',
        a: 'A single driver in California earning $60,000 of gross fares with typical expenses owes roughly 20%–24% of net profit in total tax, so putting 20%–25% of each payout into a separate account covers the quarterly payments without a surprise in April.',
      },
    ],
  },
  {
    slug: 'doordash-instacart-courier',
    name: 'DoorDash, Instacart & Amazon Flex courier',
    shortName: 'Delivery courier',
    emoji: '🛵',
    metaTitle: 'DoorDash & Instacart Courier Tax Calculator 2026 — 1099 Self-Employment Tax',
    metaDescription:
      'Work out 2026 taxes for DoorDash, Instacart, Uber Eats or Amazon Flex work: mileage deduction, self-employment tax, income tax by state and quarterly estimates.',
    intro:
      'Delivery couriers earn a per-offer fee plus tips, and every platform treats you as a contractor. The work produces a lot of small transactions — and a lot of deductible miles. If you deliver by car, the mileage deduction usually erases a third of your gross pay; if you deliver by bike or on foot, the deductions are smaller but so are the costs, which means more of the money is taxable.',
    incomeRange: 'Part-time couriers often report $15,000–$30,000; full-time multi-app couriers $40,000–$70,000.',
    reporting:
      'Platforms issue Form 1099-K above $20,000 and 200 transactions and Form 1099-NEC for guaranteed-pay or bonus payments. Multi-apping means several 1099s to add together.',
    deductions: [
      {
        item: 'Mileage while on a delivery',
        how: 'Miles from accepting an offer to dropping it off, at 72.5¢ or 76¢ per mile depending on the half of 2026.',
        typical: '12,000–25,000 miles, worth $8,700–$19,000',
      },
      {
        item: 'Insulated bags and equipment',
        how: 'Hot bags, catering bags, drink carriers, a phone mount, a power bank and a delivery backpack.',
        typical: '$150–$600 in the first year, less after',
      },
      {
        item: 'Bike, e-bike and scooter costs',
        how: 'If you deliver by bike: the business share of the purchase price or lease, batteries, tires, brakes, locks and repairs.',
        typical: '$500–$2,000',
      },
      {
        item: 'Phone plan share',
        how: 'The percentage of your data plan used for accepting offers and navigation.',
        typical: '$400–$900',
      },
      {
        item: 'Parking, tolls and tickets for parking',
        how: 'Parking meters and tolls during deliveries. (Moving violations are never deductible.)',
        typical: '$100–$500',
      },
      {
        item: 'Delivery insurance',
        how: 'An occupational accident policy or the auto coverage your personal policy requires for delivery use.',
        typical: '$200–$800',
      },
    ],
    mileage:
      'Multi-app drivers should log miles per app rather than per shift, because only miles driven while on an active offer or waiting in a delivery zone count. Mileage logged while driving to your first zone from home is commuting.',
    defaults: { gross1099: 40_000, expenses: 12_500, wages: 0, filing: 'single', state: 'texas', sstb: false },
    exampleNote:
      'A courier with $40,000 of platform earnings and $12,500 of expenses, mostly 16,000 miles plus bags and phone.',
    pitfalls: [
      'A 1099-K shows gross payments including tips and customer fees; if the platform also charges you a fee, deduct it rather than reporting the net number only.',
      'Delivering in a car you also use personally means only the business percentage of insurance and repairs is deductible.',
      'Cash tips are taxable even though no form reports them.',
    ],
    faqs: [
      {
        q: 'I made less than $20,000 — do I still owe tax?',
        a: 'Yes. The $20,000 and 200 transaction threshold only decides whether the platform files a 1099-K. All income is taxable, and if your net self-employment profit is $400 or more you also owe self-employment tax and must file Schedule SE.',
      },
      {
        q: 'Do I owe tax if I deliver part-time on top of a W-2 job?',
        a: 'Usually yes, and at your marginal rate. The W-2 job fills your lower brackets and counts toward the $184,500 Social Security wage base, so delivery profit is taxed at the top of your bracket at the job, plus 15.3% self-employment tax (12.4% only until the wage base is used up).',
      },
      {
        q: 'Can I deduct my phone if I only use it for deliveries?',
        a: 'You can deduct the business share of a phone you also use personally, which is usually 30%–50% for a part-time courier. A second phone used only for work is deductible in full.',
      },
    ],
  },
  {
    slug: 'freelancer-consultant',
    name: 'Freelancer & consultant',
    shortName: 'Freelancer',
    emoji: '💼',
    metaTitle: 'Freelancer & Consultant Tax Calculator 2026 — 1099 Taxes, QBI & Quarterly Estimates',
    metaDescription:
      'Estimate 2026 taxes on freelance and consulting income: self-employment tax, the QBI deduction and its phase-out for service businesses, state tax and quarterly payments.',
    intro:
      'Freelancers and consultants usually earn more per hour and spend less on equipment than gig workers, which means a higher share of revenue is taxable. The two levers that matter are deductible business expenses (software, home office, subcontractors, professional development) and the qualified business income deduction, which starts to disappear above $201,750 of taxable income for single filers because consulting is a specified service trade or business.',
    incomeRange: 'Solo freelancers commonly report $60,000–$200,000 of revenue; consultants with retainers often more.',
    reporting:
      'Clients file Form 1099-NEC for payments of $600 or more, and payment processors file Form 1099-K above $20,000 and 200 transactions. Foreign clients and some platforms report nothing, but the income is still taxable.',
    deductions: [
      {
        item: 'Home office',
        how: 'The simplified method gives $5 per square foot up to 300 square feet ($1,500), or use actual expenses by the exclusive-use percentage.',
        typical: '$1,200–$1,500 simplified',
      },
      {
        item: 'Software and subscriptions',
        how: 'Design, development, accounting, project management and AI tools used for client work.',
        typical: '$1,200–$6,000',
      },
      {
        item: 'Contractors and subcontractors',
        how: 'Payments to other freelancers for work you resold. File Form 1099-NEC for anyone paid $600 or more.',
        typical: '10%–30% of revenue',
      },
      {
        item: 'Professional development',
        how: 'Courses, certifications, conferences, books and professional association dues.',
        typical: '$500–$4,000',
      },
      {
        item: 'Business insurance and bank fees',
        how: 'Errors and omissions or liability policies, plus business account and payment processing fees.',
        typical: '$300–$2,000',
      },
      {
        item: 'Client-facing travel and meals',
        how: 'Travel to client sites and business meals (meals are 50% deductible).',
        typical: '$500–$5,000',
      },
      {
        item: 'Retirement and health insurance',
        how: 'Solo 401(k) or SEP-IRA contributions and self-employed health insurance premiums, deductible before income tax but not before self-employment tax.',
        typical: '$5,000–$30,000',
      },
    ],
    mileage:
      'Miles to client sites, the bank and the post office are deductible at the standard rate. The daily trip from home to your usual coworking space or office is commuting and is not deductible.',
    defaults: { gross1099: 120_000, expenses: 12_000, wages: 0, filing: 'single', state: 'new-york', sstb: true },
    exampleNote:
      'A consultant with $120,000 of revenue, $12,000 of expenses and no W-2 income, filing single in New York State.',
    pitfalls: [
      'Above the QBI threshold a consultant loses part or all of the 20% deduction, which can make an extra $10,000 of income cost far more than 24%.',
      'An LLC does not change self-employment tax; only an S-corp election can, and it adds payroll and filing costs that rarely pay off below roughly $80,000 of profit.',
      'Setting aside 30% of every invoice is the simplest way to stay ahead of quarterly payments when income is uneven.',
    ],
    faqs: [
      {
        q: 'What is the QBI deduction and do freelancers get it?',
        a: 'It is a deduction of up to 20% of qualified business income that lowers taxable income without lowering self-employment tax. In 2026 it is fully available when taxable income is at or below $201,750 (single) or $403,500 (joint), phases out over the next $75,000 or $150,000 for consulting, law, health, financial services and other specified service businesses, and is lost above that range for those fields.',
      },
      {
        q: 'Should I form an S-corp to cut self-employment tax?',
        a: 'An S-corp lets you take a reasonable salary and treat the rest as distributions free of the 15.3% tax, but you then pay payroll tax filings, state fees and often an accountant. The break-even is usually around $80,000–$100,000 of net profit, and paying yourself too little is a common audit trigger.',
      },
      {
        q: 'How do quarterly estimated taxes work with uneven income?',
        a: 'You can pay four equal installments, or use the annualized income installment method to match each quarter to the income actually earned. Either way, paying at least 90% of this year’s tax or 100% of last year’s (110% if last year’s AGI exceeded $150,000) avoids the underpayment penalty.',
      },
    ],
  },
  {
    slug: 'content-creator-youtuber',
    name: 'Content creator & YouTuber',
    shortName: 'Content creator',
    emoji: '🎬',
    metaTitle: 'YouTuber & Content Creator Tax Calculator 2026 — 1099 Income, Equipment & QBI',
    metaDescription:
      'Calculate 2026 taxes on YouTube, TikTok, Twitch and sponsorship income: self-employment tax, equipment write-offs, the QBI deduction and quarterly payments.',
    intro:
      'Creator income arrives from several directions at once: platform payouts, sponsorship invoices, affiliate commissions, memberships and merch. Each source has its own paperwork, but all of it lands on the same Schedule C. What separates a profitable creator from a tax bill that hurts is treating production as a real business — writing off gear, software, editing help and the studio share of your home, and paying estimates on time.',
    incomeRange: 'Creators who do this full time typically report $30,000–$150,000; the largest channels far more.',
    reporting:
      'Google pays YouTube ad revenue through AdSense with Form 1099-NEC, sponsors send Form 1099-NEC, and payment platforms send Form 1099-K above $20,000 and 200 transactions. Free products and trips given in exchange for promotion count as taxable income at fair market value.',
    deductions: [
      {
        item: 'Cameras, lenses, lighting and audio',
        how: 'Deduct in full under the de minimis safe harbor for items under $2,500, or use Section 179 for larger gear bought and placed in service this year.',
        typical: '$1,000–$8,000',
      },
      {
        item: 'Editing and production help',
        how: 'Payments to editors, thumbnail designers, writers and voice talent. File Form 1099-NEC above $600 per person.',
        typical: '$1,000–$20,000',
      },
      {
        item: 'Software and licensing',
        how: 'Editing suites, stock footage, music licensing, scheduling tools and cloud storage.',
        typical: '$600–$3,000',
      },
      {
        item: 'Studio space',
        how: 'The exclusive-use share of a home office at $5 per square foot, or rent for a separate studio.',
        typical: '$1,500–$12,000',
      },
      {
        item: 'Props, sets and shoot travel',
        how: 'Anything bought for a video, plus trips taken specifically to film. Personal vlogs and family trips are not deductible.',
        typical: '$500–$6,000',
      },
      {
        item: 'Internet and phone share',
        how: 'The business percentage of the connection you upload over.',
        typical: '$400–$1,200',
      },
    ],
    mileage:
      'Miles driven to film, to a sponsor shoot or to pick up props are deductible. Mileage recorded while traveling for personal reasons is not, even if a camera is in the car.',
    defaults: { gross1099: 80_000, expenses: 15_000, wages: 0, filing: 'single', state: 'texas', sstb: false },
    exampleNote:
      'A creator with $80,000 of ad, sponsorship and affiliate income and $15,000 of expenses, filing single with no other job.',
    pitfalls: [
      'Treating the channel as a hobby can disallow the losses; a consistent profit motive, separate bank account and businesslike records are what protect the deductions.',
      'Sponsorship fees received before the deliverable is produced are income when received, not when the video goes live.',
      'Gifts and free stays in exchange for content are income at fair market value, and the sponsor may send a 1099 for them.',
    ],
    faqs: [
      {
        q: 'Do I need to pay tax on income from a small channel?',
        a: 'Yes. There is no de minimis exemption for self-employment income; once net profit reaches $400 you owe self-employment tax and must file. Many creators owe nothing in income tax at low profit levels because of the standard deduction, but the 15.3% self-employment tax still applies.',
      },
      {
        q: 'Can I deduct a camera or computer I also use personally?',
        a: 'You can deduct the business percentage of shared equipment, or deduct the full cost of equipment used exclusively for the channel. Equipment under $2,500 per item can be expensed immediately instead of depreciated over several years.',
      },
      {
        q: 'How is YouTube ad revenue reported?',
        a: 'Google issues Form 1099-NEC for AdSense earnings because it treats the payment as nonemployee compensation, so ad revenue is business income subject to self-employment tax, not royalty income.',
      },
    ],
  },
  {
    slug: 'real-estate-agent',
    name: 'Real estate agent',
    shortName: 'Real estate agent',
    emoji: '🏡',
    metaTitle: 'Real Estate Agent Tax Calculator 2026 — 1099 Commission Income & Self-Employment Tax',
    metaDescription:
      'Estimate 2026 taxes for real estate agents on 1099 commission income: brokerage splits, self-employment tax, mileage, marketing costs and quarterly estimates by state.',
    intro:
      'Real estate agents are paid by commission and receive a 1099 from their brokerage, usually after the split, desk fee and franchise fee come off the top. Income is lumpy — nothing for two months, then three closings in one — which makes quarterly estimated payments the hardest part of the year. Agents also tend to carry real business costs: licensing, marketing, lockboxes, staging and a lot of miles.',
    incomeRange: 'New agents often net $30,000–$60,000; experienced agents $80,000–$250,000 in gross commissions.',
    reporting:
      'The brokerage issues Form 1099-NEC for commissions paid to you. If you are a statutory non-employee, income is self-employment income even though you work under a broker’s license.',
    deductions: [
      {
        item: 'Brokerage and desk fees',
        how: 'Transaction fees, desk fees and franchise fees your brokerage charges, which reduce the commission you actually keep.',
        typical: '10%–30% of gross commission',
      },
      {
        item: 'Licensing and dues',
        how: 'State license renewal, Realtor association dues, MLS fees and continuing education.',
        typical: '$1,000–$4,000',
      },
      {
        item: 'Marketing',
        how: 'Listing photography, signs, flyers, ads, website hosting, client events and open-house supplies.',
        typical: '$2,000–$12,000',
      },
      {
        item: 'Staging and listing prep',
        how: 'Staging, cleaning, landscaping and small repairs paid to help a listing sell.',
        typical: '$1,000–$10,000',
      },
      {
        item: 'Mileage',
        how: 'Showings, inspections, appraisals and closings at 72.5¢ or 76¢ per mile, tracked by appointment.',
        typical: '10,000–20,000 miles, worth $7,250–$15,200',
      },
      {
        item: 'Insurance and technology',
        how: 'Errors and omissions coverage, health insurance and CRM, e-signature and transaction software.',
        typical: '$1,000–$4,000',
      },
      {
        item: 'Client gifts',
        how: 'Deductible up to $25 per recipient per year for business gifts; meals with clients are 50% deductible.',
        typical: '$200–$2,000',
      },
    ],
    mileage:
      'Log miles per appointment rather than per day. The drive from home to the office and back is commuting; home to a showing is generally deductible business travel because your office is wherever you are working.',
    defaults: { gross1099: 150_000, expenses: 25_000, wages: 0, filing: 'joint', state: 'florida', sstb: false },
    exampleNote:
      'An agent with $150,000 of net commissions after the brokerage split, $25,000 of expenses, filing jointly in Florida.',
    pitfalls: [
      'Most agents are not S-corp candidates at low profit levels, but at $150,000 of net profit the self-employment tax on the whole amount is worth an accountant’s second look.',
      'Commission advances and draws are taxable when received, even if the closing later falls through.',
      'A home office used for paperwork and marketing must be exclusive-use; a corner of the living room does not qualify.',
    ],
    faqs: [
      {
        q: 'Are real estate agents self-employed for tax purposes?',
        a: 'Usually yes. Statutory non-employees — real estate agents, direct sellers and certain companion sitters — are treated as self-employed even when a broker controls some of their work, so they pay self-employment tax and file Schedule C.',
      },
      {
        q: 'Can I deduct the entire commission before the brokerage split?',
        a: 'Only the commission actually paid to you appears on your 1099-NEC. If the broker’s split is withheld before payment, you report the reduced amount and do not deduct the split again; if you are paid gross and then pay fees back, those fees are deductible.',
      },
      {
        q: 'How do I handle quarterly taxes with irregular closings?',
        a: 'Use the annualized installment method to base each quarter on income actually received, or pay equal installments based on last year’s tax. Either way, a separate tax savings account funded at each closing prevents the September and January squeeze.',
      },
    ],
  },
  {
    slug: 'contractor-handyman',
    name: 'Contractor & handyman',
    shortName: 'Contractor',
    emoji: '🔧',
    metaTitle: 'Contractor & Handyman Tax Calculator 2026 — 1099 Self-Employment Tax & Tool Write-Offs',
    metaDescription:
      'Estimate 2026 taxes for contractors, handymen and home-service pros: 1099 income, materials, truck and tool deductions, self-employment tax and quarterly payments.',
    intro:
      'Home-service contractors get paid by homeowners, property managers and general contractors, often with a mix of checks, cards and payment apps. Materials, tools and a work truck are real costs that come out of your gross before tax — but only if you can show the receipts and separate business use from personal use. Because profit per job is high, the self-employment tax is usually the largest single line on the bill.',
    incomeRange: 'Solo handymen commonly report $50,000–$120,000 of revenue; established contractors with crews more.',
    reporting:
      'General contractors and property managers file Form 1099-NEC above $600. Payment apps and marketplaces such as Angi or Thumbtack file Form 1099-K above $20,000 and 200 transactions. Homeowner checks often arrive with no form at all.',
    deductions: [
      {
        item: 'Materials and supplies',
        how: 'Lumber, fixtures, paint, fasteners and consumables bought for specific jobs, plus the cost of any materials you supplied but were not reimbursed for.',
        typical: '20%–35% of revenue',
      },
      {
        item: 'Tools and equipment',
        how: 'Tools under $2,500 per item can be expensed immediately; larger equipment can go through Section 179 or bonus depreciation.',
        typical: '$2,000–$15,000',
      },
      {
        item: 'Work truck or van',
        how: 'Standard mileage at 72.5¢/76¢ per mile, or actual costs (fuel, repairs, insurance, depreciation) times the business-use percentage.',
        typical: '15,000–30,000 miles, worth $11,000–$22,800',
      },
      {
        item: 'Insurance and licenses',
        how: 'General liability, workers’ compensation, commercial auto, contractor license and permit fees.',
        typical: '$1,500–$8,000',
      },
      {
        item: 'Subcontractors',
        how: 'Payments to helpers and other trades. File Form 1099-NEC for anyone paid $600 or more for services.',
        typical: 'varies widely',
      },
      {
        item: 'Jobsite costs',
        how: 'Dumpster rental, equipment rental, parking permits, storage, and the business share of your phone.',
        typical: '$1,000–$6,000',
      },
    ],
    mileage:
      'Driving from home to the shop and then to jobs is commuting; driving from one jobsite to the next is deductible. If you carry bulky tools you cannot otherwise store, the trip from home to a jobsite can qualify as deductible business travel.',
    defaults: { gross1099: 90_000, expenses: 30_000, wages: 0, filing: 'joint', state: 'texas', sstb: false },
    exampleNote:
      'A handyman with $90,000 of revenue and $30,000 of materials, tools and truck costs, filing jointly in Texas.',
    pitfalls: [
      'Paying helpers in cash without a 1099-NEC creates a deduction you cannot defend and a filing requirement you have skipped.',
      'A truck used 60% for work lets you deduct 60% of its costs, not all of them; the mileage method handles that split automatically.',
      'Large jobs paid by card can produce a 1099-K for the gross amount, including materials you passed through at cost.',
    ],
    faqs: [
      {
        q: 'Is an S-corp worth it for a contractor?',
        a: 'Often yes above roughly $80,000–$100,000 of net profit, because the self-employment tax on profit above a reasonable salary disappears. The trade-off is payroll filings, a separate business account, workers’ comp and a stricter set of records — worth pricing with an accountant before electing.',
      },
      {
        q: 'Can I deduct my truck if I also drive it personally?',
        a: 'You deduct only the business share. The standard mileage rate does this for you by counting only business miles; with actual expenses you multiply every cost by the business-use percentage from your log.',
      },
      {
        q: 'Do I charge sales tax on labor?',
        a: 'It depends on the state and on whether you are improving or repairing real property. Most states tax materials but not separately stated installation labor on a capital improvement; repairs are taxed differently. This calculator covers income tax only, not sales tax.',
      },
    ],
  },
];

export function getOccupation(slug: string): Occupation | undefined {
  return US_OCCUPATIONS.find((o) => o.slug === slug);
}
