export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  detail: string;
}

export interface CompetencyGroup {
  id: string;
  title: string;
  items: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  date: string;
  distinction: string;
  proofUrl: string;
  proofLabel: string;
}

export type ProjectCategory =
  | 'All Works'
  | 'Campaigns & Outreach'
  | 'Case Studies & Strategy'
  | 'Video & Copywriting';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All Works'>;
  context: string;
  summary: string;
  outcomes: string[];
  image?: string;
  aspectClass: string;
  externalUrl: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  ctaLabel: string;
}

export const PROFILE = {
  name: 'Shajnin Nishat Shimmi',
  shortName: 'Shajnin Shimmi',
  headline: 'Community engagement, program coordination, and creative storytelling.',
  subRoles: ['Community Engagement', 'Program Coordination', 'Stakeholder Communication'],
  portfolioRoles: ['Presenter', 'Content Creator', 'Community Engagement'],
  bio: 'Marketing graduate with experience in community engagement, stakeholder communication, partnership coordination, and campaign execution. Skilled in outreach, audience engagement, program support, research, documentation, and cross-functional coordination. Interested in contributing to youth development, community welfare, and inclusive social support initiatives.',
  location: 'Azimpur, Dhaka - 1205',
  phone: '01825458397',
  email: 'nshimmi32@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shajnin-nishat-shimmi',
  legacyPortfolioUrl: 'https://shimmi.netlify.app/',
  selfIntroVideoUrl: 'https://drive.google.com/file/d/15re6DFG9x0L2vVNciLWAV5SPicObOCZV/view',
  cvDownloadUrl: '/Shajnin_Nishat_Shimmi_CV.pdf',
  portraitUrl: '/images/shimmi_portrait.jpg',
};

export const IMPACT_METRICS = [
  {
    value: '120K+',
    label: 'Campaign Views Generated',
    detail: '53K, 49K, and 18K views across 3 Facebook influencer campaigns',
  },
  {
    value: '350+',
    label: 'Influencers Researched',
    detail: '20+ outreach activities and 5 collaborators onboarded at Chardike',
  },
  {
    value: '40+',
    label: 'Client Projects Managed',
    detail: 'Communication, requirements, and research presentations at Softvence Delta',
  },
  {
    value: '24K',
    label: 'Audience Reach & Followers',
    detail: '2.4K campaign views and 35+ targeted responses in Facebook segmentation',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'myro',
    role: 'Marketing and Business Development Executive',
    organization: 'MYRO (E-commerce Footwear Brand)',
    period: 'Sep 2026 – Nov 2026',
    highlights: [
      'Executed 3 Facebook influencer campaigns, generating 53K, 49K, and 18K views.',
      'Coordinated influencer collaborations, including outreach, product dispatch, returns, and payment requisitions.',
      'Collected UGC and created shareable content to support brand credibility and engagement.',
    ],
  },
  {
    id: 'chardike',
    role: 'Content Creator Executive',
    organization: 'Chardike',
    period: 'Jan 2026 – Jun 2026',
    highlights: [
      'Created Bangla and English content and coordinated customer and influencer communication.',
      'Researched 350+ influencers, conducted 20+ outreach activities, and onboarded 5 collaborators.',
      'Coordinated 3 full-day shoots and collaborated with internal teams on campaign execution.',
    ],
  },
  {
    id: 'softvence',
    role: 'Presentation Designer & Client Support',
    organization: 'Softvence Delta',
    period: 'Jan 2025 – Dec 2025',
    highlights: [
      'Managed client communication, project requirements, and follow-ups across 40+ projects.',
      'Developed research-based presentations and organized information into clear communication materials.',
      'Coordinated with internal teams to ensure timely project delivery and client satisfaction.',
    ],
  },
  {
    id: 'farhanas-brainstation',
    role: 'Project Associate – Communication & Partnership',
    organization: "Farhana's Brainstation",
    period: 'Jan 2024 – Jul 2024',
    highlights: [
      'Coordinated communication with university partners and external stakeholders.',
      'Supported partnership activities, promotional initiatives, and project implementation.',
      'Assisted in developing proposals, coordinating activities, and maintaining stakeholder relationships.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uap',
    institution: 'University Of Asia Pacific',
    credential: 'BBA in Marketing',
    period: '2019 – 2024',
    detail: 'Graduated from BBA in Marketing in December 2024.',
  },
  {
    id: 'dcc',
    institution: 'Dhaka City College',
    credential: 'Business Studies',
    period: 'Completed 2018',
    detail: 'Higher Secondary School Certificate in Business Studies.',
  },
  {
    id: 'vnsc',
    institution: 'Viqarunnisa Noon School and College',
    credential: 'Secondary School Education',
    period: 'Completed 2016',
    detail: 'Foundational academic studies completed in 2016.',
  },
];

export const COMPETENCY_GROUPS: CompetencyGroup[] = [
  {
    id: 'community',
    title: '01. Community & Stakeholder Engagement',
    items: [
      'Community Engagement & Outreach',
      'Stakeholder Communication',
      'Partnership Development',
      'Youth Engagement & Mobilization',
    ],
  },
  {
    id: 'coordination',
    title: '02. Program & Client Coordination',
    items: [
      'Program & Event Coordination',
      'Volunteer & Participant Coordination',
      'Client & Beneficiary Communication',
      'Documentation & Reporting',
    ],
  },
  {
    id: 'campaigns',
    title: '03. Campaigns, Research & Content',
    items: [
      'Campaign Planning & Execution',
      'Research & Information Gathering',
      'Digital Communication & Content Creation',
      'Problem-Solving & Team Collaboration',
    ],
  },
];

export const TOOLS_AND_PLATFORMS = [
  'Canva',
  'Meta Business Suite',
  'Meta Ads Library',
  'Facebook',
  'YouTube',
  'LinkedIn',
];

export const LANGUAGES = [
  { language: 'Bangla', proficiency: 'Native' },
  { language: 'English', proficiency: 'Professional Working Proficiency' },
];

export const HOBBIES_AND_INTERESTS = [
  'Content Writing',
  'Public Speaking',
  'Webinar Hosting',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'climate-change-creator',
    title: 'Climate Heroes & 1 Million Tree Plantation',
    category: 'Campaigns & Outreach',
    context: "World Earth Day 2024 · Farhana's Brainstation · SDG 13",
    summary:
      'Scripted, presented, and published a bilingual climate-awareness video campaign calling for collective community tree plantation and climate adaptation action.',
    outcomes: [
      'Centered on World Earth Day 2024 & SDG 13 collective action',
      'Bilingual Bangla-English community storytelling and call-to-action',
    ],
    image: '/images/project_climate.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl:
      'https://www.linkedin.com/posts/farhanasbrainstation_climate-1abrmillionabrtreeabrplantation-climateheroes-activity-7188180760661573633-8yAr/?utm_source=share&utm_medium=member_desktop',
    ctaLabel: 'View Campaign Post',
  },
  {
    id: 'green-bangladesh-newsletter',
    title: 'Campaign Green Bangladesh, Clean Bangladesh',
    category: 'Campaigns & Outreach',
    context: 'Community Newsletter · SDG 15: Life on Land',
    summary:
      'Documented and produced a visual newsletter spotlighting youth mobilization, sapling distribution, campus clean-up drives, and environmental stewardship.',
    outcomes: [
      'Aligned with UN SDG 15 (Life on Land) grassroots advocacy',
      'Captured group outreach, awareness placards, and volunteer mobilization',
    ],
    image: '/images/project_green_bd.jpg',
    aspectClass: 'aspect-[4/3]',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129120618238676992/',
    ctaLabel: 'Read Newsletter',
  },
  {
    id: 'pipilika-case-study',
    title: 'From Hope to Halt: Cracking the Story of Pipilika',
    category: 'Case Studies & Strategy',
    context: 'Business Research Case Study · Bengali Search Engine',
    summary:
      'Authored a structured business case study examining the rise, structural challenges, and market lessons behind Pipilika, Bangladesh’s pioneering Bengali-language search engine.',
    outcomes: [
      'Synthesized product strategy, ecosystem constraints, and market viability',
      'Published as an analytical business case breakdown on LinkedIn',
    ],
    image: '/images/project_pipilika.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129049609636646912/',
    ctaLabel: 'View Case Study',
  },
  {
    id: 'trash-box-digital',
    title: 'Trash Box Digital: Critical Analysis & Recommendations',
    category: 'Case Studies & Strategy',
    context: 'Strategic Presentation · Recycling Platform',
    summary:
      'Developed an executive PowerPoint critical analysis evaluating the recycling platform Trash Box Digital and proposing actionable operational and growth recommendations.',
    outcomes: [
      'Structured problem diagnosis and stakeholder recommendations',
      'Designed clear visual slides for executive presentation',
    ],
    image: '/images/project_trashbox.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7129323725237211136/',
    ctaLabel: 'View Presentation',
  },
  {
    id: 'target-facebook-campaign',
    title: 'Target Marketing & Segmentation Facebook Campaign',
    category: 'Campaigns & Outreach',
    context: 'Enterprise 360 & Corefield · Ramadan Campaign',
    summary:
      'Planned and hosted a segmented Facebook video campaign (Ramadangift 24 coupon initiative) tailored to target interior-design buyer personas.',
    outcomes: [
      '24K Page Followers reached with segmentation strategy',
      '2.4K video views and 35+ direct audience responses',
    ],
    image: '/images/project_fb_campaign.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://www.facebook.com/corefieldltd/videos/1059760588451059',
    ctaLabel: 'Watch Campaign Video',
  },
  {
    id: 'banglalink-ad-making',
    title: 'Ad Making on Banglalink: Analysis & Concept',
    category: 'Video & Copywriting',
    context: 'Creative Video Production · 2m 24s Ad Concept',
    summary:
      'Analyzed historical Banglalink campaigns and produced a relatable, narrative-driven short commercial concept ("Banglalink এ বেশি বেশি Everybody খুশি খুশি").',
    outcomes: [
      'Generated 93 organic reactions and 21 audience comments',
      'Combined ad retrospective insights with original on-camera storytelling',
    ],
    image: '/images/project_banglalink.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://www.facebook.com/61552766095161/videos/204709202592520/',
    ctaLabel: 'Watch Ad Concept',
  },
  {
    id: 'independence-day-copywriting',
    title: 'Independence Day Brand Storytelling & Copywriting',
    category: 'Video & Copywriting',
    context: 'Corefield · 26 March 2024 Cultural Copy',
    summary:
      'Crafted emotive Bangla narrative copy honoring the 53rd Independence Day of Bangladesh while connecting heritage craftsmanship to terracotta interior decor.',
    outcomes: [
      'Blended national heritage narrative with artisan brand voice',
      'Created multi-panel visual dialogue copy for social engagement',
    ],
    image: '/images/project_copywriting.jpg',
    aspectClass: 'aspect-[4/3]',
    externalUrl: 'https://www.facebook.com/share/p/1AkozXxf7Y/',
    ctaLabel: 'View Social Copy',
  },
  {
    id: 'corefield-video-promos',
    title: 'Corefield Terracotta Interior Promotional Edits',
    category: 'Video & Copywriting',
    context: 'Video Editing · Product & Seasonal Promos',
    summary:
      'Edited commercial short-form videos showcasing eco-friendly terracotta wall hangings and household interior styling with direct call-to-action overlays.',
    outcomes: [
      'Produced seasonal ("হেমন্তের দুপুর") and direct-response promotional edits',
      'Formatted crisp motion typography and product framing for Facebook feeds',
    ],
    image: '/images/project_video_promo.jpg',
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://fb.watch/wWlkVWImx1/',
    secondaryUrl: 'https://fb.watch/wWn2ZWOd5B/',
    secondaryLabel: 'Watch Seasonal Edit',
    ctaLabel: 'Watch Promo Edit',
  },
  {
    id: 'corefield-highlights-reel',
    title: 'A Glimpse of Corefield Highlights 2024 Reel',
    category: 'Video & Copywriting',
    context: 'Vertical Reel Editing · Terracotta Highlights',
    summary:
      'Produced and edited a fast-paced vertical Facebook Reel compiling Corefield’s 2024 terracotta craft highlights and interior product showcase.',
    outcomes: [
      'Multi-frame grid composition optimized for mobile vertical viewing',
      'Showcased artisan woodwork and terracotta wall art catalog',
    ],
    image: '/images/project_terracotta_reel.jpg',
    aspectClass: 'aspect-[4/5]',
    externalUrl: 'https://www.facebook.com/reel/933413751849036',
    ctaLabel: 'Watch Highlights Reel',
  },
  {
    id: 'self-introduction-video',
    title: 'Personal Presenter Self-Introduction Reel',
    category: 'Video & Copywriting',
    context: 'On-Camera Presentation · Portfolio Introduction',
    summary:
      'Recorded a clear, confident self-introduction video demonstrating on-camera presence, bilingual articulation, and community-focused communication style.',
    outcomes: [
      'Showcases presenter clarity, pacing, and audience rapport',
      'Hosted on Google Drive for direct recruiter & partner review',
    ],
    aspectClass: 'aspect-[16/10]',
    externalUrl: 'https://drive.google.com/file/d/15re6DFG9x0L2vVNciLWAV5SPicObOCZV/view',
    ctaLabel: 'Watch Introduction Video',
  },
];

export const AWARDS_AND_CERTIFICATIONS: AwardItem[] = [
  {
    id: 'sdg-showcase',
    title: 'SDG Project Showcase',
    distinction: '1st Runner-up',
    date: 'March 2024',
    proofUrl: 'https://www.canva.com/design/DAF7LVDTd4I/kAsrK5C4_XNuiJ66Qi96ug/edit',
    proofLabel: 'View Project Deck',
  },
  {
    id: 'presentation-360',
    title: 'Presentation Excellence 360',
    distinction: 'Champion',
    date: 'November 2023',
    proofUrl: 'https://drive.google.com/file/d/19T_k-fcRkLStPdm1rEKyW6lNdOa1_yap/view?usp=sharing',
    proofLabel: 'View Certificate',
  },
  {
    id: 'casequest',
    title: 'National Case Study Competition (Casequest)',
    distinction: '2nd Round Qualifier',
    date: 'June 2023',
    proofUrl: 'https://drive.google.com/file/d/1IDBPMkQ6J4FKavxhWTzP82hpgnqQuj4o/view?usp=drivesdk',
    proofLabel: 'View Credential',
  },
  {
    id: 'cfa-case-study',
    title: 'CFA Case Study Competition',
    distinction: 'Certificate of Participation',
    date: 'April 2023',
    proofUrl: 'https://drive.google.com/file/d/1IDBPMkQ6J4FKavxhWTzP82hpgnqQuj4o/view?usp=drivesdk',
    proofLabel: 'View Certificate',
  },
  {
    id: 'idea-presentation',
    title: 'Idea Presentation Competition',
    distinction: '2nd Runner-up',
    date: 'March 2023',
    proofUrl: 'https://drive.google.com/file/d/1I8YQmdFakjPDLyPywHjY2ij1uOpr3GbO/view?usp=drivesdk',
    proofLabel: 'View Certificate',
  },
];
