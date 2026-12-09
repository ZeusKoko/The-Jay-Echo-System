// ============================================================================
// THE JAY ECOSYSTEM — SINGLE CENTRALIZED CONTENT FILE
// Edit all page text, navigation labels, image paths, and contact details
// directly in this file.
// ============================================================================

export type ThemeId = 'umbrella' | 'media' | 'cares' | 'links';
export type BusinessSlug = 'media' | 'cares' | 'links';

export interface NavItem {
  label: string;
  href: string;
}

export interface BusinessSummary {
  id: BusinessSlug;
  theme: ThemeId;
  index: string;
  name: string;
  discipline: string;
  logoLabel: string;
  href: string;
  oneLineDescription: string;
  overviewDescription: string;
  exploreLabel: string;
  imageLabel: string;
  imageAlt: string;
  imageSrc?: string;
}

export interface MediaProjectItem {
  title: string;
  category: string;
  description: string;
  imageLabel: string;
  imageAlt: string;
  imageSrc?: string;
}

export interface ShowcaseProject {
  index: string;
  venture: string;
  discipline: string;
  title: string;
  summary: string;
  href: string;
  imageAlt: string;
  imageSrc: string;
}

export interface MosaicTile {
  src: string;
  alt: string;
  caption: string;
}

export const siteContent = {
  // --------------------------------------------------------------------------
  // 1. GLOBAL BRAND & LOGO PLACEHOLDERS
  // --------------------------------------------------------------------------
  brand: {
    name: 'The Jay Ecosystem',
    shortMark: 'J Ecosystem',
    logoPlaceholderLabel: 'Logo placeholder',
    tagline: 'One Vision. Three Ventures.',
    metaDescription:
      'The Jay Ecosystem unites Jay Media, JayCares, and JayLinks Networks under one architectural standard of creative craft, community care, and dependable connectivity.',
    copyright: '© 2026 The Jay Ecosystem. All rights reserved.',
  },

  // --------------------------------------------------------------------------
  // 2. INTRO LOADING SCREEN SEQUENCE
  // --------------------------------------------------------------------------
  introSequence: {
    wordmark: 'The Jay Ecosystem',
    sublabel: 'One Vision · Three Ventures',
    kicker: '00 · Creative · Community · Connectivity',
    skipLabel: 'Skip Intro',
    replayLabel: 'Replay Intro',
    verticalTrack: [
      {
        src: '/images/media_studio_hero_1794858290701.jpg',
        alt: 'Jay Media cinema camera production in studio',
        caption: 'Jay Media · Film & Studio',
      },
      {
        src: '/images/cares_outreach_hero_1794858292658.jpg',
        alt: 'JayCares volunteers organizing community kits',
        caption: 'JayCares · Field Outreach',
      },
      {
        src: '/images/links_network_hero_1794858291769.jpg',
        alt: 'JayLinks Networks wireless access point installation',
        caption: 'JayLinks Networks · Wi-Fi',
      },
      {
        src: '/images/ecosystem_hero_1794858289015.jpg',
        alt: 'The Jay Ecosystem studio workspace',
        caption: 'The Jay Ecosystem · Studio',
      },
    ] satisfies MosaicTile[],
    topHorizontalTrack: [
      {
        src: '/images/media_event_stage_1794858291124.jpg',
        alt: 'Keynote stage photography by Jay Media',
        caption: 'Event Coverage',
      },
      {
        src: '/images/ecosystem_team_1794858290495.jpg',
        alt: 'Cross-venture team collaboration',
        caption: 'Shared Craft',
      },
      {
        src: '/images/links_commercial_rack_1794858293232.jpg',
        alt: 'Structured fiber and ethernet switching rack',
        caption: 'Network Infrastructure',
      },
      {
        src: '/images/media_portrait_studio_1794858292604.jpg',
        alt: 'Editorial studio lighting setup',
        caption: 'Portrait Studio',
      },
    ] satisfies MosaicTile[],
    bottomHorizontalTrack: [
      {
        src: '/images/cares_workshop_community_1794858292365.jpg',
        alt: 'Community skills workshop supported by JayCares',
        caption: 'Skills Workshops',
      },
      {
        src: '/images/ecosystem_hero_1794858289015.jpg',
        alt: 'Daylight studio workspace',
        caption: 'Architecture',
      },
      {
        src: '/images/media_studio_hero_1794858290701.jpg',
        alt: 'Documentary cinematography unit',
        caption: 'Visual Direction',
      },
      {
        src: '/images/links_network_hero_1794858291769.jpg',
        alt: 'Ceiling mounted commercial wireless access point',
        caption: 'Venue Coverage',
      },
    ] satisfies MosaicTile[],
  },

  // --------------------------------------------------------------------------
  // 3. NAVIGATION & FOOTER LINKS (7 PAGES)
  // --------------------------------------------------------------------------
  navigation: {
    primaryLinks: [
      { label: 'Home', href: '/' },
      { label: 'About Jay', href: '/about/' },
    ] satisfies NavItem[],
    businessesDropdownLabel: 'Our Businesses',
    businessesOverviewLink: {
      label: 'All Businesses',
      href: '/businesses/',
      description: 'Compare all three ventures under The Jay Ecosystem.',
    },
    businessLinks: [
      {
        label: 'Jay Media',
        href: '/media/',
        description: 'Photography, event coverage, and film production.',
      },
      {
        label: 'JayCares',
        href: '/cares/',
        description: 'Community outreach foundation and local programmes.',
      },
      {
        label: 'JayLinks Networks',
        href: '/links/',
        description: 'Managed Wi-Fi, installations, and connectivity.',
      },
    ],
    contactButton: {
      label: 'Contact',
      href: '/contact/',
    },
    allPagesForFooter: [
      { label: 'Home', href: '/' },
      { label: 'About Jay', href: '/about/' },
      { label: 'Our Businesses', href: '/businesses/' },
      { label: 'Jay Media', href: '/media/' },
      { label: 'JayCares', href: '/cares/' },
      { label: 'JayLinks Networks', href: '/links/' },
      { label: 'Contact', href: '/contact/' },
    ] satisfies NavItem[],
  },

  // --------------------------------------------------------------------------
  // 4. CENTRAL CONTACT DETAILS & SOCIAL LINKS
  // --------------------------------------------------------------------------
  contactInfo: {
    email: 'hello@jayecosystem.example',
    phoneDisplay: '+00 000 000 0000 (Placeholder)',
    phoneHref: 'tel:+000000000000',
    whatsappLabel: 'Chat on WhatsApp (Placeholder)',
    whatsappHref: 'https://wa.me/000000000000',
    location: 'Office address placeholder — update with final location.',
    hours: 'Monday – Friday · 09:00 – 17:30',
    socialLinks: [
      { label: 'Instagram', href: '#instagram-placeholder' },
      { label: 'LinkedIn', href: '#linkedin-placeholder' },
      { label: 'YouTube', href: '#youtube-placeholder' },
      { label: 'X / Twitter', href: '#x-placeholder' },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. SHARED BUSINESS DATA
  // --------------------------------------------------------------------------
  businesses: [
    {
      id: 'media',
      theme: 'media',
      index: '01',
      name: 'Jay Media',
      discipline: 'Photography · Film · Visual Direction',
      logoLabel: 'Jay Media · Logo placeholder',
      href: '/media/',
      oneLineDescription:
        'Editorial photography, live event coverage, and commercial film production crafted with visual discipline.',
      overviewDescription:
        'Visual storytelling, event coverage, studio portraits, and commercial video production tailored for brands, institutions, and cultural moments.',
      exploreLabel: 'Explore Jay Media',
      imageLabel: 'Event photo goes here',
      imageAlt: 'Jay Media production crew filming with a cinema camera in studio',
      imageSrc: '/images/media_studio_hero_1794858290701.jpg',
    },
    {
      id: 'cares',
      theme: 'cares',
      index: '02',
      name: 'JayCares',
      discipline: 'Community Outreach · Youth Workshops',
      logoLabel: 'JayCares · Logo placeholder',
      href: '/cares/',
      oneLineDescription:
        'A human-centred foundation supporting neighbourhood programmes, education drives, and local partnerships.',
      overviewDescription:
        'Grassroots outreach initiatives, school partnerships, and practical community workshops built around dignity, continuity, and local collaboration.',
      exploreLabel: 'Explore JayCares',
      imageLabel: 'Community outreach photo goes here',
      imageAlt: 'Volunteers organizing books and outreach kits for JayCares',
      imageSrc: '/images/cares_outreach_hero_1794858292658.jpg',
    },
    {
      id: 'links',
      theme: 'links',
      index: '03',
      name: 'JayLinks Networks',
      discipline: 'Managed Wi-Fi · Network Infrastructure',
      logoLabel: 'JayLinks Networks · Logo placeholder',
      href: '/links/',
      oneLineDescription:
        'Structured Wi-Fi, broadband installations, and dependable connectivity built for homes, offices, and venues.',
      overviewDescription:
        'Wireless network design, structured cabling, commercial access point deployments, and responsive technical support across local service zones.',
      exploreLabel: 'Explore JayLinks Networks',
      imageLabel: 'Network installation photo goes here',
      imageAlt: 'Modern workspace equipped with ceiling-mounted enterprise Wi-Fi by JayLinks Networks',
      imageSrc: '/images/links_network_hero_1794858291769.jpg',
    },
  ] satisfies BusinessSummary[],

  // --------------------------------------------------------------------------
  // 6. PAGE 1: HOME (/)
  // --------------------------------------------------------------------------
  homePage: {
    pageTitle: 'Home',
    metaDescription:
      'One Vision. Three Ventures. Explore Jay Media, JayCares, and JayLinks Networks under The Jay Ecosystem.',
    hero: {
      kicker: 'The Jay Ecosystem · Creative, Community & Connectivity',
      headlineLead: 'One Vision.',
      headlineAccent: 'Three Ventures.',
      intro:
        'An independent parent group uniting photography and film production, grassroots community outreach, and reliable wireless infrastructure under a single standard of execution.',
      primaryCta: {
        label: 'Explore Our Businesses',
        href: '/businesses/',
      },
      secondaryCta: {
        label: 'About Jay',
        href: '/about/',
      },
      scrollHint: 'Scroll to explore',
      imageLabel: 'Ecosystem overview photo goes here',
      imageAlt: 'Bright collaborative headquarters representing The Jay Ecosystem',
      imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
    },
    bentoSection: {
      index: '01',
      kicker: '01. Ecosystem Architecture',
      heading: 'Three distinct businesses, one shared standard',
      description:
        'Each division operates with its own creative or technical voice while sharing the parent group’s commitment to clarity, reliability, and long-term impact.',
      ethosTile: {
        kicker: 'Shared Ethos',
        statement:
          'Creativity without structure fades. Infrastructure without people lacks purpose.',
        subtext:
          'How our studio, foundation, and network teams reinforce one another across every project.',
        ctaLabel: 'Compare all ventures',
        ctaHref: '/businesses/',
      },
    },
    aboutStrip: {
      index: '02',
      kicker: '02. What Connects Us',
      heading: 'Built around thoughtful craft and practical local impact',
      description:
        'From documenting stories on stage with Jay Media, to equipping neighbourhoods through JayCares, to keeping workspaces online with JayLinks Networks—every venture solves real, everyday needs with care.',
      ctaLabel: 'Read About Jay',
      ctaHref: '/about/',
      imageAlt: 'Cross-venture team collaborating around a studio table',
      imageSrc: '/images/ecosystem_team_1794858290495.jpg',
    },
    projectsSection: {
      index: '03',
      kicker: '03. Selected Photography & Work',
      heading: 'A closer look across the ecosystem',
      description:
        'Representative photography and field moments spanning stage production, studio portraiture, community workshops, and structured network installations.',
      projects: [
        {
          index: '01',
          venture: 'Jay Media',
          discipline: 'Event Photography · Live Stage',
          title: 'Keynote & Conference Coverage',
          summary:
            'Multi-angle documentary photography capturing live speakers, architectural lighting, and audience atmosphere.',
          href: '/media/',
          imageAlt: 'Conference speaker under warm stage spotlight captured by Jay Media',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
        {
          index: '02',
          venture: 'JayCares',
          discipline: 'Community Outreach · Workshops',
          title: 'Youth Digital & Study Sessions',
          summary:
            'Guided neighbourhood workshops bringing mentors, laptops, and practical learning resources directly to local youth.',
          href: '/cares/',
          imageAlt: 'Mentors guiding young learners during a JayCares community workshop',
          imageSrc: '/images/cares_workshop_community_1794858292365.jpg',
        },
        {
          index: '03',
          venture: 'JayLinks Networks',
          discipline: 'Infrastructure · Structured Cabling',
          title: 'Enterprise Switch & Fiber Racks',
          summary:
            'Clean patch-panel engineering and fiber distribution built for predictable uptime in commercial environments.',
          href: '/links/',
          imageAlt: 'Structured network rack with blue ethernet cabling installed by JayLinks Networks',
          imageSrc: '/images/links_commercial_rack_1794858293232.jpg',
        },
        {
          index: '04',
          venture: 'Jay Media',
          discipline: 'Studio Direction · Portraits',
          title: 'Editorial Portrait Lighting',
          summary:
            'Controlled studio softbox environments tailored for executive portraits, brand campaigns, and creative monographs.',
          href: '/media/',
          imageAlt: 'Minimalist commercial studio portrait lighting setup at Jay Media',
          imageSrc: '/images/media_portrait_studio_1794858292604.jpg',
        },
      ] satisfies ShowcaseProject[],
    },
    contactCta: {
      kicker: '04. Start a Conversation',
      heading: 'Ready to work with one of our ventures?',
      description:
        'Reach the right team directly for media commissions, community partnerships, or new Wi-Fi installations.',
      buttonLabel: 'Contact The Jay Ecosystem',
      buttonHref: '/contact/',
    },
  },

  // --------------------------------------------------------------------------
  // 7. PAGE 2: ABOUT JAY (/about/)
  // --------------------------------------------------------------------------
  aboutPage: {
    pageTitle: 'About Jay',
    metaDescription:
      'Purpose, vision, mission, and values guiding The Jay Ecosystem.',
    hero: {
      kicker: 'About Jay',
      headline: 'The story and principles behind The Jay Ecosystem',
      intro:
        'An overview of the umbrella group’s origin, shared leadership standards, and how Jay Media, JayCares, and JayLinks Networks support one another.',
    },
    pillars: [
      {
        title: 'Purpose',
        body: 'To build dependable ventures in storytelling, community uplift, and network connectivity that serve everyday people and growing organizations with integrity.',
      },
      {
        title: 'Vision',
        body: 'A connected local ecosystem where creative expression, practical opportunity, and modern digital infrastructure reinforce each other.',
      },
      {
        title: 'Mission',
        body: 'To deliver focused, high-craft work inside each division—never diluting specialist quality while keeping operations grounded in human care.',
      },
    ],
    valuesSection: {
      kicker: 'Core Values',
      heading: 'How we work across every business',
      description:
        'Shared operating principles upheld by our photography, outreach, and engineering teams.',
      values: [
        {
          title: '01. Craft & Clarity',
          description:
            'Every frame, workshop, and network rack reflects deliberate planning and clean execution.',
        },
        {
          title: '02. Community Responsibility',
          description:
            'Growth only matters when surrounding neighbourhoods and young people grow alongside us.',
        },
        {
          title: '03. Dependable Execution',
          description:
            'Clear timelines, honest communication, and systems built to hold up under real-world demands.',
        },
        {
          title: '04. Long-Term Partnerships',
          description:
            'We measure relationships in years, supporting clients and community groups continuously.',
        },
      ],
    },
    teamSection: {
      kicker: 'Leadership & Team',
      heading: 'People behind the ventures',
      description:
        'Photographers, community coordinators, and network engineers working side by side across The Jay Ecosystem.',
      imageLabel: 'Team photo goes here',
      imageAlt: 'Team members collaborating around a studio table at The Jay Ecosystem',
      imageSrc: '/images/ecosystem_team_1794858290495.jpg',
    },
  },

  // --------------------------------------------------------------------------
  // 8. PAGE 3: OUR BUSINESSES (/businesses/)
  // --------------------------------------------------------------------------
  businessesPage: {
    pageTitle: 'Our Businesses',
    metaDescription:
      'Explore Jay Media, JayCares, and JayLinks Networks under The Jay Ecosystem.',
    hero: {
      kicker: 'Our Businesses',
      headline: 'Three focused ventures under one umbrella',
      intro:
        'Compare our three businesses below and step directly into each dedicated division page for full capabilities, galleries, and enquiries.',
    },
    comparisonHeading: {
      kicker: 'Ecosystem Directory',
      heading: 'Choose a venture to explore',
      description:
        'Each business maintains its own visual personality and specialist team.',
    },
    bottomCta: {
      kicker: 'Not Sure Where to Start?',
      heading: 'Send a general enquiry to the ecosystem desk',
      description:
        'Our central contact page routes your message directly to the right venture lead.',
      buttonLabel: 'Go to Contact',
      buttonHref: '/contact/',
    },
  },

  // --------------------------------------------------------------------------
  // 9. PAGE 4: JAY MEDIA (/media/)
  // --------------------------------------------------------------------------
  mediaPage: {
    pageTitle: 'Jay Media',
    metaDescription:
      'Jay Media photography, event coverage, and video production services.',
    hero: {
      kicker: 'Jay Media · Logo placeholder',
      headline: 'Photography and video services built with visual precision',
      intro:
        'Editorial event coverage, commercial portraiture, and documentary film production shaped by composition, light, and timing.',
      ctaLabel: 'Request a Quote',
      ctaHref: '/contact/?business=media',
      imageLabel: 'Featured camera or event photo goes here',
      imageAlt: 'Filmmaker and photographer operating cinema equipment in studio',
      imageSrc: '/images/media_studio_hero_1794858290701.jpg',
    },
    servicesSection: {
      kicker: 'Services',
      heading: 'What Jay Media delivers',
      description:
        'Specialist photography and video production from pre-production planning through final colour grade.',
      services: [
        {
          title: '01. Event Photography',
          description:
            'Documentary coverage for conferences, cultural gatherings, launches, and private milestones.',
        },
        {
          title: '02. Commercial & Portrait Shoots',
          description:
            'Controlled studio and on-location portrait sessions for founders, teams, and editorial features.',
        },
        {
          title: '03. Video Production & Editing',
          description:
            'Multi-camera filming, brand short films, event recaps, and rhythmic post-production.',
        },
        {
          title: '04. Visual Direction',
          description:
            'Cohesive moodboarding, location scouting, and art direction for multi-channel campaigns.',
        },
      ],
    },
    portfolioSection: {
      kicker: 'Photo & Event Portfolio',
      heading: 'Portfolio and event gallery',
      description:
        'Selected frames across stage coverage, studio lighting, documentary work, and brand commissions.',
      items: [
        {
          title: 'Keynote Stage Coverage',
          category: 'Events · Photography',
          description: 'Warm spotlight framing during an annual leadership forum.',
          imageLabel: 'Event photo goes here',
          imageAlt: 'Conference speaker and audience event photography',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
        {
          title: 'Studio Portrait Setup',
          category: 'Portraits · Studio',
          description: 'Clean key-light softbox geometry on textured grey backdrop.',
          imageLabel: 'Portrait photo goes here',
          imageAlt: 'Minimalist commercial studio portrait lighting setup',
          imageSrc: '/images/media_portrait_studio_1794858292604.jpg',
        },
        {
          title: 'Cinema Unit Production',
          category: 'Video · Production',
          description: 'Behind-the-scenes studio rig captured during commercial filming.',
          imageLabel: 'Production still goes here',
          imageAlt: 'Cinema camera rig filming inside production studio',
          imageSrc: '/images/media_studio_hero_1794858290701.jpg',
        },
        {
          title: 'Studio Team Documentary',
          category: 'Documentary · Story',
          description: 'Candid workplace storytelling in natural daylight.',
          imageLabel: 'Documentary photo goes here',
          imageAlt: 'Candid editorial workplace collaboration scene',
          imageSrc: '/images/ecosystem_team_1794858290495.jpg',
        },
        {
          title: 'Architectural Space Study',
          category: 'Commercial · Brand',
          description: 'Wide-angle daylight photography for modern commercial interiors.',
          imageLabel: 'Commercial photo goes here',
          imageAlt: 'Architectural interior commercial workspace photography',
          imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
        },
        {
          title: 'Auditorium Lighting Frame',
          category: 'Events · Lighting',
          description: 'Low-light live event capture preserving natural ambience.',
          imageLabel: 'Stage event photo goes here',
          imageAlt: 'Warm stage spotlight keynote presentation',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
      ] satisfies MediaProjectItem[],
    },
    selectedProjectsSection: {
      kicker: 'Selected Projects',
      heading: 'Highlighted commissions',
      description:
        'Focused case notes from recent photography and film productions.',
      projects: [
        {
          title: 'Annual Forum Visual Coverage',
          scope: 'Photography & Recap Film',
          summary:
            'Full-day documentary photography and highlight film turnaround covering keynote sessions and panel discussions.',
          imageLabel: 'Project showcase photo goes here',
          imageAlt: 'Conference auditorium stage coverage for selected project',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
        {
          title: 'Executive Studio Portrait Series',
          scope: 'Brand Visual Series',
          summary:
            'Consistent studio lighting and editorial framing across leadership portraits for web and print monographs.',
          imageLabel: 'Project showcase photo goes here',
          imageAlt: 'Studio portrait backdrop and lighting setup for brand series',
          imageSrc: '/images/media_portrait_studio_1794858292604.jpg',
        },
      ],
    },
    ctaBanner: {
      kicker: 'Start a Production Brief',
      heading: 'Planning an event or visual shoot?',
      description:
        'Share your dates, location, and deliverables to receive a tailored production quote.',
      buttonLabel: 'Request a Quote',
      buttonHref: '/contact/?business=media',
    },
  },

  // --------------------------------------------------------------------------
  // 10. PAGE 5: JAYCARES (/cares/)
  // --------------------------------------------------------------------------
  caresPage: {
    pageTitle: 'JayCares',
    metaDescription:
      'JayCares foundation overview, community outreach programmes, and ways to get involved.',
    hero: {
      kicker: 'JayCares · Logo placeholder',
      headline: 'Community outreach rooted in care and steady action',
      intro:
        'The social impact arm of The Jay Ecosystem—bringing neighbours, volunteers, and local schools together through practical programmes.',
      ctaLabel: 'Get Involved',
      ctaHref: '/contact/?business=cares',
      imageLabel: 'Outreach hero photo goes here',
      imageAlt: 'JayCares volunteers preparing community kits and books outdoors',
      imageSrc: '/images/cares_outreach_hero_1794858292658.jpg',
    },
    overviewSection: {
      kicker: 'Foundation Overview',
      heading: 'Practical support for local communities',
      description:
        'JayCares focuses on grassroots continuity—organizing hands-on neighbourhood drives, youth learning sessions, and community partnerships without unnecessary bureaucracy.',
    },
    programmesSection: {
      kicker: 'Causes & Programmes',
      heading: 'Core outreach areas',
      description:
        'Three foundational pillars guiding our community calendar throughout the year.',
      programmes: [
        {
          title: '01. Community Support Drives',
          description:
            'Seasonal book packs, essential supply kits, and coordinated neighbourhood distribution days.',
        },
        {
          title: '02. Youth & Skills Workshops',
          description:
            'Hands-on study clinics, digital literacy introductions, and small-group mentorship.',
        },
        {
          title: '03. Local School & Group Partnerships',
          description:
            'Ongoing collaboration with teachers, community centres, and volunteer organizers.',
        },
      ],
    },
    outreachGridSection: {
      kicker: 'Outreach Gallery',
      heading: 'Moments from the field',
      description:
        'Snapshots of volunteers, mentors, and community partners working together.',
      items: [
        {
          title: 'Neighbourhood Book & Kit Drive',
          category: 'Community Drive',
          description: 'Volunteers sorting reading materials and community packs outdoors.',
          imageLabel: 'Outreach photo goes here',
          imageAlt: 'Volunteers organizing books and supplies at outdoor outreach drive',
          imageSrc: '/images/cares_outreach_hero_1794858292658.jpg',
        },
        {
          title: 'Youth Digital Skills Clinic',
          category: 'Education · Skills',
          description: 'Mentors guiding students through practical laptop and study exercises.',
          imageLabel: 'Workshop photo goes here',
          imageAlt: 'Mentors guiding youth participants during a community workshop',
          imageSrc: '/images/cares_workshop_community_1794858292365.jpg',
        },
        {
          title: 'Volunteer Coordination Desk',
          category: 'Volunteers',
          description: 'Planning upcoming weekend outreach logistics with partner leads.',
          imageLabel: 'Volunteer photo goes here',
          imageAlt: 'Team members planning community outreach logistics together',
          imageSrc: '/images/ecosystem_team_1794858290495.jpg',
        },
        {
          title: 'Partner Gathering Space',
          category: 'Partnerships',
          description: 'Shared studio space hosting local organizers and educators.',
          imageLabel: 'Community event photo goes here',
          imageAlt: 'Partner community gathering inside shared studio space',
          imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
        },
      ] satisfies MediaProjectItem[],
    },
    volunteerSection: {
      kicker: 'Volunteer & Partner',
      heading: 'Work alongside JayCares',
      description:
        'Whether you have time to volunteer on outreach days or represent a school or local organization, we welcome collaborative partnerships.',
      waysToHelp: [
        {
          title: 'Community Volunteers',
          description:
            'Join weekend packing drives, event logistics, or youth workshop mentoring.',
        },
        {
          title: 'Organizational Partners',
          description:
            'Co-host workshops, share venue spaces, or coordinate community supply programmes.',
        },
      ],
      ctaLabel: 'Get Involved',
      ctaHref: '/contact/?business=cares',
    },
  },

  // --------------------------------------------------------------------------
  // 11. PAGE 6: JAYLINKS NETWORKS (/links/)
  // --------------------------------------------------------------------------
  linksPage: {
    pageTitle: 'JayLinks Networks',
    metaDescription:
      'JayLinks Networks Wi-Fi, connectivity services, service areas, and technical support.',
    hero: {
      kicker: 'JayLinks Networks · Logo placeholder',
      headline: 'Clear, dependable Wi-Fi and connectivity services',
      intro:
        'Structured wireless design, broadband installations, and responsive technical support for homes, growing offices, and public venues.',
      ctaLabel: 'Request a Connection',
      ctaHref: '/contact/?business=links',
      imageLabel: 'Network hardware or setup photo goes here',
      imageAlt: 'Ceiling-mounted enterprise Wi-Fi access point in a bright modern workspace',
      imageSrc: '/images/links_network_hero_1794858291769.jpg',
    },
    servicesSection: {
      kicker: 'Network Services',
      heading: 'Connectivity built for everyday reliability',
      description:
        'End-to-end wireless planning, physical installation, and ongoing network care.',
      services: [
        {
          title: '01. Home & Residential Wi-Fi',
          description:
            'Whole-home wireless coverage eliminating dead zones across multi-room residences.',
        },
        {
          title: '02. Office & Commercial Networks',
          description:
            'Segmented business Wi-Fi, structured ethernet drops, and reliable multi-user throughput.',
        },
        {
          title: '03. Site Surveys & Installations',
          description:
            'RF signal mapping, neat ceiling/wall mounting, and tidy rack termination.',
        },
        {
          title: '04. Ongoing Maintenance & Support',
          description:
            'Proactive firmware updates, troubleshooting, and direct technician assistance.',
        },
      ],
    },
    serviceAreasSection: {
      kicker: 'Service Areas',
      heading: 'Where JayLinks Networks operates',
      description:
        'Coverage zones structured for rapid site surveys and dependable field response.',
      areas: [
        {
          name: 'Central Business District',
          detail: 'Commercial offices, coworking studios, and retail premises.',
        },
        {
          name: 'Residential Neighbourhoods',
          detail: 'Single-family homes, apartment blocks, and multi-tenant residences.',
        },
        {
          name: 'Community & Learning Hubs',
          detail: 'Schools, training halls, and shared public gathering venues.',
        },
        {
          name: 'Custom Site Deployments',
          detail: 'Expanding coverage zones available upon technical site assessment.',
        },
      ],
    },
    projectsGridSection: {
      kicker: 'Installations & Projects',
      heading: 'Field deployments and setups',
      description:
        'Clean hardware installations engineered for stability and uncluttered interiors.',
      items: [
        {
          title: 'Structured Fiber & Patch Rack',
          category: 'Commercial Wi-Fi',
          description: 'Labelled Cat6A distribution and fiber uplink switching.',
          imageLabel: 'Installation photo goes here',
          imageAlt: 'Structured network rack with blue patch cabling and fiber switch',
          imageSrc: '/images/links_commercial_rack_1794858293232.jpg',
        },
        {
          title: 'Ceiling Access Point Grid',
          category: 'Hardware Deployment',
          description: 'Low-profile wireless access points aligned cleanly across office ceilings.',
          imageLabel: 'Equipment photo goes here',
          imageAlt: 'Wireless access point mounted cleanly on office ceiling grid',
          imageSrc: '/images/links_network_hero_1794858291769.jpg',
        },
        {
          title: 'Open Studio Venue Coverage',
          category: 'Venue Coverage',
          description: 'High-density wireless connectivity across multi-level studio floors.',
          imageLabel: 'Site setup photo goes here',
          imageAlt: 'Open collaborative workspace with high-speed Wi-Fi coverage',
          imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
        },
      ] satisfies MediaProjectItem[],
    },
    supportSection: {
      kicker: 'Support Information',
      heading: 'Technical assistance and connection enquiries',
      description:
        'Clear support hours and straightforward onboarding for new residential or commercial connections.',
      supportItems: [
        {
          label: 'Support Hours',
          value: 'Monday – Saturday · Field & remote assistance hours placeholder.',
        },
        {
          label: 'Technical Desk',
          value: 'support@jayecosystem.example (Placeholder)',
        },
        {
          label: 'New Installations',
          value: 'Site assessment arranged promptly after your connection request.',
        },
      ],
      ctaLabel: 'Request a Connection',
      ctaHref: '/contact/?business=links',
    },
  },

  // --------------------------------------------------------------------------
  // 12. PAGE 7: CONTACT (/contact/)
  // --------------------------------------------------------------------------
  contactPage: {
    pageTitle: 'Contact',
    metaDescription:
      'Contact The Jay Ecosystem, Jay Media, JayCares, or JayLinks Networks.',
    hero: {
      kicker: 'Contact',
      headline: 'Reach the right team in one place',
      intro:
        'Send an enquiry for Jay Media, JayCares, JayLinks Networks, or general ecosystem partnerships.',
    },
    detailsHeading: 'Direct Contact Channels',
    formHeading: 'Send an Enquiry',
    formDescription:
      'Complete the form below and choose which venture your message relates to.',
    form: {
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+00 000 000 0000',
      businessLabel: 'Which business is your enquiry for?',
      businessOptions: [
        { value: 'ecosystem', label: 'The Jay Ecosystem (General Enquiry)' },
        { value: 'media', label: 'Jay Media — Photography & Video' },
        { value: 'cares', label: 'JayCares — Community Outreach' },
        { value: 'links', label: 'JayLinks Networks — Wi-Fi & Connectivity' },
      ],
      messageLabel: 'Message',
      messagePlaceholder:
        'Tell us briefly about your project, partnership idea, or connection request.',
      submitLabel: 'Send Enquiry',
      successTitle: 'Enquiry received',
      successMessage:
        'Thank you for reaching out. Your message has been validated on the front end — connect a delivery handler whenever ready for live submissions.',
      resetLabel: 'Send another enquiry',
    },
  },
} as const;
