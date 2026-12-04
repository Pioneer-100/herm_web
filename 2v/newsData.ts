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
 * Curated Hermit Advisory updates and regional clean-energy briefings.
 * Add new entries at the top of this array so the latest items appear first.
 */
export const newsItems: NewsItem[] = [
  {
    id: 'floating-solar-water-bodies-zim',
    category: 'Energy News',
    date: 'Q4 2026 Briefing',
    readTime: '4 min read',
    featured: true,
    title: 'Unlocking Floating Solar Potential Across Zimbabwe’s 10,000+ Water Bodies',
    summary:
      'Pairing inland dams and existing hydropower substations with floating PV arrays offers rapid baseload supplementation while reducing reservoir evaporation.',
    body: [
      'Zimbabwe hosts more than 10,000 inland dams and water bodies, many situated near existing irrigation, municipal, or hydropower grid infrastructure. Deploying floating solar PV on even a small fraction of suitable reservoirs unlocks meaningful clean generation without competing for arable or high-value land.',
      'Beyond incremental daytime megawatts, reservoir-mounted arrays benefit from natural evaporative cooling at the water surface, improving module efficiency while shading water surfaces to curb annual evaporation losses.',
      'Hermit Sustainability Advisory supports project sponsors from bathymetric and wind-load screening through to PVsyst yield modelling, hybrid grid integration, and Class 5 bankability studies.'
    ],
    source: 'Hermit Technical Desk',
    location: 'Lake Kariba & Inland Dams',
    tags: ['Floating Solar', 'Hydro-Solar Hybrid', 'Water Conservation']
  },
  {
    id: 'mission-300-energy-compact',
    category: 'Policy & SADC',
    date: 'Q4 2026 Briefing',
    readTime: '3 min read',
    title: 'Advancing National Electrification Under the Mission 300 Energy Compact',
    summary:
      'Aligning utility-scale renewables, mini-grids, and private-sector bankability frameworks to accelerate clean power access across Southern Africa.',
    body: [
      'The Mission 300 initiative aims to connect 300 million people across Sub-Saharan Africa to reliable electricity by 2030 through coordinated national energy compacts, regulatory reform, and blended finance.',
      'In collaboration with sovereign energy authorities and development finance partners, bankable feasibility preparation remains one of the highest-leverage bottlenecks between policy ambition and financial close.',
      'Through standardized Class 5 costing, ESIA screening, and independent technical due diligence, Hermit helps bridge early-stage concepts to investor-ready clean energy mandates.'
    ],
    source: 'Regional Policy Watch',
    location: 'Zimbabwe & SADC',
    tags: ['Mission 300', 'Policy', 'Bankability']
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
    id: 'hydro-solar-firming-drought-resilience',
    category: 'Energy News',
    date: 'Q3 2026 Briefing',
    readTime: '4 min read',
    title: 'Hydro-Solar Hybridisation: Building Drought Resilience Into Legacy Hydropower',
    summary:
      'Co-locating solar PV with hydro turbines preserves reservoir head during peak solar hours and raises blended plant capacity factors.',
    body: [
      'Across Southern Africa, prolonged hydrological variability has underscored the risk of relying solely on seasonal river inflows for baseload hydropower.',
      'Hybridising existing hydro plants with utility-scale or floating solar PV enables operators to throttle hydro discharge during peak sunshine, conserving stored water for evening peak demand and dry-season firming.',
      'Sharing existing step-up transformers and transmission corridors also lowers balance-of-plant capital expenditure compared to greenfield standalone solar developments.'
    ],
    source: 'Grid & Hybrid Systems Desk',
    location: 'Southern Africa',
    tags: ['Grid Stability', 'Hydropower', 'Climate Resilience']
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
  },
  {
    id: 'sadc-renewable-status-reporting',
    category: 'Policy & SADC',
    date: 'Q3 2026 Briefing',
    readTime: '3 min read',
    title: 'SADC Clean Energy Transition: Rising Commercial Solar Adoption & Storage Readiness',
    summary:
      'Regional market tracking shows accelerating private-sector PPA activity, rooftop C&I installations, and BESS integration to hedge grid intermittency.',
    body: [
      'Across the SADC power pool, commercial, mining, and institutional off-takers are increasingly pairing behind-the-meter solar PV with battery energy storage systems (BESS) to stabilize power quality and reduce diesel backup reliance.',
      'Clearer wheeling frameworks and net-metering rules are opening new pathways for multi-site institutional portfolios—such as pension funds and industrial parks—to monetize roof and land assets.',
      'Hermit tracks regional policy shifts alongside multilateral reporting partners to keep clients aligned with evolving tariff and licensing regimes.'
    ],
    source: 'SADC Market Intelligence',
    location: 'SADC Power Pool',
    tags: ['SADC', 'C&I Solar', 'BESS']
  }
];
