import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  profile: {
    name: 'KINJAL CHARIT',
    subtitle: 'B.Tech Plastic Engineering (2nd Year) · CIPET Bhubaneswar',
    heroStatement:
      'Exploring polymer science, processing machinery, tooling design, and sustainable materials at CIPET: IPT Bhubaneswar.',
    portraitUrl: '/assets/aistudio/Stylish_Portrait_on_an_Ornate_Sofa__1__a63c6907.png',
    aboutHeading: 'Beyond Materials. Into Possibilities.',
    bio: 'I am Kinjal Charit, a 20-year-old 2nd-year B.Tech Plastic Engineering student at CIPET: Institute of Petrochemicals Technology (IPT), Bhubaneswar, having moved from Howrah to pursue specialized engineering in polymers and plastics.',
    academicBackground:
      'Pursuing the AICTE-approved B.Tech in Plastics Engineering program (affiliated with Biju Patnaik University of Technology, Rourkela) at CIPET Bhubaneswar, building foundations in polymer chemistry, melt rheology, processing machinery, and mechanical testing.',
    interestsSummary:
      'Training across CIPET Bhubaneswar’s CAD/CAM/CAE, Plastics Processing, Material Testing, and Tool Room environments—studying how molecular structure, thermal control, and mold geometry shape durable products.',
    learningPhilosophy:
      'I approach engineering from first principles: observing how polymer architecture governs melt flow, part shrinkage, mechanical strength, and end-of-life recyclability before translating those insights into manufacturable designs.',
    centralIdea:
      'Engineering is not just about creating products. It is about understanding materials, transforming ideas, and designing the possibilities of tomorrow.',
    locationLabel: 'Age 20 · Howrah → Bhubaneswar',
  },
  interests: [
    {
      id: 'int-polymer-science',
      indexLabel: '01',
      title: 'Polymer Science',
      summary:
        'Understanding polymer structures, tacticity, glass transition behavior, crystallinity, classification, and structure-property relationships.',
      focusTopics: [
        'Chain Architecture & Molecular Weight',
        'Amorphous vs. Semicrystalline Morphology',
        'Thermal Transitions (Tg & Tm)',
      ],
      diagram: 'polymer-chain',
      selected: true,
    },
    {
      id: 'int-plastic-processing',
      indexLabel: '02',
      title: 'Plastic Processing',
      summary:
        'Exploring injection molding, single- and twin-screw extrusion, blow molding, compression molding, and melt rheology.',
      focusTopics: [
        'Injection Molding Cycle Optimization',
        'Extrusion Die & Screw Profiles',
        'Pressure, Temperature & Shear Control',
      ],
      diagram: 'extruder-screw',
      selected: true,
    },
    {
      id: 'int-material-char',
      indexLabel: '03',
      title: 'Material Characterization',
      summary:
        'Studying mechanical, thermal, physical, and chemical evaluation techniques for polymeric materials under standardized protocols.',
      focusTopics: [
        'Tensile & Flexural Stress-Strain Curves',
        'Izod / Charpy Impact & Hardness Testing',
        'Thermal Stability & Melt Flow Indexing',
      ],
      diagram: 'stress-strain',
      selected: true,
    },
    {
      id: 'int-sustainable-materials',
      indexLabel: '04',
      title: 'Sustainable Materials',
      summary:
        'Investigating mechanical & chemical recycling pathways, biodegradable polymers, circular economy design, and post-consumer upcycling.',
      focusTopics: [
        'Biopolymers & Compostable Resins',
        'Regrind Degradation & Compatibilization',
        'Design for Disassembly & Recycling',
      ],
      diagram: 'circular-loop',
      selected: true,
    },
    {
      id: 'int-product-mold',
      indexLabel: '05',
      title: 'Product and Mold Design',
      summary:
        'Fundamentals of plastic part design for manufacturability, draft angles, uniform wall thickness, gating, and mold cavity concepts.',
      focusTopics: [
        'DFM Rules: Ribs, Bosses & Draft Angles',
        'Runner, Gate & Cooling Channel Concepts',
        'Shrinkage & Warpage Mitigation',
      ],
      diagram: 'mold-cavity',
      selected: true,
    },
    {
      id: 'int-advanced-materials',
      indexLabel: '06',
      title: 'Advanced Materials',
      summary:
        'Exploring fiber-reinforced composites, polymer nanocomposites, functional polymer blends, and high-performance engineering thermoplastics.',
      focusTopics: [
        'Glass & Carbon Fiber Composites',
        'Polymer Blends & Interfacial Adhesion',
        'Nanofiller Reinforcement Concepts',
      ],
      diagram: 'composite-lamina',
      selected: true,
    },
  ],
  projects: [
    {
      id: 'proj-a',
      code: 'A',
      title: 'Polymer Material Research',
      category: 'Polymer Material Research',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '/src/assets/images/polymer_research_lab_1797536099625.jpg',
      objective:
        '[Placeholder] Document a polymer formulation, blend compatibility, or structure-property literature & lab investigation here.',
      materialsUsed:
        '[Placeholder] Base polymer matrix, additives, fillers, or reference resin grades to be specified.',
      processMethod:
        '[Placeholder] Compounding, specimen preparation, or comparative analytical protocol to be entered.',
      technicalChallenges:
        '[Placeholder] Dispersion uniformity, thermal degradation window, or phase separation considerations.',
      resultsAndLearnings:
        'No experimental results fabricated. Use Portfolio Editor mode to document verified observations, graphs, and conclusions.',
    },
    {
      id: 'proj-b',
      code: 'B',
      title: 'Plastic Product Design',
      category: 'Plastic Product Design',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '/src/assets/images/plastic_product_design_1797536098135.jpg',
      objective:
        '[Placeholder] Showcase a plastic enclosure, consumer component, or industrial part designed with DFM principles.',
      materialsUsed:
        '[Placeholder] Target engineering resin (e.g., ABS, PC, PP, or Nylon) and rationale to be added.',
      processMethod:
        '[Placeholder] CAD modeling, wall-thickness analysis, draft evaluation, and prototyping workflow.',
      technicalChallenges:
        '[Placeholder] Balancing structural stiffness, sink mark avoidance, snap-fit tolerances, and assembly clearances.',
      resultsAndLearnings:
        'Use Portfolio Editor mode to attach your verified CAD design rationale, dimensions, and prototype learnings.',
    },
    {
      id: 'proj-c',
      code: 'C',
      title: 'Injection Molding Study',
      category: 'Injection Molding Study',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '/src/assets/images/injection_mold_cavity_1797536098018.jpg',
      objective:
        '[Placeholder] Present an injection molding parameter study, mold flow observation, or tooling layout project.',
      materialsUsed:
        '[Placeholder] Molding resin grade, melt index, and mold steel / tooling context to be specified.',
      processMethod:
        '[Placeholder] Barrel temperature profile, injection pressure, holding time, and cooling cycle analysis.',
      technicalChallenges:
        '[Placeholder] Short shots, weld lines, flash prevention, or gate freeze-off balancing.',
      resultsAndLearnings:
        'Use Portfolio Editor mode to add verified cycle parameters, defect troubleshooting notes, and takeaways.',
    },
    {
      id: 'proj-d',
      code: 'D',
      title: 'Recycling and Sustainability',
      category: 'Recycling and Sustainability',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '/src/assets/images/recycled_polymer_flakes_1797536098450.jpg',
      objective:
        '[Placeholder] Highlight work on mechanical recycling, bio-based polymer evaluation, or circular material recovery.',
      materialsUsed:
        '[Placeholder] Post-consumer/post-industrial polymer streams, biopolymers, or compatibilizers to be listed.',
      processMethod:
        '[Placeholder] Sorting, shredding, washing, re-extrusion, or compression molding trial methodology.',
      technicalChallenges:
        '[Placeholder] Chain scission during reprocessing, contamination sensitivity, and property retention.',
      resultsAndLearnings:
        'Use Portfolio Editor mode to record authentic sustainability metrics and comparative property retention notes.',
    },
    {
      id: 'proj-e',
      code: 'E',
      title: 'Material Testing and Characterization',
      category: 'Material Testing and Characterization',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '/src/assets/images/tensile_test_specimen_1797536098374.jpg',
      objective:
        '[Placeholder] Document laboratory testing of polymeric specimens under ASTM or ISO testing standards.',
      materialsUsed:
        '[Placeholder] Molded or machined dog-bone / impact bar specimens and conditioning environment.',
      processMethod:
        '[Placeholder] Universal testing machine (UTM), Shore hardness, MFI, or thermal characterization procedure.',
      technicalChallenges:
        '[Placeholder] Specimen gripping alignment, strain-rate sensitivity, and repeatability across samples.',
      resultsAndLearnings:
        'Use Portfolio Editor mode to insert genuine measured laboratory values and engineering interpretations.',
    },
    {
      id: 'proj-f',
      code: 'F',
      title: 'Academic Engineering Projects',
      category: 'Academic Engineering Projects',
      statusLabel: 'Editable Template · Pending Entry',
      isPlaceholder: true,
      coverImage: '',
      useSchematicVisual: true,
      objective:
        '[Placeholder] Capture semester coursework projects, seminar investigations, or interdisciplinary engineering builds.',
      materialsUsed:
        '[Placeholder] Materials, standards, or analytical software tools involved in the academic module.',
      processMethod:
        '[Placeholder] Research, engineering drawing, experimental setup, or collaborative design process.',
      technicalChallenges:
        '[Placeholder] Key technical constraints, trade-offs, and engineering assumptions addressed.',
      resultsAndLearnings:
        'Use Portfolio Editor mode to replace this template with your completed academic project details.',
    },
  ],
  skills: [
    // MATERIALS
    {
      id: 'sk-1',
      name: 'Thermoplastics',
      category: 'Materials',
      level: 'Coursework',
      note: 'Commodity & engineering resins (PE, PP, PVC, PS, ABS, PC, PA)',
      confirmed: true,
    },
    {
      id: 'sk-2',
      name: 'Thermosetting Polymers',
      category: 'Materials',
      level: 'Coursework',
      note: 'Cross-linking mechanisms, epoxy, phenolic, and unsaturated polyester systems',
      confirmed: true,
    },
    {
      id: 'sk-3',
      name: 'Polymer Composites',
      category: 'Materials',
      level: 'Exploring',
      note: 'Matrix-reinforcement load transfer & fiber orientation basics',
      confirmed: true,
    },
    {
      id: 'sk-4',
      name: 'Material Properties',
      category: 'Materials',
      level: 'Coursework',
      note: 'Viscoelasticity, crystallinity, thermal & chemical resistance',
      confirmed: true,
    },
    // PROCESSING
    {
      id: 'sk-5',
      name: 'Injection Molding',
      category: 'Processing',
      level: 'Coursework',
      note: 'Reciprocating screw cycle, clamping, gating & defect fundamentals',
      confirmed: true,
    },
    {
      id: 'sk-6',
      name: 'Extrusion',
      category: 'Processing',
      level: 'Coursework',
      note: 'Feed, compression, metering zones & continuous profile dies',
      confirmed: true,
    },
    {
      id: 'sk-7',
      name: 'Blow Molding',
      category: 'Processing',
      level: 'Exploring',
      note: 'Extrusion & injection stretch blow molding concepts',
      confirmed: true,
    },
    {
      id: 'sk-8',
      name: 'Compression Molding',
      category: 'Processing',
      level: 'Exploring',
      note: 'Thermoset charge metering, cure cycle & flash control',
      confirmed: true,
    },
    // TESTING
    {
      id: 'sk-9',
      name: 'Tensile Testing',
      category: 'Testing',
      level: 'Lab Practice',
      note: 'Yield strength, elongation at break & elastic modulus concepts',
      confirmed: true,
    },
    {
      id: 'sk-10',
      name: 'Impact Testing',
      category: 'Testing',
      level: 'Exploring',
      note: 'Izod & Charpy notched toughness behavior',
      confirmed: true,
    },
    {
      id: 'sk-11',
      name: 'Hardness Testing',
      category: 'Testing',
      level: 'Exploring',
      note: 'Shore A / Shore D durometer indentation concepts',
      confirmed: true,
    },
    {
      id: 'sk-12',
      name: 'Thermal Characterization',
      category: 'Testing',
      level: 'Exploring',
      note: 'MFI, HDT/Vicat softening & DSC/TGA principles',
      confirmed: true,
    },
    // TOOLS
    {
      id: 'sk-13',
      name: 'CAD Software',
      category: 'Tools',
      level: 'Exploring',
      note: 'Parametric 3D part modeling & moldable geometry concepts',
      confirmed: true,
    },
    {
      id: 'sk-14',
      name: 'Engineering Drawing',
      category: 'Tools',
      level: 'Coursework',
      note: 'Orthographic projection, tolerances & section views',
      confirmed: true,
    },
    {
      id: 'sk-15',
      name: 'Technical Documentation',
      category: 'Tools',
      level: 'Coursework',
      note: 'Structured lab reports, material specifications & process sheets',
      confirmed: true,
    },
    // SUSTAINABILITY
    {
      id: 'sk-16',
      name: 'Plastic Recycling',
      category: 'Sustainability',
      level: 'Exploring',
      note: 'Resin identification, sorting, regrind & circular workflows',
      confirmed: true,
    },
    {
      id: 'sk-17',
      name: 'Biodegradable Polymers',
      category: 'Sustainability',
      level: 'Exploring',
      note: 'PLA, PHA, starch blends & biodegradation conditions',
      confirmed: true,
    },
    {
      id: 'sk-18',
      name: 'Sustainable Material Concepts',
      category: 'Sustainability',
      level: 'Exploring',
      note: 'Lightweighting, mono-material design & lifecycle thinking',
      confirmed: true,
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'CIPET: IPT Bhubaneswar',
      degree: 'B.Tech. in Plastics Engineering (2nd Year)',
      department:
        'Central Institute of Petrochemicals Engineering & Technology (BPUT Affiliated)',
      duration: '2nd Year · Ongoing',
      location: 'Patia, Bhubaneswar, Odisha',
      coursework: [
        'Polymer Chemistry & Science',
        'Plastics Processing & Machinery',
        'CAD/CAM/CAE & Mold Design',
        'Polymer Testing & Characterization',
        'Tool Room & Precision Manufacturing',
      ],
      academicInterests:
        'AICTE-approved B.Tech. in Plastics Engineering affiliated with Biju Patnaik University of Technology (BPUT), Rourkela, supported by CIPET Bhubaneswar’s Processing, Testing, CAD/CAM/CAE, and Tool Room labs.',
      isPlaceholder: false,
    },
  ],
  experiences: [
    {
      id: 'cert-ai-sashakt',
      category: 'Certifications',
      title: "I'm AI Sashakt — AI Responsibility Campaign",
      organization: 'MeitY · IndiaAI · Intel · AI Impact Summit',
      period: 'Verified Badge',
      summary:
        'Completed the IndiaAI & Intel AI Responsibility assessment and digital pledge under the Ministry of Electronics and Information Technology (MeitY) AI Impact Summit initiative.',
      imageUrl: '/assets/aistudio/image_78891abc.png',
      credentialUrl: 'https://lnkd.in/p/dGXRr3Sq',
      isPlaceholder: false,
    },
  ],
  beyondStudy: [
    {
      id: 'bs-sikkim-1',
      title: 'Above the Clouds — Sikkim',
      location: 'Sikkim, India',
      category: 'Travel & Exploration',
      caption:
        'Visited Sikkim — standing above the sea of clouds with snow-covered Himalayan peaks on the horizon.',
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_a8b76ef0db51ed52_13914642.png',
    },
    {
      id: 'bs-uluberia-1',
      title: 'Late Night in Uluberia',
      location: 'Uluberia, Howrah',
      category: 'Home & Night Rides',
      caption:
        'Late night out near home in Uluberia — quiet streets, wet pavement, and city lights back in Howrah.',
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_a8b76ef0db51ed52__2__4d234350.png',
    },
    {
      id: 'bs-puri-1',
      title: 'Lord Jagannath Mandir — Puri',
      location: 'Puri, Odisha',
      category: 'Heritage & Pilgrimage',
      caption:
        'Evening visit to Shree Jagannath Mandir in Puri, Odisha.',
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_b2487502150cd08f_ef82c631.png',
    },
    {
      id: 'bs-family-1',
      title: 'Outing with Family',
      location: 'With Family',
      category: 'Family',
      caption:
        'A memorable hillside outing captured together with family.',
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_a0345dc5385326b7_c7e9e490.png',
    },
    {
      id: 'bs-gng-1',
      title: 'Moments with the Gang',
      location: 'With the Gang',
      category: 'Friends & Adventures',
      caption:
        'Hilltop views, river dips, festive nights, and riverside sunsets with the gang.',
      imageUrl: '/assets/aistudio/Gemini_Generated_Image_5b8c3c8c50cc4aea_0649c374.png',
    },
  ],
  contact: {
    email: '',
    linkedinUrl: 'https://www.linkedin.com/in/kinjal-charit-6315703a0/',
    instagramUrl: 'https://www.instagram.com/kinjal_charit/',
    githubUrl: '',
    resumeUrl: '',
    availabilityNote:
      '2nd-year B.Tech Plastic Engineering student at CIPET Bhubaneswar (originally from Howrah). Open to internships, industrial plant visits, tool room training, and polymer research discussions.',
  },
};
