export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}

export const SITE = {
  name: 'Romi Machaalani',
  monogram: 'RM',
  title: 'Romi Machaalani — Architecture Portfolio',
  role: 'Architect · BIM Modeler · Course Instructor',
  location: 'Beirut, Lebanon',
  email: 'romimachaalani@gmail.com',
  cvUrl: '/Romi-Machaalani-CV-2026.pdf',
  description:
    'Selected architectural, interior, and BIM works by Romi Machaalani, an architect and BIM modeler based in Beirut, Lebanon.',
  socials: [
    // Add links anytime by uncommenting or filling in URLs:
    // { label: 'LinkedIn', href: 'https://linkedin.com/in/...' },
    // { label: 'Instagram', href: 'https://instagram.com/...' },
  ] as Array<{ label: string; href: string }>,
};

export const HERO_INTRO = {
  kicker: 'Architect · Beirut, Lebanon',
  title: 'Romi Machaalani',
  lead: 'Designing spaces where spatial poetry, urban context, and tectonic precision converge.',
  paragraphs: [
    'I am a Beirut-based Lebanese-Canadian architect and Master of Architecture graduate from the Lebanese University. At heart, architecture begins with listening closely to a place—its light, coastal topography, street grain, and memory—and translating that reading into enduring human-scaled spaces.',
    'From organic cultural landmarks and heritage stone restorations to fabrication-ready LOD 400 BIM delivery across Lebanon, Dubai, Riyadh, and West Africa, my practice bridges conceptual design, interior architecture, and teaching Digital Architectural Representation at Saint Joseph University of Beirut (USJ).',
  ],
  highlights: [
    { label: 'Practice', value: 'Architecture & Interiors' },
    { label: 'Execution', value: 'BIM LOD 400 · Revit' },
    { label: 'Teaching', value: 'USJ Beirut Instructor' },
    { label: 'Languages', value: 'French · English · Arabic' },
  ],
};

export const BIO = {
  headline: 'Architecture shaped by execution rigor, spatial narrative, and digital precision.',
  paragraphs: [
    'Romi Machaalani is a Lebanese-Canadian architect, BIM modeler, and university course instructor based in Beirut. Holding both a Bachelor and a Master of Architecture from the Lebanese University (Faculty of Fine Arts and Architecture, Branch II), her practice bridges conceptual architectural inquiry with fabrication-ready construction delivery.',
    'Currently an Architect and BIM Modeler at Arabian Construction Company (ACC), she delivers LOD 400 Revit models, clash-free MEP coordination, and shop drawings for large-scale civic and commercial developments across the Gulf and West Africa—including Dubai Design District and national administrative complexes in Guinea and Benin—alongside site coordination experience in Dubai. Simultaneously, she teaches Digital Architectural Representation at Saint Joseph University of Beirut (USJ).',
    'Earlier at ESCA Studio and across independent commissions, she developed residential and corporate interiors, custom casework, heritage restorations, and landscape schemes across Riyadh and Lebanon. Her academic work, including her graduation thesis Aquascape and her Saint-Gobain Architecture Student Contest entry in Lisbon, investigates organic geometry, urban integration, and sustainable public space.',
  ],
};

export const EXPERIENCE = [
  {
    period: 'Jan 2025 – Present',
    role: 'Architect & BIM Modeler',
    organization: 'Arabian Construction Company (ACC)',
    location: 'Beirut / Dubai, UAE',
    details:
      'Shop drawing production and LOD 400 BIM coordination for large-scale projects across the Gulf and Africa, including a temporary Site Architect mission in Dubai involving construction follow-up and multidisciplinary consultant coordination.',
  },
  {
    period: 'Sep 2025 – Present',
    role: 'Course Instructor — Digital Architectural Representation',
    organization: 'Saint Joseph University of Beirut (USJ)',
    location: 'Beirut, Lebanon',
    details:
      'Teaching architectural visualization, digital drafting, and spatial representation workflows to undergraduate architecture students.',
  },
  {
    period: 'Feb 2023 – Present',
    role: 'Freelance Architect',
    organization: 'Independent Practice',
    location: 'Lebanon',
    details:
      'Design development, residential extensions, execution packages, and 3D architectural visualization and rendering.',
  },
  {
    period: 'Dec 2023 – Sep 2024',
    role: 'BIM Architect',
    organization: 'ESCA Studio',
    location: 'Beirut / Riyadh',
    details:
      'Revit family creation, schematic and detailed interior design, landscape schemes, custom casework, and execution drawings.',
  },
  {
    period: 'Aug 2023 – Oct 2023',
    role: 'Apprentice Architect',
    organization: 'Archico Consultants',
    location: 'Lebanon',
    details:
      'Architectural design development and legal building permit documentation.',
  },
  {
    period: 'Aug 2021 – Nov 2022',
    role: 'Apprentice Architect',
    organization: 'Joseph Brakhya Architects',
    location: 'Lebanon',
    details:
      'Site architecture supervision, bills of quantities (BOQ), and residential renovation.',
  },
  {
    period: 'Nov 2009 – Jun 2019',
    role: 'Television Presenter',
    organization: 'SAT-7 Kids',
    location: 'Lebanon',
    details:
      'A decade of live broadcast presentation and public communication across regional youth programming.',
  },
];

export const EDUCATION = [
  {
    period: '2022 – 2024',
    degree: 'Master of Architecture',
    institution: 'Lebanese University — Faculty of Fine Arts and Architecture (Branch II)',
    location: 'Lebanon',
    note: 'Final Year Thesis: Aquascape Oceanographic Museum (Batroun).',
  },
  {
    period: '2019 – 2022',
    degree: 'Bachelor of Architecture',
    institution: 'Lebanese University — Faculty of Fine Arts and Architecture (Branch II)',
    location: 'Lebanon',
  },
  {
    period: '2004 – 2019',
    degree: 'Lebanese Baccalaureate — Life Sciences',
    institution: 'Notre Dame des Apôtres',
    location: 'Rawda, Lebanon',
  },
];

export const ACHIEVEMENTS = [
  {
    year: '2026',
    title: 'Integrated BIM Workflow Program Certificates',
    context: 'Autodesk & Kaitech Academy',
  },
  {
    year: '2024',
    title: 'Volunteer — Festival Mazette de Court-Métrage',
    context: 'Mazé-Milon, France',
  },
  {
    year: '2023',
    title: 'Saint-Gobain Architecture Student Contest',
    context: 'International Competition Entry — Lisbon, Portugal (Project: T-rio)',
  },
  {
    year: '2021',
    title: 'Beirut Reconstruction Initiative — Volunteer Architect',
    context: 'With Joseph Brakhya Architects & Saint Vincent de Paul NGO',
  },
  {
    year: '2020 – 2022',
    title: 'Fundraising Concerts for Humanitarian Causes in Lebanon',
    context: 'Saint Joseph University Choir',
  },
  {
    year: '2019',
    title: 'Community Relief Volunteer',
    context: 'Youth at Service NGO',
  },
];

export const CAPABILITIES = [
  {
    group: 'BIM & Coordination',
    items: ['Autodesk Revit (LOD 400)', 'Autodesk Navisworks', 'Autodesk AutoCAD 2D & 3D'],
  },
  {
    group: '3D, Rendering & Capture',
    items: ['Autodesk 3ds Max', 'SketchUp', 'Lumion', 'Agisoft Metashape'],
  },
  {
    group: 'Graphic & Editorial',
    items: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Microsoft Office'],
  },
  {
    group: 'Languages',
    items: ['French (Fluent)', 'English (Fluent)', 'Arabic (Fluent)'],
  },
];

export const DISCIPLINES_BEYOND = [
  {
    label: 'Music',
    value:
      'Piano & music theory studies at the Lebanese National Higher Conservatory of Music (2008–2020); soprano singer & music instructor with the Saint Joseph University Choir (2017–Present).',
  },
  {
    label: 'Visual Arts',
    value: 'Oil painting, pottery, and reading.',
  },
  {
    label: 'Athletics',
    value: 'Ballet (2007–2013), running, padel, basketball, football, badminton, and swimming.',
  },
];
