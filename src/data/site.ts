export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}

export const SITE = {
  name: 'Romi Machaalani',
  monogram: 'RM',
  title: 'Romi Machaalani | Architecture Portfolio',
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
  lead: 'Architect, BIM modeler, and course instructor working between concept design and construction delivery.',
  paragraphs: [
    'I am a Lebanese-Canadian architect based in Beirut, holding a Master of Architecture from the Lebanese University. My work starts with a close reading of site, climate, and urban fabric, turning design intent into clear spatial sequences and buildable drawings.',
    'At Arabian Construction Company (ACC), I produce LOD 400 Revit models, clash-free MEP coordination, and shop drawings for large-scale developments across the Gulf and West Africa. Alongside practice, I teach Digital Architectural Representation at Saint Joseph University of Beirut (USJ) and work on residential and interior commissions in Lebanon.',
  ],
  highlights: [
    { label: 'Practice', value: 'Architecture & Interiors' },
    { label: 'Execution', value: 'BIM LOD 400 · Revit' },
    { label: 'Teaching', value: 'USJ Beirut Instructor' },
    { label: 'Languages', value: 'French · English · Arabic' },
  ],
};

export const BIO = {
  headline: 'From architectural concept to LOD 400 execution.',
  paragraphs: [
    'Romi Machaalani is a Lebanese-Canadian architect, BIM modeler, and course instructor based in Beirut. Holding both a Bachelor and a Master of Architecture from the Lebanese University (Faculty of Fine Arts and Architecture, Branch II), she works across schematic design, interior architecture, and construction documentation.',
    'At Arabian Construction Company (ACC), she delivers LOD 400 Revit models, architectural and structural GA drawings, and multidisciplinary MEP coordination for major developments in Dubai, Guinea, and Benin, including on-site architectural follow-up in Dubai. She also teaches Digital Architectural Representation at Saint Joseph University of Beirut (USJ).',
    'Previously at ESCA Studio and through freelance practice, she developed corporate headquarters interiors, residential apartments, custom millwork, heritage villa renovations, and landscape plans in Riyadh and Lebanon. Her academic work at the Lebanese University focuses on coastal public buildings, urban green space, and competition projects such as T-rio for the Saint-Gobain Architecture Student Contest in Lisbon.',
  ],
};

export const EXPERIENCE = [
  {
    period: 'Jan 2025 – Present',
    role: 'Architect & BIM Modeler',
    organization: 'Arabian Construction Company (ACC)',
    location: 'Beirut / Dubai, UAE',
    details:
      'Shop drawing production and LOD 400 BIM coordination for large-scale projects across the Gulf and Africa, including a temporary Site Architect mission in Dubai covering construction follow-up and coordination with consultants and site engineers.',
  },
  {
    period: 'Sep 2025 – Present',
    role: 'Course Instructor: Digital Architectural Representation',
    organization: 'Saint Joseph University of Beirut (USJ)',
    location: 'Beirut, Lebanon',
    details:
      'Teaching architectural representation, digital drafting, and visualization workflows to architecture students.',
  },
  {
    period: 'Feb 2023 – Present',
    role: 'Freelance Architect',
    organization: 'Independent Practice',
    location: 'Lebanon',
    details:
      'Design development, residential extensions, execution drawings, 3D visualization, and rendering.',
  },
  {
    period: 'Dec 2023 – Sep 2024',
    role: 'BIM Architect',
    organization: 'ESCA Studio',
    location: 'Beirut / Riyadh',
    details:
      'Revit family creation, landscape design, interior design, custom casework, and shop drawings.',
  },
  {
    period: 'Aug 2023 – Oct 2023',
    role: 'Apprentice Architect',
    organization: 'Archico Consultants',
    location: 'Lebanon',
    details:
      'Design development and legal building permit preparation.',
  },
  {
    period: 'Aug 2021 – Nov 2022',
    role: 'Apprentice Architect',
    organization: 'Joseph Brakhya Architects',
    location: 'Lebanon',
    details:
      'Site architecture follow-up, bills of quantities (BOQ), and renovation works.',
  },
  {
    period: 'Nov 2009 – Jun 2019',
    role: 'Television Presenter',
    organization: 'SAT-7 Kids',
    location: 'Lebanon',
    details:
      'Live broadcast presentation and youth program hosting across ten years.',
  },
];

export const EDUCATION = [
  {
    period: '2022 – 2024',
    degree: 'Master of Architecture',
    institution: 'Lebanese University, Faculty of Fine Arts and Architecture (Branch II)',
    location: 'Lebanon',
    note: 'Final Year Project: Aquascape Oceanographic Museum in Batroun.',
  },
  {
    period: '2019 – 2022',
    degree: 'Bachelor of Architecture',
    institution: 'Lebanese University, Faculty of Fine Arts and Architecture (Branch II)',
    location: 'Lebanon',
  },
  {
    period: '2004 – 2019',
    degree: 'Lebanese Baccalaureate in Life Sciences',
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
    title: 'Volunteer, Festival Mazette de Court-Métrage',
    context: 'Mazé-Milon, France',
  },
  {
    year: '2023',
    title: 'Saint-Gobain Architecture Student Contest',
    context: 'Lisbon, Portugal (Project: T-rio)',
  },
  {
    year: '2021',
    title: 'Beirut Reconstruction Initiative (Volunteer Architect)',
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
      'Piano and music theory studies at the Lebanese National Higher Conservatory of Music (2008–2020); soprano singer and music instructor at the Saint Joseph University Choir (2017–Present).',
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
