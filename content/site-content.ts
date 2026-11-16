// ============================================================================
// THE JAY ECOSYSTEM — SINGLE CENTRALIZED CONTENT FILE
// Edit all page text, navigation labels, image captions, and contact links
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
  name: string;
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

export const siteContent = {
  // --------------------------------------------------------------------------
  // 1. GLOBAL BRAND & LOGO PLACEHOLDERS
  // --------------------------------------------------------------------------
  brand: {
    name: 'The Jay Ecosystem',
    logoPlaceholderLabel: 'Logo placeholder',
    tagline: 'One Vision. Three Ventures.',
    metaDescription:
      'Corporate website foundation for The Jay Ecosystem, uniting Jay Media, JayCares, and JayLinks Networks.',
    copyright: '© 2026 The Jay Ecosystem. All rights reserved.',
  },

  // --------------------------------------------------------------------------
  // 2. NAVIGATION & FOOTER LINKS (7 PAGES)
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
      description: 'Overview of all three ventures under The Jay Ecosystem.',
    },
    businessLinks: [
      {
        label: 'Jay Media',
        href: '/media/',
        description: 'Photography and video services.',
      },
      {
        label: 'JayCares',
        href: '/cares/',
        description: 'Community outreach foundation.',
      },
      {
        label: 'JayLinks Networks',
        href: '/links/',
        description: 'Wi-Fi and connectivity services.',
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
  // 3. CENTRAL CONTACT DETAILS & SOCIAL LINKS
  // --------------------------------------------------------------------------
  contactInfo: {
    email: 'hello@jayecosystem.example',
    phoneDisplay: '+00 000 000 0000 (Placeholder)',
    phoneHref: 'tel:+000000000000',
    whatsappLabel: 'Chat on WhatsApp (Placeholder)',
    whatsappHref: 'https://wa.me/000000000000',
    location: 'Office address placeholder, replace with final text.',
    hours: 'Monday – Friday · Office hours placeholder',
    socialLinks: [
      { label: 'Instagram', href: '#instagram-placeholder' },
      { label: 'LinkedIn', href: '#linkedin-placeholder' },
      { label: 'YouTube', href: '#youtube-placeholder' },
      { label: 'X / Twitter', href: '#x-placeholder' },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. SHARED BUSINESS CARDS DATA
  // --------------------------------------------------------------------------
  businesses: [
    {
      id: 'media',
      theme: 'media',
      name: 'Jay Media',
      logoLabel: 'Jay Media · Logo placeholder',
      href: '/media/',
      oneLineDescription:
        'Photography and video production services. Placeholder, replace with final text.',
      overviewDescription:
        'Visual storytelling, event coverage, portraits, and commercial video production. Placeholder, replace with final text describing Jay Media services and approach.',
      exploreLabel: 'Explore Jay Media',
      imageLabel: 'Event photo goes here',
      imageAlt: 'Event stage photography representing Jay Media services',
      imageSrc: '/images/media_event_stage_1794858291124.jpg',
    },
    {
      id: 'cares',
      theme: 'cares',
      name: 'JayCares',
      logoLabel: 'JayCares · Logo placeholder',
      href: '/cares/',
      oneLineDescription:
        'A foundation dedicated to community outreach. Placeholder, replace with final text.',
      overviewDescription:
        'Grassroots outreach initiatives, local partnerships, and community support programmes. Placeholder, replace with final text describing JayCares mission.',
      exploreLabel: 'Explore JayCares',
      imageLabel: 'Community outreach photo goes here',
      imageAlt: 'Volunteers organizing books and outreach kits for JayCares',
      imageSrc: '/images/cares_outreach_hero_1794858292658.jpg',
    },
    {
      id: 'links',
      theme: 'links',
      name: 'JayLinks Networks',
      logoLabel: 'JayLinks Networks · Logo placeholder',
      href: '/links/',
      oneLineDescription:
        'Reliable Wi-Fi and connectivity services. Placeholder, replace with final text.',
      overviewDescription:
        'Wireless network design, broadband installations, and local connectivity support. Placeholder, replace with final text describing JayLinks Networks.',
      exploreLabel: 'Explore JayLinks Networks',
      imageLabel: 'Network installation photo goes here',
      imageAlt: 'Modern workspace equipped with ceiling-mounted enterprise Wi-Fi by JayLinks Networks',
      imageSrc: '/images/links_network_hero_1794858291769.jpg',
    },
  ] satisfies BusinessSummary[],

  // --------------------------------------------------------------------------
  // 5. PAGE 1: HOME (/)
  // --------------------------------------------------------------------------
  homePage: {
    pageTitle: 'Home',
    metaDescription:
      'One Vision. Three Ventures. Explore Jay Media, JayCares, and JayLinks Networks under The Jay Ecosystem.',
    hero: {
      kicker: 'The Jay Ecosystem',
      headline: 'One Vision. Three Ventures.',
      intro:
        'Placeholder, replace with final text. A brief introductory paragraph introducing The Jay Ecosystem and how its three independent businesses serve creative, community, and connectivity needs.',
      primaryCta: {
        label: 'Explore Our Businesses',
        href: '/businesses/',
      },
      secondaryCta: {
        label: 'Contact Us',
        href: '/contact/',
      },
      imageLabel: 'Ecosystem overview photo goes here',
      imageAlt: 'Bright collaborative headquarters representing The Jay Ecosystem',
      imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
    },
    businessesSection: {
      kicker: 'Our Ventures',
      heading: 'Three distinct businesses, one shared standard',
      description:
        'Placeholder, replace with final text. Introduce how each venture operates in its own field while belonging to The Jay Ecosystem.',
    },
    aboutStrip: {
      kicker: 'What Connects Us',
      heading: 'Built around shared values and practical impact',
      description:
        'Placeholder, replace with final text. Short explanation of the common purpose, standards, and leadership philosophy that connect Jay Media, JayCares, and JayLinks Networks.',
      ctaLabel: 'Read About Jay',
      ctaHref: '/about/',
    },
    highlightsSection: {
      kicker: 'Selected Highlights',
      heading: 'Recent focus across the ecosystem',
      description:
        'Placeholder, replace with final text. Overview of representative work across our three ventures.',
      groups: [
        {
          venture: 'Jay Media',
          href: '/media/',
          title: 'Media work highlight',
          summary:
            'Placeholder, replace with final text describing a featured photography or video project.',
          items: [
            'Project title placeholder 01',
            'Project title placeholder 02',
            'Project title placeholder 03',
          ],
        },
        {
          venture: 'JayCares',
          href: '/cares/',
          title: 'Community initiative highlight',
          summary:
            'Placeholder, replace with final text describing a featured community outreach initiative.',
          items: [
            'Programme title placeholder 01',
            'Programme title placeholder 02',
            'Programme title placeholder 03',
          ],
        },
        {
          venture: 'JayLinks Networks',
          href: '/links/',
          title: 'Network project highlight',
          summary:
            'Placeholder, replace with final text describing a featured Wi-Fi or connectivity installation.',
          items: [
            'Deployment title placeholder 01',
            'Deployment title placeholder 02',
            'Deployment title placeholder 03',
          ],
        },
      ],
    },
    contactCta: {
      kicker: 'Get in Touch',
      heading: 'Ready to connect with one of our ventures?',
      description:
        'Placeholder, replace with final text. Invite visitors to reach out for media enquiries, community partnerships, or connectivity requests.',
      buttonLabel: 'Contact The Jay Ecosystem',
      buttonHref: '/contact/',
    },
  },

  // --------------------------------------------------------------------------
  // 6. PAGE 2: ABOUT JAY (/about/)
  // --------------------------------------------------------------------------
  aboutPage: {
    pageTitle: 'About Jay',
    metaDescription:
      'Purpose, vision, mission, and values guiding The Jay Ecosystem.',
    hero: {
      kicker: 'About Jay',
      headline: 'The story and principles behind The Jay Ecosystem',
      intro:
        'Placeholder, replace with final text. Introduce the origin of the umbrella brand and how its three ventures work together.',
    },
    pillars: [
      {
        title: 'Purpose',
        body: 'Placeholder, replace with final text. State why The Jay Ecosystem exists and the long-term role it aims to play across media, community outreach, and connectivity.',
      },
      {
        title: 'Vision',
        body: 'Placeholder, replace with final text. Describe the future The Jay Ecosystem is working toward across every venture.',
      },
      {
        title: 'Mission',
        body: 'Placeholder, replace with final text. Explain how the ecosystem delivers practical, reliable work day to day.',
      },
    ],
    valuesSection: {
      kicker: 'Core Values',
      heading: 'How we work across every business',
      description:
        'Placeholder, replace with final text summarizing the standards shared by Jay Media, JayCares, and JayLinks Networks.',
      values: [
        {
          title: '01. Craft & Clarity',
          description:
            'Placeholder, replace with final text describing attention to detail and straightforward communication.',
        },
        {
          title: '02. Community Responsibility',
          description:
            'Placeholder, replace with final text describing commitment to people and local neighbourhoods.',
        },
        {
          title: '03. Dependable Execution',
          description:
            'Placeholder, replace with final text describing consistency, reliability, and accountability.',
        },
        {
          title: '04. Long-Term Partnerships',
          description:
            'Placeholder, replace with final text describing collaborative relationships with clients and partners.',
        },
      ],
    },
    teamSection: {
      kicker: 'Leadership & Team',
      heading: 'People behind the ventures',
      description:
        'Placeholder, replace with final text. Optional introduction to the founder, leadership team, or cross-venture collaborators.',
      imageLabel: 'Team photo goes here',
      imageAlt: 'Team members collaborating around a studio table at The Jay Ecosystem',
      imageSrc: '/images/ecosystem_team_1794858290495.jpg',
    },
  },

  // --------------------------------------------------------------------------
  // 7. PAGE 3: OUR BUSINESSES (/businesses/)
  // --------------------------------------------------------------------------
  businessesPage: {
    pageTitle: 'Our Businesses',
    metaDescription:
      'Explore Jay Media, JayCares, and JayLinks Networks under The Jay Ecosystem.',
    hero: {
      kicker: 'Our Businesses',
      headline: 'Three focused ventures under one umbrella',
      intro:
        'Placeholder, replace with final text. Compare our three businesses and visit each dedicated page for services, programmes, and project details.',
    },
    comparisonHeading: {
      kicker: 'Ecosystem Directory',
      heading: 'Choose a venture to explore',
      description:
        'Placeholder, replace with final text. Each business has its own dedicated page and direct enquiry option.',
    },
    bottomCta: {
      kicker: 'Not Sure Where to Start?',
      heading: 'Send a general enquiry to the ecosystem desk',
      description:
        'Placeholder, replace with final text. Our central contact page routes your enquiry to the right team.',
      buttonLabel: 'Go to Contact',
      buttonHref: '/contact/',
    },
  },

  // --------------------------------------------------------------------------
  // 8. PAGE 4: JAY MEDIA (/media/)
  // --------------------------------------------------------------------------
  mediaPage: {
    pageTitle: 'Jay Media',
    metaDescription:
      'Jay Media photography, event coverage, and video production services.',
    hero: {
      kicker: 'Jay Media · Logo placeholder',
      headline: 'Photography and video services built with visual precision',
      intro:
        'Placeholder, replace with final text. Present Jay Media’s focus on event coverage, portraits, brand visuals, and video production.',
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
        'Placeholder, replace with final text outlining photography and video production capabilities.',
      services: [
        {
          title: '01. Event Photography',
          description:
            'Placeholder, replace with final text describing corporate, cultural, and private event photography.',
        },
        {
          title: '02. Commercial & Portrait Shoots',
          description:
            'Placeholder, replace with final text describing studio and on-location portrait and product sessions.',
        },
        {
          title: '03. Video Production & Editing',
          description:
            'Placeholder, replace with final text describing filming, documentary coverage, and post-production.',
        },
        {
          title: '04. Visual Direction',
          description:
            'Placeholder, replace with final text describing creative planning and campaign storytelling.',
        },
      ],
    },
    portfolioSection: {
      kicker: 'Photo & Event Portfolio',
      heading: 'Portfolio and event gallery',
      description:
        'Placeholder, replace with final text. Replace the neutral placeholder frames below with final photography.',
      items: [
        {
          title: 'Event coverage placeholder 01',
          category: 'Events · Photography',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Event photo goes here',
          imageAlt: 'Conference speaker and audience event photography',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
        {
          title: 'Portrait session placeholder 02',
          category: 'Portraits · Studio',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Portrait photo goes here',
          imageAlt: 'Minimalist commercial studio portrait lighting setup',
          imageSrc: '/images/media_portrait_studio_1794858292604.jpg',
        },
        {
          title: 'Video shoot placeholder 03',
          category: 'Video · Production',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Production still goes here',
          imageAlt: 'Cinema camera rig filming inside production studio',
          imageSrc: '/images/media_studio_hero_1794858290701.jpg',
        },
        {
          title: 'Documentary frame placeholder 04',
          category: 'Documentary · Story',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Documentary photo goes here',
          imageAlt: 'Candid editorial workplace collaboration scene',
          imageSrc: '/images/ecosystem_team_1794858290495.jpg',
        },
        {
          title: 'Commercial campaign placeholder 05',
          category: 'Commercial · Brand',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Commercial photo goes here',
          imageAlt: 'Architectural interior commercial workspace photography',
          imageSrc: '/images/ecosystem_hero_1794858289015.jpg',
        },
        {
          title: 'Live stage placeholder 06',
          category: 'Events · Lighting',
          description: 'Placeholder, replace with final text.',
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
        'Placeholder, replace with final text summarizing selected production briefs and deliverables.',
      projects: [
        {
          title: 'Selected project title placeholder 01',
          scope: 'Photography & Recap Film',
          summary:
            'Placeholder, replace with final text describing the project brief, creative approach, and final deliverables.',
          imageLabel: 'Project showcase photo goes here',
          imageAlt: 'Conference auditorium stage coverage for selected project',
          imageSrc: '/images/media_event_stage_1794858291124.jpg',
        },
        {
          title: 'Selected project title placeholder 02',
          scope: 'Brand Visual Series',
          summary:
            'Placeholder, replace with final text describing the project brief, creative approach, and final deliverables.',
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
        'Placeholder, replace with final text inviting prospective clients to request a tailored quote.',
      buttonLabel: 'Request a Quote',
      buttonHref: '/contact/?business=media',
    },
  },

  // --------------------------------------------------------------------------
  // 9. PAGE 5: JAYCARES (/cares/)
  // --------------------------------------------------------------------------
  caresPage: {
    pageTitle: 'JayCares',
    metaDescription:
      'JayCares foundation overview, community outreach programmes, and ways to get involved.',
    hero: {
      kicker: 'JayCares · Logo placeholder',
      headline: 'Community outreach rooted in care and steady action',
      intro:
        'Placeholder, replace with final text. Introduce the JayCares foundation, its local focus, and how communities and partners collaborate.',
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
        'Placeholder, replace with final text explaining how JayCares operates as the social impact and community outreach arm of The Jay Ecosystem.',
    },
    programmesSection: {
      kicker: 'Causes & Programmes',
      heading: 'Core outreach areas',
      description:
        'Placeholder, replace with final text detailing the foundation’s primary programme pillars.',
      programmes: [
        {
          title: '01. Community Support Drives',
          description:
            'Placeholder, replace with final text describing neighbourhood outreach initiatives and essential support activities.',
        },
        {
          title: '02. Youth & Skills Workshops',
          description:
            'Placeholder, replace with final text describing learning sessions, mentorship, and practical training.',
        },
        {
          title: '03. Local School & Group Partnerships',
          description:
            'Placeholder, replace with final text describing ongoing collaboration with community organizations.',
        },
      ],
    },
    outreachGridSection: {
      kicker: 'Outreach Gallery',
      heading: 'Moments from the field',
      description:
        'Placeholder, replace with final text. Replace neutral placeholders with verified community outreach photographs.',
      items: [
        {
          title: 'Outreach activity placeholder 01',
          category: 'Community Drive',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Outreach photo goes here',
          imageAlt: 'Volunteers organizing books and supplies at outdoor outreach drive',
          imageSrc: '/images/cares_outreach_hero_1794858292658.jpg',
        },
        {
          title: 'Workshop session placeholder 02',
          category: 'Education · Skills',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Workshop photo goes here',
          imageAlt: 'Mentors guiding youth participants during a community workshop',
          imageSrc: '/images/cares_workshop_community_1794858292365.jpg',
        },
        {
          title: 'Volunteer team placeholder 03',
          category: 'Volunteers',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Volunteer photo goes here',
          imageAlt: 'Team members planning community outreach logistics together',
          imageSrc: '/images/ecosystem_team_1794858290495.jpg',
        },
        {
          title: 'Partner event placeholder 04',
          category: 'Partnerships',
          description: 'Placeholder, replace with final text.',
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
        'Placeholder, replace with final text describing how individuals, community groups, and organizations can volunteer time or collaborate on outreach programmes.',
      waysToHelp: [
        {
          title: 'Community Volunteers',
          description:
            'Placeholder, replace with final text on how volunteers participate in scheduled outreach days.',
        },
        {
          title: 'Organizational Partners',
          description:
            'Placeholder, replace with final text on how schools, local groups, and businesses partner with JayCares.',
        },
      ],
      ctaLabel: 'Get Involved',
      ctaHref: '/contact/?business=cares',
    },
  },

  // --------------------------------------------------------------------------
  // 10. PAGE 6: JAYLINKS NETWORKS (/links/)
  // --------------------------------------------------------------------------
  linksPage: {
    pageTitle: 'JayLinks Networks',
    metaDescription:
      'JayLinks Networks Wi-Fi, connectivity services, service areas, and technical support.',
    hero: {
      kicker: 'JayLinks Networks · Logo placeholder',
      headline: 'Clear, dependable Wi-Fi and connectivity services',
      intro:
        'Placeholder, replace with final text. Present JayLinks Networks as a practical, reliable wireless connectivity provider for homes, businesses, and venues.',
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
        'Placeholder, replace with final text outlining core Wi-Fi and network offerings.',
      services: [
        {
          title: '01. Home & Residential Wi-Fi',
          description:
            'Placeholder, replace with final text describing household broadband and indoor wireless coverage.',
        },
        {
          title: '02. Office & Commercial Networks',
          description:
            'Placeholder, replace with final text describing structured business Wi-Fi and local network setups.',
        },
        {
          title: '03. Site Surveys & Installations',
          description:
            'Placeholder, replace with final text describing signal planning, hardware mounting, and commissioning.',
        },
        {
          title: '04. Ongoing Maintenance & Support',
          description:
            'Placeholder, replace with final text describing monitoring, troubleshooting, and field support.',
        },
      ],
    },
    serviceAreasSection: {
      kicker: 'Service Areas',
      heading: 'Where JayLinks Networks operates',
      description:
        'Placeholder, replace with final text listing neighbourhoods, zones, or commercial districts covered.',
      areas: [
        {
          name: 'Coverage Zone Placeholder 01',
          detail: 'Placeholder, replace with final text describing residential and business coverage.',
        },
        {
          name: 'Coverage Zone Placeholder 02',
          detail: 'Placeholder, replace with final text describing residential and business coverage.',
        },
        {
          name: 'Coverage Zone Placeholder 03',
          detail: 'Placeholder, replace with final text describing commercial or campus coverage.',
        },
        {
          name: 'Expansion Area Placeholder 04',
          detail: 'Placeholder, replace with final text describing upcoming or on-request installations.',
        },
      ],
    },
    projectsGridSection: {
      kicker: 'Installations & Projects',
      heading: 'Field deployments and setups',
      description:
        'Placeholder, replace with final text. Replace placeholder boxes with real installation and equipment photographs.',
      items: [
        {
          title: 'Installation project placeholder 01',
          category: 'Commercial Wi-Fi',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Installation photo goes here',
          imageAlt: 'Structured network rack with blue patch cabling and fiber switch',
          imageSrc: '/images/links_commercial_rack_1794858293232.jpg',
        },
        {
          title: 'Access point setup placeholder 02',
          category: 'Hardware Deployment',
          description: 'Placeholder, replace with final text.',
          imageLabel: 'Equipment photo goes here',
          imageAlt: 'Wireless access point mounted cleanly on office ceiling grid',
          imageSrc: '/images/links_network_hero_1794858291769.jpg',
        },
        {
          title: 'Community hub Wi-Fi placeholder 03',
          category: 'Venue Coverage',
          description: 'Placeholder, replace with final text.',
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
        'Placeholder, replace with final text detailing support hours, response channels, and how existing or prospective customers can get help.',
      supportItems: [
        {
          label: 'Support Hours',
          value: 'Placeholder, replace with final support schedule.',
        },
        {
          label: 'Technical Desk',
          value: 'support@jayecosystem.example (Placeholder)',
        },
        {
          label: 'New Installations',
          value: 'Site assessment arranged after connection request.',
        },
      ],
      ctaLabel: 'Request a Connection',
      ctaHref: '/contact/?business=links',
    },
  },

  // --------------------------------------------------------------------------
  // 11. PAGE 7: CONTACT (/contact/)
  // --------------------------------------------------------------------------
  contactPage: {
    pageTitle: 'Contact',
    metaDescription:
      'Contact The Jay Ecosystem, Jay Media, JayCares, or JayLinks Networks.',
    hero: {
      kicker: 'Contact',
      headline: 'Reach the right team in one place',
      intro:
        'Placeholder, replace with final text. Send an enquiry for Jay Media, JayCares, JayLinks Networks, or general ecosystem partnerships.',
    },
    detailsHeading: 'Direct Contact Channels',
    formHeading: 'Send an Enquiry',
    formDescription:
      'Placeholder, replace with final text. Complete the form below and select the business your enquiry relates to.',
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
      successTitle: 'Enquiry received (placeholder confirmation)',
      successMessage:
        'Thank you for reaching out. This static foundation validates your form on the front end — connect an email or form handler later to deliver messages.',
      resetLabel: 'Send another enquiry',
    },
  },
} as const;
