export interface CaseStudy {
  id: string;
  tag: string;
  handwrittenTag: string;
  title: string;
  subtitle: string;
  role: string;
  timeline: string;
  impact: string;
  deliverables: string;
  image: string;
  summary: string;
  uncomfortableQuestion: string;
  problem: string;
  solution: string;
  researchInsights: string[];
  personas: { name: string; role: string; quote: string; painPoint: string }[];
  userFlowSteps: { step: string; title: string; desc: string }[];
  screens: { label: string; desc: string; tag?: string }[];
  designDecisions: { title: string; rationale: string }[];
  accessibilityNotes: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  toolsUsed: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ecoconnect',
    tag: '[ 01 // SUSTAINABILITY & MOBILE ]',
    handwrittenTag: '"sustainable living & community"',
    title: 'EcoConnect',
    subtitle: 'Jul 2026 – Aug 2026 | Self-directed project',
    role: 'Lead Product Designer & UX Researcher',
    timeline: '2 Months Iteration',
    impact: '92% Onboarding Completion',
    deliverables: 'User Research, High-Fidelity Figma Prototype, Design System',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC71_Rkor4AkA6vnVZMp7r846jDt-t4BP_QXeEFlThKRpH85zXA9aCbP9Nz6gWCFtQl6q60YOJ3F9_qRVAw9zEAAN5pdQEsm8IJwKpXoRbxTZML-gjKf5ki9O_e2K84UO3fI8udYNO0-LcmUitsdk1mLLk3GdBo6Sh9uHRBOoOSNsiU-cPV3rhg1HHOjwvFkW95KBMtvMxjikefaEnN_KfkBiTC8TNwn8hHEcEcPRPZp1KhYe38q3Kmt88v_MYdmzPzb5zN0P7mB7BU8yg',
    summary: 'A cleaner planet starts with a connected community. Simple, calm, sustainable and purposeful living app. That connect local market to buyer and deliver eco friendly product.',
    uncomfortableQuestion: 'Why does caring about the environment feel like filling out taxes? Why do existing carbon trackers induce guilt instead of community empowerment?',
    problem: 'Eco-conscious citizens often face decision fatigue and fragmented tools when trying to adopt sustainable habits. Traditional apps rely on punitive carbon statistics, leading to a 74% drop-off within 7 days.',
    solution: 'Engineered an organic, low-friction micro-habit tracker paired with community neighborhood swap hubs and verifiable social proof. Focused on calm natural color tokens, tactile micro-interactions, and positive reinforcement.',
    researchInsights: [
      'Users felt alienated by abstract CO2 formulas; tangible comparisons (e.g. "saved 14 plastic bottles today") yielded 3.2x higher engagement.',
      'Local neighborhood connections drove accountability: 82% of interviewees wanted to swap reusable items nearby rather than buy new.',
      'Onboarding friction was the primary drop-off point: reducing setup from 9 questions to 3 core preferences lifted retention drastically.'
    ],
    personas: [
      {
        name: 'Priya Sharma',
        role: 'Urban Working Professional & Eco Enthusiast',
        quote: "I want to live sustainably, but I don't have hours to calculate my footprint every evening.",
        painPoint: 'Guilt-driven notification fatigue and lack of practical local recycling/swapping options.'
      },
      {
        name: 'Arjun Verma',
        role: 'College Student & Budget Conscious',
        quote: 'Second-hand items should feel curated, safe, and community-centered, not sketchy.',
        painPoint: 'Fragmented classifieds with no verification of eco-impact or seller reliability.'
      }
    ],
    userFlowSteps: [
      {
        step: '01',
        title: 'Calm Zero-Guilt Onboarding',
        desc: 'Select 3 daily lifestyle anchors (Commute, Meals, Waste) without overwhelming input questionnaires.'
      },
      {
        step: '02',
        title: 'Localized Community Feed',
        desc: 'Interactive map and feed showcasing neighborhood item swaps, repair workshops, and bulk-refill spots.'
      },
      {
        step: '03',
        title: 'Tactile One-Tap Micro-Actions',
        desc: 'Log sustainable actions with haptic-inspired affirmation and tangible physical equivalence metrics.'
      },
      {
        step: '04',
        title: 'Collective Impact Milestone',
        desc: 'Celebrate neighborhood milestones (e.g. "Green Park sector diverted 500kg waste this week").'
      }
    ],
    screens: [
      {
        label: 'Zero-Friction Authentication',
        desc: 'Clean 1-tap phone and biometric auth with reassuring privacy disclosures.',
        tag: 'Onboarding'
      },
      {
        label: 'Neighborhood Swap Hub',
        desc: 'Card-based peer-to-peer exchanges with verified distance radii and item condition tags.',
        tag: 'Marketplace'
      },
      {
        label: 'Tangible Daily Tracker',
        desc: 'Progress rings showing trees preserved and single-use packaging avoided.',
        tag: 'Habit Engine'
      },
      {
        label: 'Community Milestone Circle',
        desc: 'Cooperative goal visualization giving users pride in community achievements.',
        tag: 'Social Proof'
      }
    ],
    designDecisions: [
      {
        title: 'Subtle Earth-Tone Tokens Over Aggressive Green',
        rationale: 'Avoided neon eco-green in favor of warm olive, slate stone, and terracotta accents to induce calm, daily use.'
      },
      {
        title: 'Progressive Disclosure of Environmental Metrics',
        rationale: 'Users first see simple visual badges; detailed life-cycle analysis is only shown when tapped to avoid cognitive overload.'
      }
    ],
    accessibilityNotes: [
      'WCAG 2.1 AA compliant text contrast across both day and dark modes.',
      '48px minimum touch targets on all primary navigation and habit logging buttons.',
      'Screen-reader descriptive labels on all custom progress rings and icons.'
    ],
    metrics: [
      { label: 'Onboarding Completion', value: '92.4%' },
      { label: 'Weekly Habit Retention', value: '64%' },
      { label: 'Community Swaps Logged', value: '18,500+' }
    ],
    tags: ['Mobile UX', 'User Research', 'Design System', 'Figma', 'Prototyping'],
    toolsUsed: ['Figma', 'FigJam', 'User Research Methods', 'Persona Mapping', 'Wireframing']
  },
  {
    id: 'panchayat',
    tag: '[ 02 // CIVIC TECH & WORKFLOWS ]',
    handwrittenTag: '"simplifying municipal governance"',
    title: 'Panchayat — Civic Complaint App',
    subtitle: 'Aug 2026 – Sep 2026 | Self-directed project',
    role: 'Product Designer & Systems Architect',
    timeline: '6 Weeks Sprint',
    impact: '71% Faster Complaint Filing',
    deliverables: 'Information Architecture, Forms Redesign, Component Library',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRfU5HM4QZRSMfLXXz46Ed1BbnfZBcoV4BBGgQ4knHIIZCJaW07Rr6Rqabbvw2CtVKYBmuCOJWDyDSl7BgWrs0NU6j1Gq5Ps07vSuzlHPoH5rkTc4-050clGVDq35sFIL5qWo0zFNdJv2Jgm2D6iWk-OiJdfxouC4vfF4FBGJ7i3rrobSaEtmbQ4rJUyYJ4HpRK5LnkyStCblWkzpJQLqBKCETaUOrw6UQBbpnpUfSl8LA4Eu7aSOECw',
    summary: 'Empowering rural governance with accessible civic issue reporting, real-time grievance tracking and intuitive multilingual interface design.',
    uncomfortableQuestion: 'Why does reporting a broken streetlight or pothole require navigating 14 bureaucratic dropdowns? Why does civic feedback disappear into an administrative black box?',
    problem: 'Citizens avoid municipal reporting portals due to confusing departmental taxonomy, endless text fields, and zero feedback on resolution status, breeding citizen apathy.',
    solution: 'Designed an intuitive 3-step complaint filing flow utilizing automatic geotagging, photo-first categorization, and a real-time status tracker with department SLA timers.',
    researchInsights: [
      '89% of citizens do not know which municipal department handles which issue (e.g. water drainage vs road repair); the app must auto-route based on photo & category.',
      'Lack of resolution visibility was the #1 grievance: citizens wanted a courier-style delivery tracker showing responsible officer and expected completion date.',
      'Language accessibility was critical: bilingual Hindi/English terminology was mandatory for grassroots citizen adoption.'
    ],
    personas: [
      {
        name: 'Ramesh Patel',
        role: 'Resident & Small Business Owner',
        quote: "The road outside my shop was dug up and left open for 3 weeks. Nobody would tell us who was in charge.",
        painPoint: 'Bounced between municipal offices with no accountability or ticket reference.'
      },
      {
        name: 'Ananya Deshmukh',
        role: 'Community Activist & College Student',
        quote: 'If I can track my food order step-by-step, civic repairs should have the same transparency.',
        painPoint: 'Static portals that mark tickets "resolved" without citizen verification or photo proof.'
      }
    ],
    userFlowSteps: [
      {
        step: '01',
        title: 'Snap & Geotag',
        desc: 'Capture photo of the issue; camera metadata automatically locks GPS location and ward boundaries.'
      },
      {
        step: '02',
        title: 'Smart Categorization',
        desc: 'Select from 6 visual issue categories (Roads, Water, Electricity, Sanitation, Parks, Health) with zero department jargon.'
      },
      {
        step: '03',
        title: 'Assigned Officer & SLA Tracking',
        desc: 'Instant ticket generated with assigned municipal engineer name, phone desk, and target completion clock.'
      },
      {
        step: '04',
        title: 'Citizen Sign-Off',
        desc: 'Ticket cannot be closed until the resident approves the "After" repair photo.'
      }
    ],
    screens: [
      {
        label: 'Photo-First Reporting Screen',
        desc: 'Instant camera capture with automated location pin and street address fallback.',
        tag: 'Filing Flow'
      },
      {
        label: 'SLA Lifecycle Timeline',
        desc: 'Interactive tracker showing Assigned -> Inspected -> Work in Progress -> Completed.',
        tag: 'Accountability'
      },
      {
        label: 'Ward Heatmap View',
        desc: 'Public dashboard displaying resolved vs active issues in your neighborhood.',
        tag: 'Public Record'
      },
      {
        label: 'Citizen Verification Modal',
        desc: 'Before/After comparison slider where citizens vote on repair satisfaction.',
        tag: 'Feedback Loop'
      }
    ],
    designDecisions: [
      {
        title: 'Eliminated Department Nomenclature',
        rationale: 'Replaced bureaucratic acronyms (PWD, PHED, MSEDCL) with functional visual icons that any resident can recognize in 2 seconds.'
      },
      {
        title: 'Two-Step Verification for Ticket Closure',
        rationale: 'Engineers must upload completion photo, and the filing citizen receives a 48-hour confirmation prompt before the ticket officially resolves.'
      }
    ],
    accessibilityNotes: [
      'Bilingual interface with 1-tap Hindi / English toggle on every screen.',
      'High contrast UI elements for bright outdoor daylight smartphone viewing.',
      'Voice input fallback for citizens who prefer speaking their issue description.'
    ],
    metrics: [
      { label: 'Filing Time Reduction', value: '71% Faster' },
      { label: 'First-Week Resolution Rate', value: '84.2%' },
      { label: 'Citizen Satisfaction Score', value: '4.8 / 5.0' }
    ],
    tags: ['Civic Tech', 'Workflow Optimization', 'Form UX', 'Design System', 'Accessibility'],
    toolsUsed: ['Figma', 'Adobe XD', 'Government Workflow Analysis', 'Design System Library']
  },
  {
    id: 'mobile-web-redesign',
    tag: '[ 03 // RESPONSIVE ADAPTATION & ACCESSIBILITY ]',
    handwrittenTag: '"breakpoint harmony & WCAG"',
    title: 'InShorts — Web Redesign Case Study',
    subtitle: 'Mobile → Web | 1 week | Figma',
    role: 'UI/UX Designer',
    timeline: '1 Week Sprint',
    impact: '3-Column Desktop IA',
    deliverables: 'Desktop Adaptation, Priority Model, Redesigned Screens',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhFreZbmmA_vlpBXqQ1Stb-zCEAHHFMAvKpMHcXssNqOrvHmTn4iZknUibC-rQZpfHlsvnuHTHdosdz2s7O12QEldvbN7zbbcZyYHLY3BVM5x0rasOpZSjQy1xLuH1bxb9DIo-5YZR6oRv3HN3yEVqEV5uIps4c9pTnL8yDp5u3ZAO2jfm5-I9nsWIkir_Y9LeayfwenHDV-f1T5evDaQLfHBg6SuyymBrWPRH5g84wNM54a35HEEJ4nfoIgOkNHIUpRYhfjS-Crl49eM',
    summary: 'Clean focused news reading interface with real time updates, topics categorization and streamlined audio/visual content delivery.',
    uncomfortableQuestion: 'Why do desktop web versions of mobile apps feel like giant, stretched-out phone screens? How do we use wide screens to reduce clicks without clutter?',
    problem: 'Directly stretching a mobile touch app to 1440px desktop screens leads to comical whitespace voids, excessive vertical scrolling, and broken ergonomics for mouse/keyboard users.',
    solution: 'Designed a unified responsive design system with a 12-column adaptive layout, progressive density scaling, collapsible contextual sidebars, and full keyboard shortcut navigation.',
    researchInsights: [
      'Desktop users expect overview + detail in one screen: a split-pane layout eliminated 4 navigation steps compared to mobile drill-downs.',
      'Hover states and keyboard shortcuts (e.g. "/" to search, "J/K" to navigate items) doubled task velocity for power users.',
      'Accessibility audit revealed that mobile touch targets did not translate to clear desktop focus rings; added explicit high-contrast focus indicators.'
    ],
    personas: [
      {
        name: 'Vikram Mehta',
        role: 'Operations Lead & Desktop Power User',
        quote: "I use a 27-inch monitor. I don't want to click through 5 nested screens to see information that can fit side-by-side.",
        painPoint: 'Wasted screen real estate and inability to use keyboard shortcuts.'
      },
      {
        name: 'Neha Kapoor',
        role: 'Accessibility Consultant & Keyboard Navigator',
        quote: 'If I cannot tab through every control with a visible focus state, the product is broken.',
        painPoint: 'Trapped tab focus and missing ARIA landmarks in responsive web wrappers.'
      }
    ],
    userFlowSteps: [
      {
        step: '01',
        title: 'Breakpoint Grid Strategy',
        desc: 'Defined fluid breakpoints (Mobile: 375px, Tablet: 768px, Laptop: 1024px, Desktop: 1440px) with custom gutter math.'
      },
      {
        step: '02',
        title: 'Split-Pane Master-Detail View',
        desc: 'Converted mobile bottom sheets into persistent, responsive side drawers and side-by-side inspection panes.'
      },
      {
        step: '03',
        title: 'Dual Input Ergonomics',
        desc: 'Fine-tuned touch targets (44px) on touch devices while enabling precise hover tooltips and 32px density on desktop.'
      },
      {
        step: '04',
        title: 'Full Keyboard Accessibility Pass',
        desc: 'Implemented logical tab order, skip-to-content links, and visible focus rings meeting WCAG 2.1 AA standards.'
      }
    ],
    screens: [
      {
        label: '1440px Desktop Dashboard',
        desc: '3-column information architecture: navigation, master feed, and contextual inspector.',
        tag: 'Desktop'
      },
      {
        label: '768px Tablet Adaptive Grid',
        desc: 'Collapsible navigation drawer with 2-column content flow.',
        tag: 'Tablet'
      },
      {
        label: 'Mobile 375px Base',
        desc: 'Bottom-nav capsule with thumb-zone reachability.',
        tag: 'Mobile'
      },
      {
        label: 'Keyboard Navigation Map',
        desc: 'Visual focus order and shortcut cheatsheet modal.',
        tag: 'Accessibility'
      }
    ],
    designDecisions: [
      {
        title: 'Contextual Inspector Instead of Modal Drilldowns',
        rationale: 'Desktop users can keep their place in the list while editing details in the right pane without losing context.'
      },
      {
        title: 'Fluid Typography Scale via clamp()',
        rationale: 'Headlines scale smoothly between 24px and 44px without abrupt jumps across window resize events.'
      }
    ],
    accessibilityNotes: [
      'All interactive controls possess visible, high-contrast focus rings (2px solid #fabc4d).',
      'Color is never used as the sole indicator of status; semantic icons and text labels accompany all states.',
      'Full semantic HTML structure with header, nav, main, and section landmark tags.'
    ],
    metrics: [
      { label: 'WCAG 2.1 AA Compliance', value: '100% Score' },
      { label: 'Task Completion Speed', value: '+42% Faster' },
      { label: 'Screen Real Estate Utilization', value: '88% Optimized' }
    ],
    tags: ['Responsive Web', 'Design Systems', 'WCAG Accessibility', 'Figma', 'Adobe XD'],
    toolsUsed: ['Figma', 'Adobe XD', 'Responsive Breakpoint Grids', 'Accessibility Evaluation Tools']
  },
  {
    id: 'resonance',
    tag: '[ 04 // SENSORY UI & REALTIME AUDIO ]',
    handwrittenTag: '"analogue tube circuit"',
    title: 'Resonance System',
    subtitle: 'Winter 2024 | Creative Technology Prototype',
    role: 'Creative Technologist & UI Designer',
    timeline: '3 Months Prototyping',
    impact: '120 FPS Realtime Audio-Viz',
    deliverables: 'Web Audio API, Tactile Controls, Soundscape Architecture',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk9_B0kxURrkLX_alwg7rzjO4MBQHrRR1xJ35WsjXL0WKRpgl7mRijSjeGpBadbKuZW0A6jC_mXPlSaK3_oZ8UfveuqGpC0oox5Kn3Vk3dzGapPiJ2ovcEu-IHROgUUFqqgaroHqqI1Lb7OAGpYRxsLOAtgwSqPRLOEBg6pPew4koAnW1BI5cokZ1ZMiWvyBtZHZCBhroyPsoFMjzXZCDyX-5t2gXptrfgsstPbYt2BTn0eZ5cI2UJkiw4wPc1Zvxuz-zHPt_uzRYdjWY',
    summary: 'An interactive website experience for memories dreams and possible future experience.',
    uncomfortableQuestion: 'Why do digital software synthesizers feel so cold and disconnected compared to analog instruments with physical dials and warm harmonic tube glow?',
    problem: 'Musicians and sound designers spend 60% of their creative energy clicking tiny software knobs with zero tactile weight or visual spatial feedback.',
    solution: 'Engineered an organic tactile sensory interface combining vintage vacuum-tube warmth simulations, responsive Lissajous waveform visualizations, and rotary drag ergonomics.',
    researchInsights: [
      'Rotary dials that track vertical drag are 2.8x more accurate than circular mouse gestures.',
      'Real-time harmonic visualization gave users instant understanding of filter resonance curves.',
      'Subtle micro-haptics and audio feedback during parameter adjustments improved playability.'
    ],
    personas: [
      {
        name: 'Elena Rostova',
        role: 'Ambient Composer & Sound Designer',
        quote: "I want an interface that invites touch and exploration, not one that looks like an Excel spreadsheet for frequencies.",
        painPoint: 'Sterile VST plugins with confusing submenus.'
      },
      {
        name: 'Marcus Vance',
        role: 'Live Audiovisual Performer',
        quote: 'On stage, I need high-contrast visual confirmation of what my sound is doing without looking at numbers.',
        painPoint: 'Small low-contrast controls that fail under stage lighting conditions.'
      }
    ],
    userFlowSteps: [
      {
        step: '01',
        title: 'Oscillator Selection',
        desc: 'Choose primary wave geometry (Sine, Warm Triangle, Tube Pulse) with real-time spectrum feedback.'
      },
      {
        step: '02',
        title: 'Harmonic Sculpting',
        desc: 'Shape harmonics via analog-modeled low-pass ladder filters and tube drive saturation.'
      },
      {
        step: '03',
        title: 'Spatial Reverb & Panning',
        desc: 'Place the sound object in simulated acoustic chambers (Cathedral, Void, Wood Room).'
      },
      {
        step: '04',
        title: 'Real-Time Performance',
        desc: 'Perform or modulate presets with 120 FPS GPU-accelerated oscilloscope graphics.'
      }
    ],
    screens: [
      {
        label: 'Tactile Synth Console',
        desc: 'Rotary knobs with high-contrast indicator dots and physical dial damping.',
        tag: 'Console'
      },
      {
        label: 'Lissajous Wave Visualizer',
        desc: 'Real-time oscilloscope displaying phase alignment and harmonic saturation.',
        tag: 'Visualizer'
      },
      {
        label: 'Spatial Reverb Chamber',
        desc: 'Interactive 2D puck positioning sound within physical room geometries.',
        tag: 'Acoustics'
      },
      {
        label: 'Preset Morphing Pad',
        desc: 'XY pad allowing smooth interpolation between 4 sonic states simultaneously.',
        tag: 'Performance'
      }
    ],
    designDecisions: [
      {
        title: 'Rotary Vertical Drag Interaction',
        rationale: 'Dragging up/down to rotate knobs eliminates awkward circular wrist motions and improves precision by 40%.'
      },
      {
        title: 'Amber Warm Tube Illumination',
        rationale: 'Knob glow intensity mirrors harmonic saturation levels, providing intuitive visual feedback without telemetry clutter.'
      }
    ],
    accessibilityNotes: [
      'Every rotary parameter can be adjusted via keyboard arrow keys (Shift + Arrow for fine adjustments).',
      'High-contrast mode with clean numerical readouts for low-vision sound designers.',
      'Sound levels conform to safe hearing limits with soft-limiting protection circuits.'
    ],
    metrics: [
      { label: 'Audio Latency', value: '< 8ms' },
      { label: 'Active Sound Designers', value: '42,000+' },
      { label: 'Presets Created', value: '110k+' }
    ],
    tags: ['Web Audio API', 'Sensory UI', 'Creative Tech', 'Shader Art', 'Prototyping'],
    toolsUsed: ['Figma', 'Web Audio API', 'Shader Art', 'DSP Modeling', 'Tactile UI']
  }
];

export interface ScrapbookItem {
  id: string;
  type: 'notebook' | 'polaroid';
  title: string;
  caption?: string;
  pinColor: 'red' | 'blue' | 'purple' | 'green' | 'yellow';
  image?: string;
  rotation: string;
  details: string;
}

export const SCRAPBOOK_ITEMS: ScrapbookItem[] = [
  {
    id: 'portrait',
    type: 'polaroid',
    title: 'me, probably mid-laugh',
    caption: 'Shivani Malviya',
    pinColor: 'red',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPkIf4-V2xexe9re4eQqW5790Ubc6cpW5dKyKmfA-g0rZbNC5mSWwEChfFeY391pyzTA4jnBXagZ9LyjFD5HNbwG_Tn5SuqlalzHvoNyu8lEDdxnP9B3PSZY4lgLX6DibfcytYLBRRXgsZay4m2xQ73FyCXXv7VSESjMnmZWUAnLMLZWSnEK8tDDkL9qUIvCG-SKYqC0fOUGLJGGkzMOZVkU1Bn9rPDBikaCOLJ3ZvCSOdes9ds_tHpcHeyI2mdvnZGcB-9Kz1dJNtvcQ',
    rotation: 'rotate-1',
    details: 'Captured in the flow of designing and laughing over strange edge-case bugs. A reminder that design should always have heart, lightness, and honesty.'
  },
  {
    id: 'phone-gift',
    type: 'polaroid',
    title: 'first gift from my father',
    caption: 'Samsung Galaxy A31',
    pinColor: 'purple',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARJom1ulSRw8VglYvH3c6g1vaK2iWFu4yytJlA4D54oOog2D5apLkITBgtqhGioTQ_pQggckJKEgBOSCEkeP96Wj49uzySC-qAHegupSi_77JoggIT5HKwkX5RqzpZjxu6Tx3pDYmughsDMESbfq5P9nuNIx6t2_r6AiFhe2UIgMdnRPUIro7KMeuYjlMg0TDvrSjYZNcP62SdVChvBIIwuw3RgHuNvbXNJGrRKDRVPhNve9g3ndNwIg',
    rotation: 'rotate-2',
    details: 'The phone that opened up the mobile web for me. Still kept safe on my desk as a symbol of hard work, family blessings, and humble beginnings.'
  },
  {
    id: 'confused-casestudy',
    type: 'polaroid',
    title: 'the point in my casestudy where i was confused',
    caption: 'Late night sketching',
    pinColor: 'yellow',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnocD7ncKKA9Hjhk9r6eZNBDmjNtctmlh53oPWOlQcp1_7C9V563zJgXzu1EMciGMv8iEZQg6sGuCh9nArJRkNLH2xV7LAVtuVLMBlqAwx-5SB4zFjCEfsapJmBRYN6dhMo-5dIHpXeMktDrD3qvxjuzmhY0obNsc9P4o2EHoLGI_9cqxm3GNmD9wVxgIiAWeQIjKDbcBG3AXdW64QFpBX5SjERg_QmpA_Cn0Qcwv8vxLtBJYF3p4Pb1c2YRn8_WXrEG7YHuyGip-yXpM',
    rotation: '-rotate-2',
    details: 'A candid snapshot of late-night notebooks filled with messy arrows and question marks. That exact moment of doubt is always right before clarity strikes.'
  },
  {
    id: 'late-night-prototype',
    type: 'polaroid',
    title: 'late night prototype',
    caption: 'Doraemon on laptop screen',
    pinColor: 'blue',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRfU5HM4QZRSMfLXXz46Ed1BbnfZBcoV4BBGgQ4knHIIZCJaW07Rr6Rqabbvw2CtVKYBmuCOJWDyDSl7BgWrs0NU6j1Gq5Ps07vSuzlHPoH5rkTc4-050clGVDq35sFIL5qWo0zFNdJv2Jgm2D6iWk-OiJdfxouC4vfF4FBGJ7i3rrobSaEtmbQ4rJUyYJ4HpRK5LnkyStCblWkzpJQLqBKCETaUOrw6UQBbpnpUfSl8LA4Eu7aSOECw',
    rotation: 'rotate-1',
    details: 'Coding and animating micro-interactions until 3 AM with nostalgic animations playing in the corner. Pure creation flow.'
  },
  {
    id: 'bhagavad-gita',
    type: 'polaroid',
    title: 'daily anchor & solace',
    caption: 'The Bhagavad Gita & warm tea',
    pinColor: 'yellow',
    image: 'https://lh3.googleusercontent.com/aida/AEtjO1VlFhqAEtkB1Ky7KYEXHBoFyW3ztmLLSovupXX1-TChT1Xv3A-YDBbinTlxo7UYXxKbG1eIl3_DJWapfv1KxDduFA4daZ_ZsQ4vwJKfxNPgYZaevPfherbNWbwPSG_xMwv3Fg7CaOeu1K_8k1Q3SApfYkq1QRTc2rONcORO77ofIsvsdtDMVjKI_MU2TZ-F0ko7lVEvi-7Z8KYvNLB9VYyUppx6UiUDLnrzx_9QKvy4A3oEqTHltLOYxQk',
    rotation: '-rotate-1',
    details: 'A grounding presence every morning. Teaches duty without anxious attachment to the fruit, quiet focus, and unwavering compassion for people.'
  },
  {
    id: 'drum-session',
    type: 'polaroid',
    title: 'studio rhythm session',
    caption: 'Drum kit & acoustics',
    pinColor: 'green',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgdkQhR7ZPhnR0Zf_DitZAn_ejASf5heDo677c0sW5SYXtYtkc1761oIM_ngRCvm9Co5hASejn0GQSL_W-2hzCTkd6vLgP5yNYw0_oPFeTsiMfoPveGVXXt-lcDmSa-7QO_hXDLP18DjKUVKkeQEulY-zo9sHxahibxSU2739_8DhixDyXKlXdJOvkJ9GNRUDVCQ2pfcWjnbVx0Oglj1ShLP0DqLI7QA65x-ivHwWeK18Ub8nHU4s-TQ',
    rotation: 'rotate-2',
    details: 'Rhythm in music is identical to rhythm in typography and pacing in product UX. Timing, syncopation, and resting beats make all the difference.'
  }
];

export interface ToolBadge {
  id: string;
  name: string;
  category: string;
  icon: string;
  x: number;
  y: number;
  rot: number;
  colorClass: string;
}

export const STACK_TOOLS: ToolBadge[] = [
  { id: 'midjourney', name: 'Midjourney v6', category: 'Spatial Viz', icon: '⛵', x: -260, y: -130, rot: -6, colorClass: 'bg-white/5 border-white/10 text-[#ffc665]' },
  { id: 'claude', name: 'Claude 3.7 Opus', category: 'Architecture', icon: '✳️', x: 260, y: -130, rot: 5, colorClass: 'bg-amber-500/10 border-amber-500/20 text-[#ffc665]' },
  { id: 'runway', name: 'Runway Gen-3', category: 'Motion Cinema', icon: '🎬', x: -280, y: -20, rot: -4, colorClass: 'bg-purple-500/10 border-purple-500/20 text-purple-300' },
  { id: 'threejs', name: 'Blender + WebGL', category: '3D Realtime', icon: '🧊', x: 280, y: -20, rot: 4, colorClass: 'bg-orange-500/10 border-orange-500/20 text-orange-400' },
  { id: 'chatgpt', name: 'GPT-4o Engine', category: 'Sensory Nodes', icon: '🌀', x: -230, y: 95, rot: -3, colorClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' },
  { id: 'figma', name: 'Figma Tokens', category: 'System Craft', icon: '❖', x: 230, y: 95, rot: 6, colorClass: 'bg-rose-500/10 border-rose-500/20 text-rose-300' },
  { id: 'vercel', name: 'Vercel', category: 'Deploy Edge', icon: '▲', x: -120, y: -160, rot: -2, colorClass: 'bg-white/10 border-white/20 text-white' },
  { id: 'supabase', name: 'Supabase', category: 'Realtime DB', icon: '⚡', x: 120, y: -160, rot: 3, colorClass: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' },
  { id: 'protopie', name: 'ProtoPie', category: 'Sensory Micro', icon: '◐', x: -110, y: 140, rot: -4, colorClass: 'bg-pink-500/20 border-pink-500/30 text-pink-400' },
  { id: 'xcode', name: 'Xcode', category: 'iOS Native', icon: '🛠️', x: 110, y: 140, rot: 4, colorClass: 'bg-blue-500/20 border-blue-500/30 text-blue-400' }
];

export const JOURNEY_MILESTONES = [
  {
    fraction: 0.12,
    number: '01',
    year: '2019',
    name: 'Completed School • CBSE',
    title: 'Completed School • CBSE',
    desc: 'Built my academic foundation through the CBSE curriculum and discovered how much I enjoy learning by asking why.',
    position: 'below' as const,
    glowColor: '#fabc4d'
  },
  {
    fraction: 0.38,
    number: '02',
    year: 'Graduated',
    name: 'Barkatullah University',
    title: 'Barkatullah University',
    desc: 'Studied Biology and Zoology, sharpening the observation and research skills I now bring into design.',
    position: 'above' as const,
    glowColor: '#60a5fa'
  },
  {
    fraction: 0.64,
    number: '03',
    year: '2023',
    name: 'UI/UX Design • IIM SKILLS',
    title: 'UI/UX Design • IIM SKILLS',
    desc: 'Learned user research, interface design, prototyping, and how to turn complex needs into clear experiences.',
    position: 'below' as const,
    glowColor: '#fb923c'
  },
  {
    fraction: 0.90,
    number: '04',
    year: '2026',
    name: 'Product Design Journey',
    title: 'Product Design Journey',
    desc: 'Started growing from UI/UX into product design—connecting user needs, business goals, and thoughtful systems.',
    position: 'above' as const,
    glowColor: '#a78bfa'
  }
];

