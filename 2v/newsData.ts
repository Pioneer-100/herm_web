export type NewsCategory = 'Hermit Updates' | 'Energy News' | 'Policy & SADC';

export interface NewsItem {
  id: string;
  category: NewsCategory;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
  source: string;
  location: string;
  tags: string[];
  featured?: boolean;
  /** Optional external URL if linking out to an official report or press article */
  externalUrl?: string;
}

/**
 * Curated 2026 major energy headlines and Hermit Advisory updates.
 * Ordered with flagship and latest 2026 sector briefings first.
 */
export const newsItems: NewsItem[] = [
  {
    id: 'ghp-kariba-500mw-floating-solar-2026',
    category: 'Energy News',
    date: '2–3 March 2026',
    readTime: '3 min read',
    featured: true,
    title: 'Green Hybrid Power launches 500 MW Kariba floating solar project',
    summary:
      'Green Hybrid Power marked a development milestone for its proposed utility-scale floating solar plant at Lake Kariba to diversify Zimbabwe’s electricity supply.',
    body: [
      'Green Hybrid Power reported launching its planned 500 MW floating solar development at Lake Kariba, a project intended to diversify Zimbabwe’s electricity supply. The vehicle was set up by the Intensive Energy Users Group, the planned off-taker under a 20-year PPA.',
      'Afreximbank has provided US$4.4 million for feasibility studies, and the developers targeted financial close by October 2026 on a US$400 million first phase; no reviewed report confirms financial close yet.',
      'Floating PV can add supply without relying on turbine water releases, though quoted project capacity has shifted between 150 MW and 1 GW across public announcements, underscoring the need to distinguish development milestones carefully.'
    ],
    source: 'Green Hybrid Power · Equity Axis',
    location: 'Lake Kariba, Zimbabwe',
    tags: ['Floating Solar', 'Lake Kariba', 'Renewables & Investment', 'IEUG'],
    externalUrl: 'https://greenhybridpower.com'
  },
  {
    id: 'kariba-water-allocation-cut-2027',
    category: 'Energy News',
    date: '16 November 2026',
    readTime: '3 min read',
    title: 'Kariba water allocation cut by 36 percent for 2027',
    summary:
      'Zimbabwe and Zambia face a smaller shared hydropower water budget in 2027 after the Zambezi River Authority reduced power-generation allocations.',
    body: [
      'The Zambezi River Authority cut the combined Zimbabwe–Zambia water budget for power generation from 36 billion cubic metres in 2026 to 23 billion cubic metres in 2027, citing El Niño-related rainfall concerns, allocating 11.5 billion cubic metres to each country.',
      'Kariba South has 1,050 MW of installed capacity, but its generation output is constrained by the volume of water it may use rather than representing a fixed MW output. The lower allocation requires tighter hydro dispatch and alternative supply planning in both countries.',
      'At the same time, Hwange Units 7 and 8 (normally 600 MW) went offline for maintenance from 15 November, with scheduled returns on 4 and 26 January 2027.'
    ],
    source: 'Agriculture.co.zw · The Anchor · Green Building Africa',
    location: 'Kariba Basin (Zimbabwe & Zambia)',
    tags: ['Supply & Grid', 'Hydropower', 'Zambezi River Authority', 'Dispatch']
  },
  {
    id: 'zimbabwe-100m-electricity-imports-hwange',
    category: 'Energy News',
    date: 'Late November 2026',
    readTime: '3 min read',
    title: 'Zimbabwe pays US$100 million for electricity imports amid Hwange maintenance',
    summary:
      'Zimbabwe turned to regional electricity suppliers during scheduled maintenance of key Hwange generating units to cushion domestic supply.',
    body: [
      'Regional electricity purchases were reported to have cost US$100 million as Zimbabwe sought to maintain power supply while Hwange Units 7 and 8 underwent scheduled maintenance. ZESA’s notice of 12 November took the units offline from 15 November, cutting an estimated 546 MW when dependable capacity of 1,200–1,600 MW already trailed peak demand of about 2,000 MW.',
      'Electricity imports, new independent power producers (IPPs), and solar generation are being relied upon to limit load shedding, alongside a US$210 million Afreximbank facility that partly funds Southern African Power Pool trading.',
      'While regional imports help bridge short-term generation deficits, they also increase exposure to regional power availability, import tariffs, and foreign-currency costs.'
    ],
    source: 'bne IntelliNews · Green Building Africa',
    location: 'Hwange & SAPP Corridor',
    tags: ['Supply & Grid', 'Hwange', 'Electricity Imports', 'SAPP']
  },
  {
    id: 'national-grid-rehabilitation-2-4-billion',
    category: 'Energy News',
    date: '18 November 2026',
    readTime: '3 min read',
    title: 'National grid rehabilitation requires US$2.4 billion',
    summary:
      'ZESA identified at least US$2.4 billion in transmission and distribution upgrade needs and called for private capital to modernise ageing networks.',
    body: [
      'The national power utility identified major transmission and distribution investment requirements and called for private capital to modernise ageing network infrastructure. ZESA senior manager John Diya stated in remarks published on 18 November that the utility needs at least US$2.4 billion from the private sector.',
      'Network rehabilitation could reduce technical faults, congestion, and customer connection delays, highlighting that supply interruptions frequently stem from grid constraints rather than generation shortfalls alone.',
      'ZELA notes that a primary transmission and distribution licence still costs US$60,000 regardless of technology, and points out that the US$2.4 billion figure represents an identified funding requirement rather than an approved investment budget.'
    ],
    source: 'Harare Post · NewsDay · ZELA',
    location: 'Zimbabwe National Grid',
    tags: ['Supply & Grid', 'Transmission', 'Grid Rehabilitation', 'ZESA']
  },
  {
    id: 'zesa-346-days-without-load-shedding',
    category: 'Energy News',
    date: '4 December 2026',
    readTime: '3 min read',
    title: 'ZESA reports 346 days without load shedding',
    summary:
      'ZESA Holdings announced 346 consecutive days without load shedding as of 4 December 2026, closing in on a full calendar year.',
    body: [
      'ZESA Holdings announced on 4 December that Zimbabwe has gone 346 days without load shedding, a run that Eng. Ralph Katsande, director of distribution and retail, linked partly to the rollout of prepaid and smart metering.',
      'The streak built steadily through 2026—reaching 41 days in February and 161 days by late May—and made 2026 the first year in more than two decades without load shedding through winter.',
      'ZESA credits Hwange, Kariba South, IPPs, and imports for supply stability, noting that interruptions caused by network faults and planned maintenance do not constitute load shedding, while between 18% and 20% of purchased power is still lost to tampering, theft, and unpaid bills.'
    ],
    source: 'The Herald · ZELA',
    location: 'Zimbabwe',
    tags: ['Supply & Grid', 'ZESA', 'Smart Metering', 'Grid Reliability']
  },
  {
    id: 'net-metering-reaches-118mw-milestone',
    category: 'Energy News',
    date: '28 April 2026',
    readTime: '3 min read',
    title: 'Net metering reaches 118 MW milestone',
    summary:
      'Distributed renewable generation now contributes 118 MW of net-metering capacity across Zimbabwe’s residential, commercial, industrial, and agricultural users.',
    body: [
      'ZESA reported 118 MW of net-metering capacity, reflecting rapid participation by households and businesses generating renewable electricity and exporting surplus power to the national grid—up from just 2.1 MW across 81 connections at the end of 2021.',
      'Users now span residential, commercial, industrial, and agricultural customers. Statutory Instrument 127 of 2026 extends net metering, and ZETDC is waiving upfront connection fees until March 2027.',
      'Installed capacity differs from continuous available power: ZESA’s 31 May system report listed 121.2 MW of installed IPP and captive solar, of which 91 MW was available.'
    ],
    source: 'The Herald · Energy News Network · ZELA',
    location: 'Zimbabwe',
    tags: ['Supply & Grid', 'Net Metering', 'Distributed Solar', 'SI 127']
  },
  {
    id: 'energy-indaba-2026-5000mw-goal-2030',
    category: 'Policy & SADC',
    date: '10 December 2026',
    readTime: '4 min read',
    title: 'Energy Indaba 2026: Moyo sets a 5,000 MW generation goal for 2030',
    summary:
      'At the Zimbabwe Energy Indaba in Harare (8–12 December 2026), Energy Minister July Moyo tied public and private investment to a target exceeding 5,000 MW by 2030.',
    body: [
      'Speaking at the Zimbabwe Energy Indaba in Harare, Minister July Moyo said Zimbabwe is generating between 1,500 MW and 1,875 MW against 3,275 MW of installed capacity, with national demand estimated at around 2,200 MW. He noted demand planning must account for cross-sector growth to 2045 across solar, hydro, thermal, wind, geothermal, coal, methane gas, and nuclear options, with ZESA open to joint or independent project delivery.',
      'Minister Moyo highlighted data centres as a new driver of electricity demand, urged pension funds and insurers to view power infrastructure as long-term return investments, and called on public and private institutions to strengthen climate-finance mobilisation.',
      'On energy access, Government aims to electrify all primary and secondary schools, clinics, and public institutions by next year through the 6% Rural Electrification Fund levy; the 5,000 MW target remains a stated policy ambition without a published financing or project schedule.'
    ],
    source: 'The Herald · Zimbabwe Situation',
    location: 'Harare, Zimbabwe',
    tags: ['Energy Indaba 2026', '5,000 MW Target', 'Climate Finance', 'Power Planning']
  },
  {
    id: 'private-investors-transmission-concessions-indaba',
    category: 'Policy & SADC',
    date: '10 December 2026',
    readTime: '3 min read',
    title: 'Private investors invited to finance or run electricity transmission lines',
    summary:
      'Government indicated private investors can fund transmission expansion or participate through concession arrangements while ZESA retains overall system responsibility.',
    body: [
      'Speaking at the Zimbabwe Energy Indaba, Minister Moyo said Government is open to letting private institutional investors—including pension funds, insurers, and commercial banks—finance transmission infrastructure or operate lines through concession structures, with ZESA keeping overall system responsibility.',
      'He argued that regional supply constraints are often caused by transmission bottlenecks rather than generation shortages alone, pointing to past constraints moving power across Mozambique, South Africa, Zambia, and the DRC while framing Zimbabwe’s central position in the Southern African Power Pool as a power-trading opportunity.',
      'Government has also drafted a framework with private-sector input to extend grid power to new urban settlements built without electricity access, following ZESA’s US$2.4 billion rehabilitation call and July’s backbone (SI 128) and export (SI 118) instruments; specific concession terms and tariffs have not yet been published.'
    ],
    source: 'The Herald · Zimbabwe Situation',
    location: 'Harare & SAPP',
    tags: ['Energy Indaba 2026', 'Transmission', 'Concessions', 'SAPP']
  },
  {
    id: 'zb-bank-zesa-grid-connections-deal',
    category: 'Energy News',
    date: '10 December 2026',
    readTime: '3 min read',
    title: 'ZB Bank and ZESA sign deal to finance grid connections for unserved communities',
    summary:
      'ZB Bank and ZESA signed a sideline Indaba agreement to finance shared grid infrastructure so unserved communities do not bear the full upfront connection cost.',
    body: [
      'ZESA chief executive Eng. Cletus Nyachowe and ZB Financial Holdings group CEO Dr Shepherd Fungura signed the agreement on the sidelines of the Energy Indaba, witnessed by Minister Moyo, supporting ZESA’s target of 320,000 new household connections a year against a 62% national access rate.',
      'ZESA COO Eng. Howard Choga described the partnership as a practical financing model aligned with Government’s Mission 300 access target, with repayments collected through ZESA’s prepaid Utility Management System and supported by ZB’s sustainability certification and Green Climate Fund accreditation.',
      'Media reports describe the arrangement as a memorandum of understanding expected to connect more than 12,700 households, though exact facility size and implementation timelines were not disclosed.'
    ],
    source: 'The Herald · Business Times · Daily News',
    location: 'Zimbabwe',
    tags: ['Energy Indaba 2026', 'ZB Bank', 'ZESA', 'Mission 300']
  },
  {
    id: 'si-125-si-126-renewable-licensing-cuts',
    category: 'Policy & SADC',
    date: '31 July 2026',
    readTime: '3 min read',
    title: 'Statutory instruments cut licensing costs for renewables (SI 125 and SI 126)',
    summary:
      'July 2026 statutory instruments give renewable energy projects a clear regulatory cost advantage over fossil-fuel plants across captive and commercial scales.',
    body: [
      'Under SI 125, renewable generation for own consumption pays no licence fee at any size, while commercial renewable projects up to 10 MW pay only a US$20 application fee. Above 10 MW, solar PV pays US$2,875 plus US$1,437.50 per 25 MW, compared with US$10,000 plus US$5,000 per 25 MW for non-renewable plants.',
      'Under SI 126, own-use installations between 100 kW and 10 MW only need to register with ZERA for a US$10 fee before construction; plants above 10 MW still require a full generation licence.',
      'ZELA notes the reforms materially lower upfront development costs for mines, factories, and farms, though neither statutory instrument mandates consultation with local communities on project land.'
    ],
    source: 'Zimbabwe Environmental Law Organisation (ZELA) · Energy News Network',
    location: 'Zimbabwe',
    tags: ['Policy & Regulation', 'SI 125', 'SI 126', 'ZERA']
  },
  {
    id: 'si-122-mandatory-energy-audits',
    category: 'Policy & SADC',
    date: '31 July 2026',
    readTime: '4 min read',
    title: 'Statutory instrument makes energy audits compulsory for large energy users (SI 122)',
    summary:
      'SI 122 transforms energy efficiency from voluntary practice into a legal compliance duty for factories, mines, farms, and large commercial buildings.',
    body: [
      'The Electricity (Energy Management) Regulations, 2026 apply to designated facilities with installed capacity of at least 100 kVA, or maximum-demand customers of a distribution licensee. Existing facilities must file an ISO 50001-based energy management policy with ZERA within 12 months, appoint a licensed energy manager, and maintain consumption records for five years.',
      'Each facility must undergo an audit by a licensed energy auditor at least once every three years, submit a three-year energy efficiency investment plan, and implement at least 50% of identified savings within three years of filing.',
      'Operating without a licence or failing to submit an audit report carries penalties up to Level 5 fines or six months imprisonment, while a referenced revolving energy savings fund still awaits a separate establishing instrument and capital allocation.'
    ],
    source: 'Afriwise · ZELA',
    location: 'Zimbabwe',
    tags: ['Policy & Regulation', 'SI 122', 'Energy Audits', 'ISO 50001']
  },
  {
    id: 'si-128-si-118-private-power-sales-export-caps',
    category: 'Policy & SADC',
    date: '31 July 2026',
    readTime: '3 min read',
    title: 'Private firms may sell electricity as exports are capped (SI 128 and SI 118)',
    summary:
      'Two July 2026 statutory instruments widen private participation in electricity distribution and retail while capping how much generation capacity can be exported.',
    body: [
      'Legal analysis by Bowmans notes that SI 128 allows companies beyond ZETDC to distribute and sell electricity under renewable 25-year licences awarded via competitive bidding, with retail tariffs capped at ZETDC’s approved rates.',
      'Simultaneously, SI 118 limits power exports to 30% of available capacity for generation licensees and 20% of contracted capacity for retail supply licensees. Exports require prior ZERA approval and must wheel over the national transmission network.',
      'While the statutory framework defines market entry rules, Bowmans notes that wheeling arrangements still require clearer tariff certainty and transmission capacity visibility before large-scale private participation accelerates.'
    ],
    source: 'Bowmans via Energy News Network',
    location: 'Zimbabwe',
    tags: ['Policy & Regulation', 'SI 128', 'SI 118', 'Power Wheeling']
  },
  {
    id: 'si-187-solar-product-installer-standards',
    category: 'Policy & SADC',
    date: '20 November 2026',
    readTime: '3 min read',
    title: 'Solar equipment and installers face new standards under SI 187',
    summary:
      'New regulations published on 20 November 2026 aim to keep substandard solar hardware off the market and bring solar installers under ZERA licensing.',
    body: [
      'The Energy Regulatory (Solar Products and Installation) Regulations, 2026 require every solar panel, inverter, battery, charge controller, solar geyser, lantern, and solar kit sold in Zimbabwe to comply with Zimbabwe Standards and International Electrotechnical Commission (IEC) standards.',
      'Manufacturers and importers must register, ZERA must publish a register of approved solar products, installers must hold a ZERA licence and file annual returns, sellers must provide minimum warranties, and inspectors gain authority to enter premises and seize non-compliant goods.',
      'Industry commentary notes that compliance costs and a limited pool of qualified installers could influence implementation speed, making market protection dependent on enforcement.'
    ],
    source: 'NewsDay · Business Times',
    location: 'Zimbabwe',
    tags: ['Policy & Regulation', 'SI 187', 'Solar Standards', 'ZERA']
  },
  {
    id: 'national-budget-2027-renewable-rebates-connections',
    category: 'Policy & SADC',
    date: '19 November 2026',
    readTime: '3 min read',
    title: '2027 National Budget: duty rebates for renewables and storage, 558,335 new connections targeted',
    summary:
      'The 2027 National Budget estimates an ongoing 500 MW deficit and combines equipment duty rebates with an ambitious rural and off-grid electrification drive.',
    body: [
      'Projecting a continuing electricity deficit of roughly 500 MW, Government plans to expand domestic supply through renewable energy projects, thermal power rehabilitation, and strategic hydro developments such as Batoka Gorge.',
      'The budget proposes customs duty rebates on renewable generation and energy-storage equipment and targets 558,335 new household connections in 2027, roughly 37% via mini-grids and standalone solar systems.',
      'The Energy Ministry’s budget allocation of about US$43 million compares with a US$117 million electricity import bill in 2025, with parliamentary committee chairs warning on 2 December that budgeted allocations remain subject to actual treasury disbursements.'
    ],
    source: 'Mining Index · CITE · Equity Axis',
    location: 'Zimbabwe',
    tags: ['Policy & Regulation', '2027 Budget', 'Duty Rebates', 'Energy Storage']
  },
  {
    id: 'zambia-zimbabwe-220m-batoka-gorge-hydropower',
    category: 'Policy & SADC',
    date: 'January 2026',
    readTime: '3 min read',
    title: 'Zambia and Zimbabwe commit US$220 million each to revive Batoka Gorge hydropower',
    summary:
      'The two Zambezi governments reaffirmed the 2,400 MW Batoka Gorge hydropower scheme and committed US$220 million each toward project preparation and revival.',
    body: [
      'Zambia and Zimbabwe each pledged US$220 million toward the estimated US$4.2 billion Batoka Gorge hydropower project on the Zambezi River, designed to share roughly 2,400 MW equally at about 1,200 MW per country. Technical, legal, and financial consultants have been appointed.',
      'Because the combined pledges cover around one-tenth of estimated project costs, delivery still depends on mobilising external private and multilateral capital, and no construction start date has been reported.',
      'Zimbabwe’s 2027 budget highlights Batoka Gorge among major planned generation projects alongside Kariba, though hydropower output remains exposed to Zambezi hydrology as illustrated by Kariba’s 36% water cut for 2027.'
    ],
    source: 'Bloomberg · Bulawayo24 · Mail & Guardian',
    location: 'Batoka Gorge (Zimbabwe & Zambia)',
    tags: ['Regional / Hydropower', 'Batoka Gorge', 'Zambezi Basin', 'SADC']
  },
  {
    id: 'hermit-quad-nexus-advisory-expansion',
    category: 'Hermit Updates',
    date: 'Q4 2026 Update',
    readTime: '3 min read',
    title: 'Expanding Quad Nexus Feasibility Services Across SADC Industrial & Institutional Clients',
    summary:
      'Integrating Energy, Water, Food, and Waste engineering into unified project preparation packages for mines, pension funds, and utilities.',
    body: [
      'Hermit Sustainability Advisory continues to scale its six-stage engagement model across commercial rooftop solar portfolios, agri-processing energy efficiency, and utility-scale hydro-solar hybridisation.',
      'By evaluating energy generation alongside water security, agricultural productivity, and circular waste-to-energy streams, asset owners capture stronger risk-adjusted returns and measurable ESG outcomes.',
      'Organizations preparing new 2027 capital allocations can request a pre-feasibility scoping session directly through our Harare advisory desk.'
    ],
    source: 'Hermit Advisory Desk',
    location: 'Harare, Zimbabwe',
    tags: ['Quad Nexus', 'C&I Solar', 'Advisory']
  },
  {
    id: 'bui-to-kariba-replicability',
    category: 'Hermit Updates',
    date: 'Q3 2026 Update',
    readTime: '3 min read',
    title: 'Cross-Regional Lessons: From Bui Reservoir Hydro-Solar & Floating PV to SADC Basins',
    summary:
      'Operational precedents from Ghana’s landmark Bui hydro-solar benchmark continue to inspire scalable floating solar and hydro-hybrid blueprints in Southern Africa.',
    body: [
      'Ghana’s Bui Reservoir stands as a pioneering continental benchmark—demonstrating how floating and utility-scale solar PV can complement existing hydropower infrastructure to support grid stability. Hermit looks to this precedent when advising on scalable hydro-solar concepts for SADC water basins.',
      'Key engineering priorities include mooring design for seasonal reservoir level fluctuations, corrosion-resistant anchoring, and coordinated dispatch between solar inverters and synchronous hydro generators.'
    ],
    source: 'Hermit Engineering Team',
    location: 'Ghana & Zimbabwe',
    tags: ['Bui Benchmark', 'Hydro-Solar Hybrid', 'Regional Exchange']
  }
];
