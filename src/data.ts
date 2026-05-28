import { RawMaterialItem, TurnkeyPhase, AgroItem } from './types';

export const INDUSTRIAL_MATERIALS: RawMaterialItem[] = [
  {
    id: 'caustic-soda',
    name: 'Caustic Soda (Sodium Hydroxide)',
    category: 'Chemicals',
    description: 'High-purity chemical essential for soap manufacturing, alumina extraction, paper production, and water treatment.',
    specs: ['Purity: 99% min (Flakes/Solid)', 'Heavy Metals: < 0.001%', 'Carbonates (Na2CO3): 0.4% max']
  },
  {
    id: 'benzene',
    name: 'Benzene',
    category: 'Chemicals',
    description: 'An elementary industrial solvent and critical precursor in the production of plastics, synthetic fibers, resins, and rubber lubricants.',
    specs: ['Purity: 99.8% min', 'Water Content: 0.03% max', 'Non-aromatics: < 0.1%']
  },
  {
    id: 'toluene',
    name: 'Toluene',
    category: 'Chemicals',
    description: 'Highly versatile aromatic hydrocarbon utilized heavily in paints, varnishes, adhesives, and pharmaceutical intermediates.',
    specs: ['Purity: 99.7% min', 'Acidity: No free acid', 'Color (Pt-Co scale): 10 max']
  },
  {
    id: 'xylene',
    name: 'Xylene (Mixed Isomers)',
    category: 'Chemicals',
    description: 'Vital solvent in printing, rubber, and leather industries, as well as a key raw material in agrochemicals and fuel compounding.',
    specs: ['Purity: 98.5% min', 'Para-Xylene content: 20-25%', 'Sulphur content: < 1 ppm']
  },
  {
    id: 'amine-compounds',
    name: 'Amine-Function Compounds',
    category: 'Chemicals',
    description: 'Primary, secondary, and tertiary amines serving as precursors for active pharmaceutical ingredients (APIs) and fine chemicals.',
    specs: ['Purity Grades: Pharma Grade/99%', 'Moisture: < 0.1%', 'Custom assay profiles available']
  },
  {
    id: 'heterocyclic-compounds',
    name: 'Heterocyclic Compounds',
    category: 'Chemicals',
    description: 'Organic compounds featuring multi-element rings, serving as building blocks for broad-spectrum pharmaceuticals & agro-protection products.',
    specs: ['Assay (HPLC): 98.5% min', 'Residue on ignition: < 0.1%', 'Heavy Metals: < 10 ppm']
  },
  {
    id: 'dyes-intermediates',
    name: 'Dyes & Dye Intermediates',
    category: 'Dyes',
    description: 'Comprehensive line of acid dyes, reactive dyes, and coupling agents used in textile, leather, ink, and paper processing plants.',
    specs: ['H-Acid: 97% min purity', 'Sulfonilic Acid / Gamma Acid Intermediates', 'Excellent solubility and high dye-uptake quality']
  },
  {
    id: 'limestone',
    name: 'High-Grade Limestone (CaCO3)',
    category: 'Minerals',
    description: 'Sourced for premium cement production, steel fluxing, environmental desulfurization, and agricultural soil neutralizers.',
    specs: ['Calcium Carbonate (CaCO3): 95% - 98.5% min', 'Silica (SiO2): < 1.2%', 'Iron Oxide (Fe2O3): < 0.15%']
  },
  {
    id: 'bauxite',
    name: 'Metallurgical Class Bauxite',
    category: 'Minerals',
    description: 'Essential ore for alumina refining and aluminum metal extraction, as well as refractory and chemical compounds sourcing.',
    specs: ['Alumina (Al2O3): 48% - 54% min', 'Silica (SiO2): < 4.5%', 'Moisture Content: 5% max']
  },
  {
    id: 'silica',
    name: 'High-Purity Silica Sand',
    category: 'Minerals',
    description: 'Premium quartz silica sand crucial for glass manufacturing, foundry moulding, construction, and high-performance filtering.',
    specs: ['SiO2 content: 99.2% min', 'Fe2O3 content: < 0.035%', 'Mesh sizes: 30-80 customizable']
  }
];

export const TURNKEY_PHASES: TurnkeyPhase[] = [
  {
    id: 'planning-design',
    title: 'Project Planning & Design',
    subtitle: 'From Concept to Engineering Blueprints',
    description: 'We orchestrate comprehensive site feasibility studies, geo-technical analysis, custom architectural layouts, and rigorous mechanical & chemical process design mapping.',
    milestones: [
      'Site feasibility & environmental impact assessment reports',
      'Process flow diagrams (PFD) & piping/instrumentation drawings (P&ID)',
      '3D scale modeling & structural engineering documentation'
    ],
    duration: 'Typically 4 to 12 weeks'
  },
  {
    id: 'procurement',
    title: 'Procurement & Supply Chain',
    subtitle: 'Sourcing the Best globally',
    description: 'Leveraging our vetted international network to source state-of-the-art machinery, steel structures, reactors, heat exchangers, electrical control systems, and raw materials.',
    milestones: [
      'Global logistics integration and customs clearance handling',
      'Rigorous factory acceptance testing (FAT) for critical machinery',
      'Bulk material sourcing guarantees with direct multi-origin channels'
    ],
    duration: 'Typically concurrent with manufacturing timelines'
  },
  {
    id: 'construction',
    title: 'Construction & Installation',
    subtitle: 'On-Site Precision Execution',
    description: 'Highly skilled mechanical, civil, and electrical engineers deploy to supervise civil foundations construction, heavy rigging, piping alignment, and full electrical wiring grids.',
    milestones: [
      'Comprehensive on-site project management & safety (HSE) supervision',
      'Heavy equipment positioning and precise plant assemblies',
      'Automation PLC panel setup and field instrumentation wiring'
    ],
    duration: 'Custom project-dependent schedules'
  },
  {
    id: 'commissioning',
    title: 'Commissioning & Handover',
    subtitle: 'Operational Readiness & Tuning',
    description: 'Dry runs, water testing, live materials trial processing, control logic validation, and direct compliance certification sign-offs ensure the plant operates at optimal design capabilities.',
    milestones: [
      'System-by-system cold & hot commissioning runs',
      'Production optimization, waste management routing, and performance testing',
      'On-site operator training, handbooks transfer, and warranty certifications'
    ],
    duration: 'Typically 2 to 4 weeks'
  },
  {
    id: 'support',
    title: 'Ongoing Support & Maintenance',
    subtitle: 'Ensuring Long-Term Performance',
    description: 'Our commitment doesn’t end at handover. We provide structured spare-parts supply lines, preventative maintenance contracts, and continuous production troubleshooting assistance.',
    milestones: [
      'Periodic quality audits & technical maintenance operations',
      'Guaranteed access to primary spare parts depots',
      'Remote digital control loop diagnostics and optimization consulting'
    ],
    duration: 'Perennial contracts custom-tailored to site requirements'
  }
];

export const AGRO_PRODUCTS: AgroItem[] = [
  {
    id: 'robusta-coffee',
    name: 'Coffee Robusta (Uganda Origin)',
    description: 'Grown in high-altitude volcanic soils, our Uganda Robusta possesses standard strong flavor, rich body, low acidity, and higher caffeine levels, ideal for espresso Blends and instant coffee.',
    regions: ['Uganda (Lake Victoria basin, Mount Elgon slopes)'],
    features: ['Hand-picked, sun-dried, carefully sorted', 'Moisture content: 12% max', 'High screen sizes (Screen 15, 18 available)'],
    grade: 'Premium Screen FAQ'
  },
  {
    id: 'arabica-coffee',
    name: 'Coffee Arabica',
    description: 'Premium mild aromatic coffee with subtle floral and citrus tasting notes, sourced from organic cooperatives committed to sustainable agroforestry practices.',
    regions: ['East African highland regions, Elgon & Rwenzori peaks'],
    features: ['Washed and natural processing formats', 'Defect rate: < 1.5%', 'Cupping scores consistently 82+'],
    grade: 'Grade AAA & AA Organic'
  },
  {
    id: 'lentils',
    name: 'High-Protein Lentils',
    description: 'Highly nutritious pulse with superior cooking characteristics. Supplied carefully cleaned, with minimal damaged seed ratios, meeting international food safety criteria.',
    regions: ['Premium cooperative farming zones'],
    features: ['High protein and fiber content', 'Machine cleaned & laser-sorted quality', 'Sizes: Large Green, Red splits available'],
    grade: 'Grade A Export Quality'
  },
  {
    id: 'beans',
    name: 'Agricultural Dry Beans (Various)',
    description: 'Supplying Kidney beans, pinto, and soy varieties. Superb storage endurance, sorted to minimize stones, split shells, or organic matter.',
    regions: ['Regional East African & partner farmlands'],
    features: ['Triple-cleaned with dust extraction', 'Uniform size distribution for packaging efficiency', 'High-germination sorting checks'],
    grade: 'Export Grade Premium'
  },
  {
    id: 'vanilla',
    name: 'Premium Uganda Vanilla Beans',
    description: 'Ugandan vanilla is famous worldwide for its premium vanilla bean quality and deep sweet, complex, creamy flavor profile, favored by gourmet pastry chefs and premium extractors.',
    regions: ['Uganda rainforest fertile belts (Bundibugyo, Mukono)'],
    features: ['Cured under rigorous traditional slow-drying process', 'Vanillin levels: 1.8% to 2.4% min', 'Moisture content: 28% - 32% (rich, plump, flexible beans)'],
    grade: 'Gourmet Grade-A (Black/Dark, length 16+ cm)'
  }
];

export const FAQS = [
  {
    question: 'Where is Akshar Global based, and which markets do you serve?',
    answer: 'Our main regional operations and administrative hub in Uganda. Our Indian sourcing operations and logistics are directly managed out of Vadodara, Gujarat. We source specialized industrial raw materials and chemical outputs globally, ensuring stringent testing, and export top-tier organic agricultural products from East Africa globally.'
  },
  {
    question: 'What measures are taken to guarantee bulk chemical cargo safety?',
    answer: 'We rigorously adhere to safety regulations, supply safety data sheets (MSDS), carry out pre-shipment surveyor testing (such as SGS or Intertek checks), and utilize heavy-duty protective shipping gear—such as ISO tanks, custom intermediate bulk containers (IBCs), or premium steel drums.'
  }
];
