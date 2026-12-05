import heroPebImg from '../assets/images/hero_peb_structure_1796451176292.jpg';
import tekla3dImg from '../assets/images/tekla_3d_model_1796451176210.jpg';
import fabricationShopImg from '../assets/images/steel_fabrication_shop_1796451177494.jpg';
import connectionsImg from '../assets/images/structural_connections_1796451176767.jpg';
import mezzanineImg from '../assets/images/mezzanine_industrial_1796451178189.jpg';
import teamStudioImg from '../assets/images/engineering_team_studio_1796451177747.jpg';

export type PageId = 'home' | 'about' | 'services' | 'contact';

export const COMPANY_INFO = {
  name: 'KAD Detailing Services',
  shortName: 'KAD Detailing',
  tagline: 'Precision in Every Detail. Excellence in Every Structure.',
  subtitle: 'PEB & Structural Steel Detailing',
  division: 'Engineering Detailing Solutions',
  locationShort: 'Rajahmundry, Andhra Pradesh, India',
  addressLine1: 'D.No. 46-14-12, Danavaipeta Main Road',
  addressLine2: 'Rajahmundry, East Godavari District',
  addressLine3: 'Andhra Pradesh – 533103, India',
  phonePrimary: '+91 883 246 7890',
  phonePrimaryHref: 'tel:+918832467890',
  phoneMobile: '+91 98480 54321',
  phoneMobileHref: 'tel:+919848054321',
  emailProjects: 'projects@kaddetailing.com',
  emailGeneral: 'info@kaddetailing.com',
  contactPerson: 'K. Arun Kumar · Principal Detailing Lead',
  workingHours: 'Monday – Saturday · 9:00 AM – 6:30 PM IST',
  softwareStack: ['Tekla Structures', 'AutoCAD'],
};

export const IMAGES = {
  heroPeb: heroPebImg,
  tekla3d: tekla3dImg,
  fabricationShop: fabricationShopImg,
  connections: connectionsImg,
  mezzanine: mezzanineImg,
  teamStudio: teamStudioImg,
};

export interface CoreServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  inputsRequired: string[];
  outputs: string[];
}

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'peb-detailing',
    number: '01',
    title: 'PEB Detailing',
    summary:
      'Main frames, primary and secondary members, roof and wall bracing, component details, fabrication drawings and erection drawings.',
    description:
      'Complete Pre-Engineered Building detailing engineered directly from structural analysis outputs and architectural layouts. Every tapered built-up web, flange plate, splice plate, purlin clip, and rod bracing assembly is modeled for rapid shop fabrication and zero-rework site erection.',
    image: IMAGES.heroPeb,
    imageAlt: 'Pre-Engineered Steel Building primary rigid frames and roof purlins at golden hour',
    deliverables: [
      'Tapered built-up primary rigid frames (columns & rafters)',
      'Crane girder brackets, runway beams & jack beams',
      'Secondary Z/C roof purlins, wall girts & eave struts',
      'Diagonal roof & wall X-bracing, flange bracing & sag rods',
      'Canopy, fascia, parapet & skylight opening framing',
      'Sheeting layout, trim flashing & louver framing details',
    ],
    inputsRequired: [
      'STAAD.Pro / structural design reaction & member table',
      'Architectural floor plan, elevations & bay spacing',
      'Fabricator shop plate thickness & weld standards',
    ],
    outputs: ['3D Tekla BIM Model', 'PEB Shop & Part Sheets', 'Erection Plans', 'Bill of Materials'],
  },
  {
    id: 'structural-steel',
    number: '02',
    title: 'Structural Steel Detailing',
    summary:
      'Industrial and commercial steel structures, framing, beams, columns, bracing, platforms, mezzanines and steel assemblies.',
    description:
      'Comprehensive hot-rolled and built-up structural steel detailing for industrial plants, multi-story commercial buildings, pipe racks, and heavy equipment support frames. Coordinated cleanly across MEP clearances, concrete interfaces, and crane lifting limits.',
    image: IMAGES.mezzanine,
    imageAlt: 'Multi-level industrial structural steel mezzanine framing, columns, and access staircase',
    deliverables: [
      'Industrial shed & multi-bay truss girder framing',
      'Commercial steel framing, composite beams & columns',
      'Heavy-duty steel platforms, walkways & multi-tier mezzanines',
      'Industrial staircases, caged ladders, handrails & toe plates',
      'Equipment support skids, pipe racks & conveyor galleries',
      'Vertical & horizontal structural bracing assemblies',
    ],
    inputsRequired: [
      'Structural GA drawings & member schedule',
      'Architectural & mechanical equipment clearance drawings',
      'Design code preference (IS 800 / AISC / BS)',
    ],
    outputs: ['3D Steel Assemblies', 'Framing Elevations', 'Stair & Handrail Details', 'Bolt & Weld Lists'],
  },
  {
    id: 'fabrication-docs',
    number: '03',
    title: 'Fabrication Documentation',
    summary:
      'General arrangement drawings, shop drawings, assembly and single-part drawings, erection drawings and material reports.',
    description:
      'Production-ready workshop and site documentation structured to eliminate ambiguity on the fabrication floor. Each assembly and single-part drawing carries exact cut lengths, bevel angles, hole gauges, weld symbols, and part-mark traceability.',
    image: IMAGES.fabricationShop,
    imageAlt: 'Structural steel fabrication shop floor with precision welded tapered rafters and I-beams',
    deliverables: [
      'General Arrangement (GA) plans, sections & grid elevations',
      'Assembly drawings with complete weld & fitting symbols',
      'Single-part fabrication sheets with cut & drill geometry',
      'Color-coded erection drawings & sequence marking plans',
      'Material Take-Off (MTO), plate nesting & cutting lists',
      'Field bolt summary, nut/washer & shipping packing lists',
    ],
    inputsRequired: [
      'Approved structural design package',
      'Client title block, drawing numbering & mark conventions',
      'CNC / plasma cutting format requirements',
    ],
    outputs: ['PDF & DWG Drawing Sets', 'DSTV / NC1 CNC Files', 'Excel Material Reports', 'IFC Model'],
  },
  {
    id: 'connection-foundation',
    number: '04',
    title: 'Connection & Foundation Details',
    summary:
      'Connection detailing, base plates, anchor bolt plans and related steel interface details, based on project information.',
    description:
      'Accurate steel-to-steel and steel-to-concrete interface detailing designed around constructability, wrench clearance, and load path continuity. Ensures smooth coordination between civil pedestal contractors and steel erectors.',
    image: IMAGES.connections,
    imageAlt: 'Close-up of bolted structural steel column-to-beam moment connection and anchor bolt base plate',
    deliverables: [
      'Bolted moment end-plate, haunch & ridge splice connections',
      'Shear tab, fin plate & double-angle beam-to-column joints',
      'Gusset plate geometry for roof & vertical bracing bays',
      'Column base plates, stiffeners, shear keys & grout pads',
      'Anchor bolt setting plans, template layouts & projection details',
      'Embed plates, masonry pocket & concrete interface details',
    ],
    inputsRequired: [
      'Connection forces / design shear & moment reactions',
      'Anchor bolt grade, diameter & concrete pedestal dimensions',
      'Bolt specification (HSFG 8.8 / 10.9 or ASTM A325 / A490)',
    ],
    outputs: ['Anchor Bolt Setting Plans', 'Connection Detail Sheets', 'Shop Weld Maps', 'Bolt Schedules'],
  },
];

export interface ApproachStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: '01',
    title: 'Understand project inputs',
    summary: 'Review available drawings, specifications, design information and client requirements.',
    detail:
      'Before modeling begins, our engineers audit architectural layouts, structural design calculations, connection forces, and shop standards to surface missing dimensions or RFI clarifications upfront.',
  },
  {
    step: '02',
    title: 'Develop detailing deliverables',
    summary: 'Prepare models and drawings with focus on clarity, dimensions, constructability and coordination.',
    detail:
      'Using Tekla Structures and AutoCAD, we build clash-free 3D steel models and generate unambiguous GA, assembly, and single-part sheets tailored to fabrication floor workflows.',
  },
  {
    step: '03',
    title: 'Coordinate and revise',
    summary: 'Address comments and revisions in line with the agreed project workflow.',
    detail:
      'We collaborate directly with structural consultants, fabricators, and site engineers to resolve approval markups cleanly, maintaining complete revision clouding and version control.',
  },
  {
    step: '04',
    title: 'Issue agreed deliverables',
    summary: 'Organize and issue drawings and documentation according to the agreed scope and schedule.',
    detail:
      'Final Approved-for-Construction (AFC) and Fabrication (AFF) packages are delivered in indexed PDF, DWG, IFC, NC1, and Excel BOM formats aligned with your erection sequence.',
  },
];

export interface ProjectTypeItem {
  title: string;
  category: string;
  description: string;
  typicalScope: string;
}

export const PROJECT_TYPES: ProjectTypeItem[] = [
  {
    title: 'Industrial Buildings',
    category: 'Heavy & Process Industry',
    description:
      'Multi-bay heavy industrial sheds with EOT crane girders, monitor roofs, and heavy equipment platforms.',
    typicalScope: 'Primary frames · Crane brackets · Roof trusses · Bracing systems',
  },
  {
    title: 'Warehouses & Logistics Parks',
    category: 'Clear-Span PEB',
    description:
      'High-bay storage facilities engineered for maximum clear span, dock leveler framing, and rapid erection.',
    typicalScope: 'Tapered portal frames · Z-purlins · Canopy framing · Sag rods',
  },
  {
    title: 'Manufacturing Facilities',
    category: 'Production Plants',
    description:
      'Integrated factory structures combining PEB main envelopes with internal structural steel utility racks.',
    typicalScope: 'Main PEB envelope · Pipe racks · Mezzanine decks · Vent framing',
  },
  {
    title: 'Commercial Structures',
    category: 'Showrooms & Multi-Story',
    description:
      'Architectural steel-framed retail centers, institutional halls, and composite floor commercial buildings.',
    typicalScope: 'Built-up columns · Composite beams · Facade sub-framing',
  },
  {
    title: 'Steel Platforms & Mezzanines',
    category: 'Process & Storage Decks',
    description:
      'Heavy-load equipment platforms, warehouse storage mezzanines, and modular catwalk systems.',
    typicalScope: 'Grid framing · Checkered plate / grating layouts · Edge angles',
  },
  {
    title: 'Staircases & Access Structures',
    category: 'Safe Plant Access',
    description:
      'Stringer staircases, crossover bridges, caged vertical ladders, and OSHA/IS-compliant guardrail systems.',
    typicalScope: 'Channel stringers · Tread assemblies · Handrails · Kick plates',
  },
];

export const WHY_WORK_WITH_KAD = [
  {
    title: 'Focused PEB & Structural Steel Expertise',
    detail:
      'Dedicated exclusively to steel detailing—ensuring every modeler understands plate tapering, weld access, and erection tolerances.',
  },
  {
    title: 'Tekla Structures & AutoCAD Workflows',
    detail:
      'Seamless 3D BIM modeling in Tekla paired with crisp 2D drafting and GA modification precision in AutoCAD.',
  },
  {
    title: 'Clear, Fabrication-Oriented Drawings',
    detail:
      'Shop drawings structured for welders, fitters, and CNC operators—eliminating guesswork and shop-floor delays.',
  },
  {
    title: 'Attention to Dimensions & Coordination',
    detail:
      'Multi-stage internal checking for bolt clearances, base plate orientations, and member-to-member clashes before release.',
  },
  {
    title: 'Commitment to Schedules & Communication',
    detail:
      'Proactive RFI logging, predictable milestone submissions, and responsive coordination from Rajahmundry across India and overseas.',
  },
  {
    title: 'Flexible Project-Based Support',
    detail:
      'Scalable detailing capacity tailored to small structural packages, mezzanine additions, or full-plant PEB turnkeys.',
  },
];

export const CLIENT_SECTORS = [
  {
    role: 'Steel Fabricators',
    benefit:
      'Receive clean single-part sheets, NC1 cutting files, and accurate MTOs that reduce plate scrap and speed up fit-up time.',
  },
  {
    role: 'PEB & Structure Manufacturers',
    benefit:
      'Extend your in-house engineering bandwidth during peak order cycles with consistent, standard-compliant detailing output.',
  },
  {
    role: 'Engineering Consultants',
    benefit:
      'Translate structural analysis models into constructible, clash-free fabrication packages with traceable RFI documentation.',
  },
  {
    role: 'Contractors & Construction Companies',
    benefit:
      'Ensure smooth site assembly with color-coded erection plans, anchor bolt templates, and sequential shipping lists.',
  },
];
