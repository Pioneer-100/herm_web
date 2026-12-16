import logoUnido from '../logo-unido.png';
import logoGiz from '../logo-giz.png';
import logoGHP from '../logo-ghp.png';
import logoIDC from '../logo-idc.png';
import logoMoE from '../logo-MoE.jpeg';
import logoWB from '../logo-wb.png';
import logoIdbz from '../logo-idbz.png';
import logoSadelec from '../logo-sadelec.png';
import logoRen21 from '../logo-ren21.png';
import logoAu from '../logo-au.png';

export type NexusKey = 'energy' | 'water' | 'food' | 'waste';

export interface NexusScopeItem {
  title: string;
  detail: string;
}

export interface NexusPillar {
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tag: string;
  synergy: string;
  applications: string[];
  scopeTitle: string;
  scopeSubtitle: string;
  scopeItems: NexusScopeItem[];
}

export const quadNexus: Record<NexusKey, NexusPillar> = {
  energy: {
    title: 'Energy Solutions',
    subtitle: 'Clean, Bankable Baseload & Peak Generation',
    description:
      'Pioneering floating solar PV arrays, rooftop solar for C&I, utility-scale solar farms, pumped hydro energy storage, and integrated battery storage systems (BESS).',
    deliverables: [
      'Floating Solar PV on inland dams & reservoirs',
      'Hydro-solar hybridisation sharing grid infrastructure',
      'Rooftop Solar PV for commercial, industrial & pension fund portfolios',
      'Yield simulation & grid protection integration',
    ],
    tag: '500MW+ Hybrid Potential',
    synergy:
      'Supplies low-cost, predictable power for water pumping, cold-chain preservation, and industrial decarbonisation.',
    applications: [
      'Utility-Scale Floating PV',
      'C&I Rooftop Portfolios',
      'BESS & Pumped Hydro',
      'Grid Protection Studies',
    ],
    scopeTitle: 'Power & Grid Advisory Scope',
    scopeSubtitle: 'Bankable generation & interconnection engineering from concept to commercial close.',
    scopeItems: [
      {
        title: 'Solar & Hybrid Yield Modelling',
        detail: 'PVsyst generation forecasts, reservoir mooring envelopes, and hydro-solar dispatch simulation.',
      },
      {
        title: 'Grid Integration & Protection',
        detail: 'Substation sharing, load-flow studies, power factor correction, and utility protection coordination.',
      },
      {
        title: 'IPP Structuring & Bankable Tenders',
        detail: 'Class 5 CAPEX/LCOE benchmarking, SPV setup, PPA framing, and EPC procurement packages.',
      },
    ],
  },
  water: {
    title: 'Water Management',
    subtitle: 'Securing High-Yield Water Resource Infrastructure',
    description:
      'Harnessing clean power for solar-powered water pumping, large-scale precision irrigation schemes, comprehensive water efficiency audits, and certified purification systems.',
    deliverables: [
      'Solar-powered agricultural water pumping & conveyance',
      'First-principles hydraulic modelling for mini-hydro & dams',
      'Water resource efficiency & loss-reduction audits',
      'NSF-certified household & institutional water purification (eSpring)',
    ],
    tag: 'Certified Safety & Efficiency',
    synergy:
      'Floating arrays curb reservoir evaporation while solar pumping stabilizes bulk water delivery for hydro and irrigation.',
    applications: [
      'Solar Bulk Pumping',
      'Hydraulic Dam Modelling',
      'Evaporation Mitigation',
      'NSF-Certified Purification',
    ],
    scopeTitle: 'Hydrology & Water Systems Scope',
    scopeSubtitle: 'Protecting water budgets, pumping reliability, and potable quality across basins and facilities.',
    scopeItems: [
      {
        title: 'First-Principles Hydraulic Modelling',
        detail: 'Catchment inflow balance, dam drawdown curves, evaporation reduction, and turbine head analysis.',
      },
      {
        title: 'Solar Pumping & Conveyance Design',
        detail: 'Variable-speed pump curves, PV array sizing, storage balancing, and pressurized irrigation hydraulics.',
      },
      {
        title: 'Water Quality & Loss-Reduction Audits',
        detail: 'Non-revenue water diagnostics and NSF-certified eSpring purification deployment for institutions & homes.',
      },
    ],
  },
  food: {
    title: 'Food Security & Agri-Energy',
    subtitle: 'Renewable-Powered Productive Agriculture',
    description:
      'Bridging farm energy access through renewable-powered agro-processing, cold-chain storage solutions, and innovative Pay-As-You-Go (PAYG) financing mechanisms.',
    deliverables: [
      'Renewable-powered irrigation & post-harvest processing',
      'PAYG financing models for smallholder & commercial outgrowers',
      'Agrivoltaics and dual-use land optimization',
      'Cold chain electrification for agricultural exports',
    ],
    tag: 'Resilient Yields',
    synergy:
      'Pairs clean energy and water security to eliminate post-harvest spoilage and raise year-round farm productivity.',
    applications: [
      'Precision Solar Irrigation',
      'Agro-Processing Hubs',
      'Export Cold Chains',
      'PAYG Asset Financing',
    ],
    scopeTitle: 'Agri-Energy & Cold Chain Scope',
    scopeSubtitle: 'Turning reliable clean energy into higher farm yields, value-addition, and bankable farmer credit.',
    scopeItems: [
      {
        title: 'Seasonal Farm Load & Cold Chain Profiling',
        detail: 'Irrigation, milling, curing, and packhouse refrigeration load curves matched to solar & BESS profiles.',
      },
      {
        title: 'Agrivoltaics & Dual-Use Land Design',
        detail: 'Co-optimizing elevated PV geometry, crop shading microclimates, and microgrid reliability.',
      },
      {
        title: 'PAYG & Outgrower Financing Models',
        detail: 'Affordable tariff engineering, mobile metering structures, and bankable cooperative investment cases.',
      },
    ],
  },
  waste: {
    title: 'Waste to Energy',
    subtitle: 'Circular Bio-Economy & Valorisation',
    description:
      'Transforming municipal, agricultural, and industrial organic waste into clean power and high-value biogas through advanced conversion systems.',
    deliverables: [
      'Biogas-to-energy anaerobic digestion engineering',
      'Municipal and agricultural biomass waste valorisation',
      'Industrial waste stream energy recapture studies',
      'Circular economy compliance & carbon offset monetisation',
    ],
    tag: 'Zero-Waste Transition',
    synergy:
      'Converts agricultural residues and municipal organics back into dispatchable electricity, thermal energy, and bio-fertiliser.',
    applications: [
      'Anaerobic Digestion',
      'Biomass Valorisation',
      'Industrial Heat Recapture',
      'Carbon Offset Structuring',
    ],
    scopeTitle: 'Circular Bio-Energy Advisory Scope',
    scopeSubtitle: 'Converting organic liabilities into dispatchable biogas, process heat, and carbon revenue.',
    scopeItems: [
      {
        title: 'Feedstock & Calorific Resource Audits',
        detail: 'Mapping seasonal agro-processing residues, abattoir effluent, and municipal organics supply chains.',
      },
      {
        title: 'Anaerobic Digester & CHP Sizing',
        detail: 'Methane yield engineering, biogas scrubbing, combined heat-and-power sizing, and bio-slurry reuse.',
      },
      {
        title: 'Circular Compliance & Carbon Monetisation',
        detail: 'Environmental permitting, industrial off-take economics, and verified emissions-reduction structuring.',
      },
    ],
  },
};

export interface ProjectAsset {
  name: string;
  type: string;
  size: string;
  location: string;
  category: 'hybrid' | 'floating' | 'solar' | 'hydro';
  description: string;
  advisoryScope: string;
  offtakerContext: string;
  keyDeliverables: string[];
}

export const projectPortfolio: ProjectAsset[] = [
  {
    name: 'Green Hybrid Floating Solar Plant',
    type: 'Hydro-Solar Hybrid',
    size: '250 – 1,000 MW',
    location: 'Lake Kariba, Zimbabwe',
    category: 'hybrid',
    description:
      'Groundbreaking utility-scale floating solar integration on Lake Kariba, hybridising with the existing hydroelectric complex for grid balancing.',
    advisoryScope: 'Hybridisation Concept, Grid Sharing & Bankability Framing',
    offtakerContext: 'Intensive Energy Users Group / National Grid Interconnect',
    keyDeliverables: [
      'Shared substation dispatch architecture',
      'Reservoir evaporation & water-saving co-benefit modelling',
      'Phased utility capacity scaling (250 MW to 1 GW)',
    ],
  },
  {
    name: 'Osborne Dam Floating Solar',
    type: 'Floating Solar PV',
    size: '100 MW',
    location: 'Mutare, Zimbabwe',
    category: 'floating',
    description:
      'Utility reservoir solar deployment reducing surface water evaporation while generating high-yield clean power for the regional grid.',
    advisoryScope: 'Pre-Feasibility, Yield Simulation & Environmental Screening',
    offtakerContext: 'Eastern Region Grid & Bulk Water Supply',
    keyDeliverables: [
      'Reservoir surface coverage & mooring envelope',
      'Water-cooled PV yield simulation',
      'ESIA & hydrological impact screening',
    ],
  },
  {
    name: 'Bushmead Solar Plant',
    type: 'Solar PV',
    size: '10 MW',
    location: 'Masvingo Province',
    category: 'solar',
    description:
      'Full feasibility, modelling, and grid integration for commercial solar farm feeding provincial industrial demand.',
    advisoryScope: 'Feasibility Study & Grid Integration Design',
    offtakerContext: 'Provincial Commercial & Industrial Load',
    keyDeliverables: [
      'Bankable P50/P90 solar yield modelling',
      'Substation & protection coordination study',
      'Class 5 CAPEX & tariff financial model',
    ],
  },
  {
    name: 'Midlands Solar PV',
    type: 'Grid-Connected Solar',
    size: '50 MW',
    location: 'Midlands, Zimbabwe',
    category: 'solar',
    description:
      'Large-scale utility transmission study, Class 5 CAPEX assessment, and environmental and social screening (ESIA).',
    advisoryScope: 'Transmission Integration, Costing & ESIA Screening',
    offtakerContext: 'Central Transmission Corridor & Mining Off-takers',
    keyDeliverables: [
      'Utility transmission evacuate & load-flow check',
      'Class 5 engineering cost breakdown',
      'Environmental & social risk register',
    ],
  },
  {
    name: 'Rufaro Solar Farm',
    type: 'Grid-Connected Solar',
    size: '50 MW',
    location: 'Zimbabwe',
    category: 'solar',
    description:
      'Comprehensive bankability audit, tariff financial structuring, and interconnection design for institutional co-investment.',
    advisoryScope: 'Bankability Audit & Financial Structuring',
    offtakerContext: 'Institutional Co-Investors & Utility Off-take',
    keyDeliverables: [
      'LCOE & DSCR financial sensitivity suite',
      'Grid interconnection conceptual design',
      'Independent technical due diligence memo',
    ],
  },
  {
    name: 'Mkwasine Solar PV',
    type: 'Grid-Connected Solar',
    size: '10.6 MW',
    location: 'Lowveld, Zimbabwe',
    category: 'solar',
    description:
      'Agro-industrial power hub powering critical irrigation pumps and regional sugar cane processing facilities.',
    advisoryScope: 'Agri-Energy Sizing & Pumping Load Alignment',
    offtakerContext: 'Lowveld Irrigation & Agro-Processing Estates',
    keyDeliverables: [
      'Daytime irrigation load-matching profile',
      'Grid-tied solar plant sizing',
      'Diesel displacement & tariff savings model',
    ],
  },
  {
    name: 'Odzani Hydropower Plant',
    type: 'Hydropower',
    size: '2.4 MW',
    location: 'Eastern Highlands, Zimbabwe',
    category: 'hydro',
    description:
      'Run-of-river hydraulic simulation, turbine optimization, and civil rehabilitation engineering assessment.',
    advisoryScope: 'Hydraulic Modelling & Civil Rehabilitation Assessment',
    offtakerContext: 'Regional Utility & Highland Distribution Network',
    keyDeliverables: [
      'First-principles headloss & flow-duration model',
      'Turbine efficiency & refurbishment options',
      'Rehabilitation CAPEX & output recovery forecast',
    ],
  },
  {
    name: 'Nyahode Hydropower',
    type: 'Hydropower',
    size: '1.7 MW',
    location: 'Eastern Highlands, Zimbabwe',
    category: 'hydro',
    description:
      'Run-of-river hydro development and integration study for community electrification and decentralized resilience.',
    advisoryScope: 'Run-of-River Feasibility & Decentralized Grid Integration',
    offtakerContext: 'Community Electrification & Rural Mini-Grid',
    keyDeliverables: [
      'Catchment hydrology & dry-season yield check',
      'Penstock & powerhouse conceptual sizing',
      'Decentralized distribution tie-in strategy',
    ],
  },
];

export interface EngagementStage {
  step: string;
  name: string;
  desc: string;
  inputs: string;
  outputs: string;
  focus: string;
}

export const engagementStages: EngagementStage[] = [
  {
    step: '01',
    name: 'Brief',
    desc: 'Clear alignment on project scope, objectives, and client requirements.',
    inputs: 'Sponsor mandate, target capacity, off-take objectives, and existing site files.',
    outputs: 'Signed Terms of Reference, data request register, and study schedule.',
    focus: 'Mandate & Scope Alignment',
  },
  {
    step: '02',
    name: 'Site & Resource',
    desc: 'Baseline solar irradiance, hydrological data, and site condition analysis.',
    inputs: 'Coordinates, bathymetry/topography, river gauge history, and grid tie-in data.',
    outputs: 'Validated TMY irradiance datasets, water-budget baselines, and site constraints map.',
    focus: 'Resource Verification',
  },
  {
    step: '03',
    name: 'Modelling',
    desc: 'Solar yield simulation and first-principles hydraulic engineering.',
    inputs: 'Plant layout options, turbine curves, floating array geometry, and load profiles.',
    outputs: 'P50/P90 energy yield outputs, hydraulic headloss models, and grid impact checks.',
    focus: 'Technical Simulation',
  },
  {
    step: '04',
    name: 'Financial',
    desc: 'Class 5 cost accuracy benchmarking, LCOE, and bankability evaluation.',
    inputs: 'Equipment quotes, transmission scope, tariff structure, and financing assumptions.',
    outputs: 'Class 5 CAPEX/OPEX breakdown, LCOE sensitivity matrix, and IRR/DSCR model.',
    focus: 'Bankability & Costing',
  },
  {
    step: '05',
    name: 'Risk & ESIA',
    desc: 'Environmental and social screening, mitigation planning, and stakeholder engagement.',
    inputs: 'Water-body ecology, land/reservoir tenure, and statutory EMA/ZERA criteria.',
    outputs: 'ESIA scoping matrix, co-benefit documentation, and risk mitigation register.',
    focus: 'Compliance & Stewardship',
  },
  {
    step: '06',
    name: 'Recommendation',
    desc: 'Final bankable advisory report, investment memorandum, and next steps.',
    inputs: 'Integrated technical, financial, and ESIA findings across all workstreams.',
    outputs: 'Executive decision memo, board/DFI presentation pack, and EPC roadmap.',
    focus: 'Capital Commitment',
  },
];

export interface AdvisoryPackage {
  number: string;
  title: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  packageOption: string;
}

export const advisoryPackages: AdvisoryPackage[] = [
  {
    number: '1',
    title: 'Pre-Feasibility Study',
    summary: 'Stand-alone technical and financial pre-feasibility assessment.',
    idealFor: 'Early-stage sponsors validating resource yield, site viability, and Class 5 economics.',
    deliverables: ['Resource & site screening', 'Indicative MW & GWh/yr yield', 'Class 5 CAPEX & LCOE estimate'],
    packageOption: 'Pre-Feasibility Study',
  },
  {
    number: '2',
    title: 'Feasibility & Design',
    summary: 'Detailed feasibility, grid impact, and preliminary engineering design.',
    idealFor: 'Utilities, IPPs, and industrial off-takers preparing for licensing and financier due diligence.',
    deliverables: ['P50/P90 & hydraulic modelling', 'Grid interconnection & protection', 'ESIA scoping & preliminary layout'],
    packageOption: 'Detailed Feasibility & Grid Impact',
  },
  {
    number: '3',
    title: 'Development Support',
    summary: 'SPV structuring, funding strategy, and tender documentation.',
    idealFor: 'Project vehicles advancing toward financial close, DFI facilities, and EPC procurement.',
    deliverables: ['SPV & ownership structuring', 'DFI/investor data room pack', 'Bankable EPC tender specifications'],
    packageOption: 'SPV & EPC Tender Documentation',
  },
  {
    number: '4',
    title: 'Independent Review',
    summary: 'Second opinion verification on someone else’s design or figures.',
    idealFor: 'Lenders, pension funds, and boards auditing third-party yields, CAPEX, or hybrid designs.',
    deliverables: ['Yield & assumption audit', 'First-principles model check', 'Risk & bankability gap memo'],
    packageOption: 'Independent Design Review',
  },
];

export const feasibilityChecklistItems = [
  {
    id: 'site-grid',
    title: 'Site location, existing infrastructure, and grid connection details',
    detail: 'Dam or land coordinates, nearest substation voltage, and existing hydro or plant ratings.',
  },
  {
    id: 'offtaker-use',
    title: 'Target off-takers or intended use of generated power',
    detail: 'Utility PPA, captive mining/industrial consumption, irrigation pumping, or net-metering export.',
  },
  {
    id: 'prior-studies',
    title: 'Any prior studies, resource data, or drawings already available',
    detail: 'Historical flow records, bathymetric maps, single-line diagrams, or prior pre-feasibility reports.',
  },
];

export interface PartnerDetail {
  name: string;
  role: string;
  location: string;
  focus: string;
  logo?: string;
}

export const partners: PartnerDetail[] = [
  {
    name: 'UNIDO',
    role: 'Development Programs',
    location: 'International',
    focus: 'Industrial decarbonisation, clean technology deployment, and sustainable energy value chains.',
    logo: logoUnido,
  },
  {
    name: 'GIZ',
    role: 'Development Programs',
    location: 'International',
    focus: 'Technical cooperation on renewable energy policy, grid readiness, and climate resilience.',
    logo: logoGiz,
  },
  {
    name: 'IDBZ',
    role: 'Project Finance Partner',
    location: 'Zimbabwe',
    focus: 'Infrastructure development finance preparation, bankability screening, and project pipeline packaging.',
    logo: logoIdbz,
  },
  {
    name: 'SADELEC',
    role: 'Regional Energy Distribution',
    location: 'SADC',
    focus: 'Southern African power engineering, distribution planning, and cross-border electricity advisory.',
    logo: logoSadelec,
  },
  {
    name: 'REN21',
    role: 'SADC Renewable Status Reports',
    location: 'Regional',
    focus: 'Regional renewable energy market intelligence, policy tracking, and SADC status reporting.',
    logo: logoRen21,
  },
  {
    name: 'African Union Commission',
    role: 'Small Hydro & Solar Policy',
    location: 'Pan-Africa',
    focus: 'Continental clean energy policy frameworks for small hydropower and utility solar deployment.',
    logo: logoAu,
  },
  {
    name: 'Ministry of Energy',
    role: 'Mission 300 National Energy Compact',
    location: 'Zimbabwe',
    focus: 'National energy compact alignment, clean access expansion, and sovereign power security planning.',
    logo: logoMoE,
  },
  {
    name: 'NRZ Pension Fund (NRZ-CPF)',
    role: 'Commercial Rooftop Solar Assessment',
    location: 'Multi-site',
    focus: 'Portfolio-wide C&I rooftop solar feasibility and institutional asset yield optimisation.',
  },
  {
    name: 'World Bank',
    role: 'Energy Access & Infrastructure',
    location: 'International',
    focus: 'Multilateral energy transition frameworks, Mission 300 alignment, and resilient grid investment.',
    logo: logoWB,
  },
  {
    name: 'Green Hybrid Power',
    role: 'Utility Floating Solar Precedent',
    location: 'Zimbabwe',
    focus: 'Utility-scale floating solar development at Lake Kariba advancing hydro-solar diversification.',
    logo: logoGHP,
  },
  {
    name: 'IDC South Africa',
    role: 'Industrial & Infrastructure Finance',
    location: 'Southern Africa',
    focus: 'Regional industrial development finance and clean-energy manufacturing & project preparation.',
    logo: logoIDC,
  },
];

// Optical scale tweaks compensate for logos that ship with large internal white margins
export const partnerLogos: Array<{
  src: string;
  alt: string;
  label: string;
  sub: string;
  imgClass?: string;
}> = [
  { src: logoUnido, alt: 'UNIDO', label: 'UNIDO', sub: 'Development Programs' },
  { src: logoGiz, alt: 'GIZ', label: 'GIZ', sub: 'International Dev' },
  { src: logoIdbz, alt: 'IDBZ', label: 'IDBZ', sub: 'Project Finance Partner' },
  { src: logoSadelec, alt: 'SADELEC', label: 'SADELEC', sub: 'SADC Energy Solutions' },
  { src: logoRen21, alt: 'REN21', label: 'REN21', sub: 'SADC RE Status Reports' },
  {
    src: logoAu,
    alt: 'African Union',
    label: 'African Union',
    sub: 'AU Commission Policy',
    imgClass: 'scale-[1.15]',
  },
  {
    src: logoGHP,
    alt: 'Green Hybrid Power',
    label: 'Green Hybrid Power',
    sub: '',
    imgClass: 'max-w-[90%]',
  },
  {
    src: logoMoE,
    alt: 'Min of Energy',
    label: 'Ministry of Energy',
    sub: '',
    imgClass: 'scale-[1.7]',
  },
  {
    src: logoWB,
    alt: 'World Bank',
    label: 'World Bank',
    sub: '',
    imgClass: 'scale-[1.4]',
  },
  {
    src: logoIDC,
    alt: 'IDC South Africa',
    label: 'IDC South Africa',
    sub: '',
  },
];

export type FaqCategory = 'All' | 'Floating Solar & Hybrid' | 'Advisory Scope' | 'Bankability & Standards';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'why-floating-solar',
    category: 'Floating Solar & Hybrid',
    question: 'Why floating solar?',
    answer:
      'Floating solar unlocks clean generation across Zimbabwe’s 10,000+ dams and reservoirs without competing for arable land. Natural water-surface cooling improves PV efficiency, reservoir shading significantly curbs water evaporation, and arrays can hybridise directly with existing hydropower infrastructure to share substations and stabilize grid output.',
  },
  {
    id: 'utility-scale-only',
    category: 'Advisory Scope',
    question: 'Do you only work on utility-scale projects?',
    answer:
      'No. Our work spans demonstration-led household and commercial products (such as the NSF-certified eSpring water purification rollout) through to utility-scale hydro-solar hybridisation, all viewed through the same Quad Nexus framework.',
  },
  {
    id: 'engagement-stage',
    category: 'Advisory Scope',
    question: 'What stage do you engage at?',
    answer:
      'From initial inception and pre-feasibility, through detailed preliminary design, environmental and social screening (ESIA), to bankable EPC tender support and independent technical review.',
  },
  {
    id: 'independently-verifiable',
    category: 'Bankability & Standards',
    question: 'Is your advisory work independently verifiable?',
    answer:
      'Yes. We utilize simulations, first-principles hydraulic modelling, Class 5 costing methodology, and NSF-certified product standards where applicable, ensuring every figure has an established, defensible basis.',
  },
  {
    id: 'hydro-solar-grid-saving',
    category: 'Floating Solar & Hybrid',
    question: 'How does hydro-solar hybridisation reduce transmission CAPEX?',
    answer:
      'Existing hydropower stations already have step-up substations and high-voltage transmission corridors. By co-locating floating solar on the reservoir and dispatching solar during peak irradiance while conserving water for evening and dry-season hydro generation, projects utilize the existing grid connection instead of building costly duplicate lines.',
  },
  {
    id: 'class-5-costing',
    category: 'Bankability & Standards',
    question: 'What does Class 5 cost accuracy mean for project sponsors and DFIs?',
    answer:
      'Class 5 cost benchmarking establishes a structured, transparent baseline CAPEX and LCOE envelope for concept screening and pre-feasibility investment decisions—distinguishing verified engineering assumptions from unsubstantiated headline estimates before committing capital to full EPC tendering.',
  },
  {
    id: 'quad-nexus-practice',
    category: 'Advisory Scope',
    question: 'How does the Quad Nexus apply to agricultural and industrial clients?',
    answer:
      'Rather than sizing a solar system in isolation, we evaluate energy supply alongside water pumping hydraulics, cold-chain or processing load schedules, and organic waste-to-biogas potential so capital expenditure delivers compounding operational savings.',
  },
  {
    id: 'independent-review-mandate',
    category: 'Bankability & Standards',
    question: 'Can Hermit review a feasibility study or design prepared by another firm?',
    answer:
      'Yes. Under our Independent Review package, our engineers audit third-party solar yield simulations, hydraulic assumptions, grid interconnection studies, and financial models to give boards, pension funds, and financiers an objective second opinion.',
  },
];
