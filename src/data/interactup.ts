export type EcosystemCategory = "soft" | "hard" | "exec" | "community";

export interface Ecosystem {
  slug: string;
  name: string;
  kicker: string;
  category: EcosystemCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  cadence: string;
  audience: string[];
  accent: "lime" | "blue" | "coral";
  access: string;
}

export interface Opportunity {
  slug: string;
  title: string;
  track: "Live Projects" | "Speaking & Stage" | "Startups & Execution" | "Careers & Skills" | "Global & Campus";
  ecosystemSlug: string;
  location: string;
  format: "Online" | "Pan-India On-Ground" | "Hybrid" | "New Delhi Immersion";
  commitment: string;
  cost: string;
  summary: string;
  deliverables: string[];
  eligibility: string[];
  accent: "lime" | "blue" | "coral";
}

export interface LiveProjectTrack {
  key: string;
  title: string;
  status: string;
  cohort: string;
  summary: string;
  description: string;
  cities: string[];
  deliverables: string[];
}

export interface InteractUpEvent {
  id: string;
  title: string;
  format: "Debate & Speaking" | "Workshop & Arena" | "Global Meet" | "Fluency Cohort";
  cadence: string;
  mode: "Online" | "Hybrid" | "Pan-India";
  summary: string;
  whatHappens: string[];
  audience: string;
  accent: "lime" | "blue" | "coral";
}

export interface CampusBenefit {
  id: string;
  kicker: string;
  title: string;
  description: string;
  isDisclosed?: boolean;
}

export interface AtlasHub {
  id: string;
  name: string;
  region: string;
  type: "Immersion Hub" | "Metro Chapter Cluster" | "Tier-2/3 Network" | "Global Online Cohort";
  coordinates: [number, number, number]; // 3D unit sphere / spatial coordinates
  latLngLabel: string;
  focus: string[];
  description: string;
  activePrograms: string[];
}

export interface PersonOrCommittee {
  id: string;
  name: string;
  role: string;
  group: "Mentor & Trainer" | "National Committee" | "Community Vertical";
  focus: string;
  bio: string;
  initiatives: string[];
}

export const VERIFIED_METRICS = [
  {
    id: "members",
    value: "6,000+",
    label: "Community Members",
    detail: "Active students, working professionals, and builders across India and global cohorts.",
  },
  {
    id: "campuses",
    value: "45+",
    label: "Campus Chapters & Reach",
    detail: "Premier university and college networks spanning Engineering, Medical, Law, Management, Commerce & Arts.",
  },
  {
    id: "ecosystems",
    value: "13",
    label: "Specialized Ecosystems",
    detail: "Interconnected initiatives covering speaking, hard skills, live projects, startups, and wellbeing.",
  },
  {
    id: "live-tracks",
    value: "6",
    label: "Live Project Tracks",
    detail: "Mystery, Stock & Fixed Asset Audits, Market & Youth Research, Campus Activation, and Competitions.",
  },
] as const;

export const OFFICIAL_LINKS = {
  whatsappCommunity: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0",
  whatsappDirect: "https://wa.me/918383848516",
  linkedin: "https://www.linkedin.com/company/interactup/",
  instagram: "https://www.instagram.com/interactup/",
} as const;

export const AUDIENCE_PILLARS = [
  {
    id: "students",
    tag: "Students",
    title: "Leadership, Careers & Real Execution",
    description:
      "Leadership skills, future-ready skills, CV building & interview crack prep, live projects, internships, freelancing opportunities, volunteering opportunities, and resource materials with the latest AI updates.",
    accent: "lime" as const,
    ctaHref: "/discover?track=Careers+%26+Skills",
    ctaLabel: "Explore Student Tracks",
  },
  {
    id: "professionals",
    tag: "Working Professionals",
    title: "Domain Circles, Wealth & Meetups",
    description:
      "Online & offline professional networking meetups, domain-specific communities across Engineering, Medical, Law, Management, Finance & Tech, a Saving & Investment Community, plus additional project & freelancing opportunities.",
    accent: "blue" as const,
    ctaHref: "/ecosystem/interactup-professionals",
    ctaLabel: "Explore Professional Circles",
  },
  {
    id: "builders",
    tag: "Startups & Builders",
    title: "Funding, Summits & Global Testing Ground",
    description:
      "Funding opportunities, latest ecosystem exposure, startup summits, business exposure & meetups, pitching competitions, plus a testing ground where new ideas are tried & tested internationally and by interested builders.",
    accent: "coral" as const,
    ctaHref: "/ecosystem/startup-group",
    ctaLabel: "Explore Builder Lab",
  },
] as const;

export const ECOSYSTEMS: Ecosystem[] = [
  {
    slug: "core-student-community",
    name: "Core Student Community",
    kicker: "Mock Interviews & Contests",
    category: "soft",
    categoryLabel: "Soft Skills & Stage",
    summary:
      "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.",
    description:
      "The foundational student network uniting learners from Engineering, Medical, Law, Management, Commerce, and Arts & Sciences. Members practice structured mock interviews, enter national speaking leagues, and collaborate across disciplines without academic silos.",
    highlights: [
      "Cross-disciplinary cohorts across 6+ academic streams",
      "Structured mock interview & GD prep",
      "National speaking & case competitions",
    ],
    cadence: "Weekly cohorts & national leagues",
    audience: ["Students", "Campus Leads"],
    accent: "lime",
    access: "100% Free Open Access",
  },
  {
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    kicker: "Networking & Career Moves",
    category: "hard",
    categoryLabel: "Hard Skills & Careers",
    summary:
      "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.",
    description:
      "Dedicated online and offline meetups for early-career and seasoned working professionals across Engineering, Medical, Law, Management, Finance, and Tech. Includes domain-specific circles, a Saving & Investment Community, and zero-ego referral exchanges.",
    highlights: [
      "Online & offline city networking chapters",
      "Domain circles: Tech, Finance, Law, Medical & Management",
      "Saving & Investment peer learning community",
    ],
    cadence: "Bi-weekly city & online meetups",
    audience: ["Working Professionals", "Founders"],
    accent: "blue",
    access: "Open to Working Professionals",
  },
  {
    slug: "fluency-weekend-sessions",
    name: "Fluency & Weekend Sessions",
    kicker: "Soft & Interpersonal Skills",
    category: "soft",
    categoryLabel: "Soft Skills & Stage",
    summary:
      "Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.",
    description:
      "Small-group, high-support speaking sessions—including cohorts led by certified trainer Mrs. Shweta Shukla—focused on conquering stage anxiety, vocal pacing, impromptu clarity, Turncoat debates, and Weekend Active Showcases.",
    highlights: [
      "Small-group certified fluency batches",
      "Turncoat debates, JAM & extempore rounds",
      "Zero-cost stage-anxiety elimination",
    ],
    cadence: "Weekly batches & weekend showcases",
    audience: ["Students", "Working Professionals"],
    accent: "lime",
    access: "100% Free Certified Batches",
  },
  {
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    kicker: "Valuations, AI & Strategy",
    category: "hard",
    categoryLabel: "Hard Skills & Careers",
    summary:
      "Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.",
    description:
      "An invite-only peer-to-peer hard-skills micro-sharing network. Builders study complex modern topics—from DCF financial valuations and AI toolchains to market strategy—independently and teach them to peers under strict timers.",
    highlights: [
      "Financial valuations & business strategy",
      "Latest AI workflows & practical toolkits",
      "Timed peer-teaching accountability",
    ],
    cadence: "Curated weekly sprints",
    audience: ["Students", "Working Professionals", "Startups & Builders"],
    accent: "blue",
    access: "Invite-Only Peer Cohort",
  },
  {
    slug: "live-projects",
    name: "Live Projects",
    kicker: "Audits, Research & Corporate",
    category: "exec",
    categoryLabel: "Execution & Startups",
    summary:
      "Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.",
    description:
      "Pan-India on-ground execution cohorts across 45+ cities where vetted multidisciplinary student leaders deliver Mystery Audits, Fixed Asset Audits, Stock Audits, Market & Youth Research, and Campus Activation drives.",
    highlights: [
      "Mystery, Stock & Fixed Asset Audits",
      "Pan-India primary market & youth research",
      "Direct corporate collaborations & case leagues",
    ],
    cadence: "Rolling Pan-India cycles",
    audience: ["Students", "Colleges", "Companies"],
    accent: "coral",
    access: "Vetted Cohort Execution",
  },
  {
    slug: "inspire-talk",
    name: "InspireTalk (Leadership)",
    kicker: "Leaders & Founders",
    category: "hard",
    categoryLabel: "Hard Skills & Careers",
    summary:
      "Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.",
    description:
      "Unfiltered leadership conversations connecting students and young professionals directly with VPs, founders, and domain operators to dissect real career decisions, failures, and execution playbooks.",
    highlights: [
      "Candid founder & VP Q&A playbooks",
      "Actionable career & leadership frameworks",
      "Direct community networking post-session",
    ],
    cadence: "Monthly flagship sessions",
    audience: ["Students", "Working Professionals", "Startups & Builders"],
    accent: "blue",
    access: "Open Community Sessions",
  },
  {
    slug: "theatre-group",
    name: "Theatre Group",
    kicker: "Stage Acting & Expression",
    category: "soft",
    categoryLabel: "Soft Skills & Stage",
    summary:
      "Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.",
    description:
      "A creative performance collective using theatre exercises, voice modulation, storytelling circles, and scriptwriting to unlock authentic physical presence and emotional resonance on any stage.",
    highlights: [
      "Vocal projection & body language labs",
      "Storytelling circles & scriptwriting",
      "Collaborative live performance showcases",
    ],
    cadence: "Bi-weekly creative labs",
    audience: ["Students", "Working Professionals"],
    accent: "coral",
    access: "Open Creative Collective",
  },
  {
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    kicker: "Profile & Audience Growth",
    category: "hard",
    categoryLabel: "Hard Skills & Careers",
    summary:
      "Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.",
    description:
      "Practical clinics for turning silent profiles into credible digital portfolios. Members get structured LinkedIn audits, CV reviews, storytelling frameworks for professional posts, and peer engagement support.",
    highlights: [
      "Profile positioning & headline teardowns",
      "CV & portfolio review clinics",
      "Organic content & audience growth sprints",
    ],
    cadence: "Bi-weekly optimization clinics",
    audience: ["Students", "Working Professionals"],
    accent: "blue",
    access: "100% Free Member Clinic",
  },
  {
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    kicker: "Build & Test New Ideas",
    category: "exec",
    categoryLabel: "Execution & Startups",
    summary:
      "Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.",
    description:
      "A rapid-prototyping syndicate where student builders and early founders stress-test business models, run live customer discovery, and refine MVPs alongside peers before going to market.",
    highlights: [
      "Business model & unit-economics teardowns",
      "Live MVP prototyping & user testing",
      "Cross-functional co-builder matching",
    ],
    cadence: "Continuous build sprints",
    audience: ["Startups & Builders", "Students"],
    accent: "coral",
    access: "Builder Application",
  },
  {
    slug: "startup-group",
    name: "Start-Up Group",
    kicker: "Funding Expos & Summits",
    category: "exec",
    categoryLabel: "Execution & Startups",
    summary:
      "Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.",
    description:
      "InteractUp's dedicated venture and founder track offering startup summits, live pitch arenas, funding exposure, business meetups, and an international testing ground for new ideas.",
    highlights: [
      "Startup summits & live pitch arenas",
      "Funding & venture ecosystem exposure",
      "International idea testing ground",
    ],
    cadence: "Quarterly summits & weekly pitches",
    audience: ["Startups & Builders", "Working Professionals"],
    accent: "coral",
    access: "Founder & Builder Track",
  },
  {
    slug: "connect-circle",
    name: "Connect Circle",
    kicker: "Friendships & Wellbeing",
    category: "community",
    categoryLabel: "Wellness & Global",
    summary:
      "Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.",
    description:
      "The emotional backbone of InteractUp. Connect Circles are judgment-free, high-trust peer spaces built to replace transactional networking with genuine friendships, mental wellbeing, and mutual support.",
    highlights: [
      "Judgment-free peer support & friendships",
      "Zero-ego referrals & community care",
      "Stress & isolation reduction circles",
    ],
    cadence: "Weekly open circles",
    audience: ["Students", "Working Professionals"],
    accent: "lime",
    access: "100% Free Open Circle",
  },
  {
    slug: "interactup-social",
    name: "InteractUp Social",
    kicker: "Schools & Community Care",
    category: "community",
    categoryLabel: "Wellness & Global",
    summary:
      "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
    description:
      "Youth-led civic action bringing communication workshops, educational resources, and community care drives directly to local schools and underserved neighborhoods.",
    highlights: [
      "School outreach & mentorship drives",
      "Grassroots education & literacy support",
      "Student-led civic impact projects",
    ],
    cadence: "Monthly city drives",
    audience: ["Students", "Campus Chapters"],
    accent: "lime",
    access: "Open Volunteering",
  },
  {
    slug: "interactup-international",
    name: "InteractUp International",
    kicker: "Global Delegates & Summits",
    category: "community",
    categoryLabel: "Wellness & Global",
    summary:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.",
    description:
      "Cross-border online monthly global meets and youth conferences connecting Indian campus delegates with international students and professionals across time zones for dialogue, speaking showcases, and global collaboration.",
    highlights: [
      "Monthly international online global meets",
      "Cross-border delegate speaking cohorts",
      "Exclusive campus delegation pathways",
    ],
    cadence: "Monthly global summits",
    audience: ["Students", "Working Professionals", "Campus Delegates"],
    accent: "blue",
    access: "Global Open & Delegate Track",
  },
];

export const LIVE_PROJECT_TRACKS: LiveProjectTrack[] = [
  {
    key: "mystery-audit",
    title: "Mystery Audit",
    status: "Past Live Project • Pan-India",
    cohort: "Pan-India Multidisciplinary Cohort",
    summary: "Pan-India store, branch & customer experience audits",
    description:
      "On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.",
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 Hubs"],
    deliverables: [
      "Standardized service-quality observation scorecards",
      "Timestamped field compliance & mystery visit reports",
      "Actionable CX bottleneck synthesis for brand teams",
    ],
  },
  {
    key: "fixed-asset-audit",
    title: "Fixed Asset Audit",
    status: "Past Live Project • Pan-India",
    cohort: "Commerce, Finance & Ops Cohort",
    summary: "Physical asset verification, tagging & location reconciliation",
    description:
      "Structured physical verification of enterprise fixed assets, barcode/tag reconciliation, and location-level register matching executed across distributed offices and retail hubs.",
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Tier-2/3 Hubs"],
    deliverables: [
      "Physical-to-book asset reconciliation logs",
      "Tagging & condition audit documentation",
      "Discrepancy & exception summary sheets",
    ],
  },
  {
    key: "stock-audit",
    title: "Stock Audit",
    status: "Past Live Project • Pan-India",
    cohort: "Operations & Management Cohort",
    summary: "Warehouse & retail physical inventory verification",
    description:
      "High-accuracy physical inventory counts, SKU verification, and storage compliance checks across warehouses and retail outlets executed by vetted InteractUp student teams.",
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Kolkata", "Tier-2/3 Hubs"],
    deliverables: [
      "SKU-level physical count verification",
      "Variance & shrinkage reporting",
      "Multi-location audit sign-off packs",
    ],
  },
  {
    key: "market-research",
    title: "Pan-India Market & Youth Research",
    status: "Active Pan-India Track",
    cohort: "45+ Campus & City Researchers",
    summary: "Primary field surveys, retail checks & youth consumer insights",
    description:
      "Primary field surveys, campus focus groups, and retail channel checks delivering real-time Gen-Z and urban-India consumer insights across 45+ cities.",
    cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 Hubs"],
    deliverables: [
      "Primary quantitative & qualitative field datasets",
      "Campus sentiment & adoption benchmarks",
      "Executive insight decks for product teams",
    ],
  },
  {
    key: "campus-activation",
    title: "Campus Activation & Youth Awareness",
    status: "Active Pan-India Track",
    cohort: "45+ Campus Chapter Network",
    summary: "45+ campus outreach, product launches & brand awareness drives",
    description:
      "End-to-end campus activation campaigns, product sampling, awareness workshops, and student ambassador mobilization across premier universities.",
    cities: ["45+ Premier Campuses", "Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata"],
    deliverables: [
      "On-campus engagement booths & workshops",
      "Verified student participation & reach metrics",
      "Post-campaign youth feedback loops",
    ],
  },
  {
    key: "managed-competitions",
    title: "Corporate Collaborations & Competitions",
    status: "Active Pan-India Track",
    cohort: "Corporate & Skill Development Committees",
    summary: "Custom corporate collaborations, case leagues & managed competitions",
    description:
      "Turnkey national case leagues, business pitch arenas, and hiring-linked competitions designed and managed end-to-end with InteractUp's National Committees.",
    cities: ["Pan-India Online + Finale Hubs", "Delhi NCR", "Mumbai", "Bengaluru"],
    deliverables: [
      "Custom case brief & national outreach",
      "Multi-round evaluation & finalist curation",
      "Talent pipeline & employer branding visibility",
    ],
  },
];

export const OPPORTUNITIES: Opportunity[] = [
  {
    slug: "pan-india-live-audits-cohort",
    title: "Pan-India Live Audits & Field Research Cohort",
    track: "Live Projects",
    ecosystemSlug: "live-projects",
    location: "Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata & Tier-2/3",
    format: "Pan-India On-Ground",
    commitment: "Project-based (2–4 weeks)",
    cost: "100% Free • Certified Execution",
    summary:
      "Join vetted multidisciplinary student cohorts executing Mystery Audits, Stock Audits, Fixed Asset Audits, and primary market research for real brands.",
    deliverables: [
      "On-ground audit & compliance execution",
      "Structured field reporting & synthesis",
      "Verified InteractUp execution certificate",
    ],
    eligibility: [
      "Students across Engineering, Management, Commerce, Law, or Arts",
      "High attention to detail and reporting integrity",
      "Available for local city field assignments",
    ],
    accent: "coral",
  },
  {
    slug: "certified-fluency-speaking-batch",
    title: "Weekly Certified Fluency & Stage-Fear Batch",
    track: "Speaking & Stage",
    ecosystemSlug: "fluency-weekend-sessions",
    location: "Global Online Cohort",
    format: "Online",
    commitment: "2 hrs / week",
    cost: "100% Free",
    summary:
      "Small-group supportive speaking cohorts (including batches led by Mrs. Shweta Shukla) to conquer stage fear, master impromptu speaking, and debate live.",
    deliverables: [
      "Live Turncoat, JAM & Extempore practice",
      "Personalized pacing & filler-word feedback",
      "Completion recognition & Showcase entry",
    ],
    eligibility: [
      "Open to students and working professionals globally",
      "Zero prior public speaking experience required",
    ],
    accent: "lime",
  },
  {
    slug: "startup-launchpad-pitch-arena",
    title: "Startup Launchpad & Blueprint Syndicate",
    track: "Startups & Execution",
    ecosystemSlug: "startup-group",
    location: "Pan-India + Global Testing Ground",
    format: "Hybrid",
    commitment: "4–6 week build sprint",
    cost: "100% Free",
    summary:
      "Test your startup concept, find co-builders, refine unit economics in Blueprint Syndicate, and pitch at InteractUp Startup Summits.",
    deliverables: [
      "Business model & MVP stress-testing",
      "Live pitch deck critique & founder meetups",
      "International builder feedback loop",
    ],
    eligibility: [
      "Early-stage founders, student builders, and product thinkers",
      "Idea or early prototype ready for live feedback",
    ],
    accent: "coral",
  },
  {
    slug: "mind-nutrients-peer-fellowship",
    title: "Mind Nutrients Hard-Skills Cohort",
    track: "Careers & Skills",
    ecosystemSlug: "mind-nutrients",
    location: "Invite-Only Online Cohort",
    format: "Online",
    commitment: "Weekly 90-min sprint",
    cost: "Invite-Only (Free)",
    summary:
      "Master financial valuations, AI workflows, and business strategy by researching real topics independently and teaching peers under strict timers.",
    deliverables: [
      "Timed peer-teaching micro-sessions",
      "AI tools & valuation frameworks",
      "High-accountability peer review",
    ],
    eligibility: [
      "Consistent InteractUp members demonstrating execution",
      "Willingness to prepare and teach weekly",
    ],
    accent: "blue",
  },
  {
    slug: "college-chapter-leadership",
    title: "Official Campus Chapter Founding Team",
    track: "Global & Campus",
    ecosystemSlug: "core-student-community",
    location: "45+ Partner Campuses Pan-India",
    format: "Hybrid",
    commitment: "Academic Year Tenure",
    cost: "100% Free • Institutional Support",
    summary:
      "Launch and lead an official InteractUp College Chapter on your campus—bringing live projects, internships, R&D, and international delegations to peers.",
    deliverables: [
      "Campus competitions & speaking showcases",
      "Direct coordination with National Committees",
      "Priority access to New Delhi Immersion cohorts",
    ],
    eligibility: [
      "Enrolled college students with campus leadership drive",
      "Faculty / placement cell alignment supported",
    ],
    accent: "lime",
  },
  {
    slug: "new-delhi-university-immersion",
    title: "University Immersion Program — New Delhi Edition",
    track: "Global & Campus",
    ecosystemSlug: "interactup-international",
    location: "New Delhi, India",
    format: "New Delhi Immersion",
    commitment: "Multi-day experiential cohort",
    cost: "Institutional / Cohort Partner",
    summary:
      "Customizable multi-day immersion in New Delhi combining live market challenges, AdMack, Business Pitch, strategic mind games, and cultural visits like Pradhanmantri Sangrahalaya.",
    deliverables: [
      "Live market sprints & behavioral observation",
      "AdMack & Business Pitch leadership arenas",
      "Cultural & institutional exposure in New Delhi",
    ],
    eligibility: [
      "University & college delegations across Management, Engineering, Law & Liberal Arts",
    ],
    accent: "coral",
  },
  {
    slug: "linkedin-cv-career-clinic",
    title: "LinkedIn Personal Branding & Interview Clinic",
    track: "Careers & Skills",
    ecosystemSlug: "linkedin-personal-branding",
    location: "Online",
    format: "Online",
    commitment: "Bi-weekly clinics",
    cost: "100% Free",
    summary:
      "Upgrade your LinkedIn positioning, sharpen your CV, and run mock interviews with peers and working professionals across Tech, Finance, Law & Management.",
    deliverables: [
      "1:1 peer & mentor profile teardown",
      "CV structure & interview readiness check",
      "Organic LinkedIn growth playbook",
    ],
    eligibility: [
      "Students preparing for placements/internships & young professionals",
    ],
    accent: "blue",
  },
  {
    slug: "interactup-international-delegate",
    title: "InteractUp International Monthly Delegate",
    track: "Global & Campus",
    ecosystemSlug: "interactup-international",
    location: "Global Online (Multi-Timezone)",
    format: "Online",
    commitment: "Monthly Global Meet",
    cost: "100% Free",
    summary:
      "Represent your campus or city in monthly international youth conferences uniting delegates across countries for global dialogue and cross-border collaboration.",
    deliverables: [
      "Global panel & dialogue participation",
      "Cross-border peer networking",
      "International delegate recognition",
    ],
    eligibility: [
      "Open to students and professionals worldwide; select campus delegates nominated via chapters",
    ],
    accent: "blue",
  },
];

export const CAMPUS_BENEFITS: CampusBenefit[] = [
  {
    id: "campus-competitions",
    kicker: "Skill & Leadership",
    title: "Campus Competitions",
    description:
      "Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.",
  },
  {
    id: "campus-rd",
    kicker: "Campus R&D",
    title: "Research & Development (R&D) Integration",
    description:
      "InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.",
  },
  {
    id: "campus-live-projects",
    kicker: "Campus Impact",
    title: "Campus Live Projects",
    description:
      "Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.",
  },
  {
    id: "campus-internships",
    kicker: "Career Pathways",
    title: "Campus Internships",
    description:
      "Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.",
  },
  {
    id: "international-delegation",
    kicker: "Global Delegates",
    title: "International Delegation Exposure",
    description:
      "InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.",
  },
  {
    id: "campus-immersion",
    kicker: "Flagship Immersions",
    title: "Campus Immersion Programs",
    description:
      "Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.",
  },
  {
    id: "evolving-benefits",
    kicker: "Disclosed to Partner Colleges",
    title: "Many Other Evolving Benefits",
    description:
      "Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.",
    isDisclosed: true,
  },
];

export const EVENTS: InteractUpEvent[] = [
  {
    id: "weekend-turncoat-debate",
    title: "Weekend Active Showcase: Turncoat & Extempore Battles",
    format: "Debate & Speaking",
    cadence: "Every Weekend",
    mode: "Online",
    summary:
      "High-energy live speaking battles where participants switch stances mid-speech on Turncoat prompts and think on their feet in Extempore rounds.",
    whatHappens: [
      "60-second Turncoat stance-switching rounds",
      "Impromptu Extempore & JAM (Just A Minute) sprints",
      "Live peer & mentor feedback on clarity and poise",
    ],
    audience: "Open to all students & professionals",
    accent: "lime",
  },
  {
    id: "fluency-batch-shweta",
    title: "Certified Fluency & Stage-Fear Elimination Batch",
    format: "Fluency Cohort",
    cadence: "Weekly Small-Group Batches",
    mode: "Online",
    summary:
      "Supportive, structured small-group sessions led by certified trainers including Mrs. Shweta Shukla to build vocal confidence from zero.",
    whatHappens: [
      "Safe-space warmups & breath-to-voice drills",
      "Guided 30-second to 2-minute progressive speeches",
      "Filler-word awareness and pacing calibration",
    ],
    audience: "Beginners & hesitant speakers",
    accent: "blue",
  },
  {
    id: "admack-business-pitch",
    title: "AdMack & Business Pitch Arena",
    format: "Workshop & Arena",
    cadence: "Bi-weekly & Immersion Editions",
    mode: "Hybrid",
    summary:
      "Turn unexpected product briefs into sharp ad campaigns in AdMack, then defend revenue models in high-accountability Business Pitch rounds.",
    whatHappens: [
      "Rapid team ideation on surprise product briefs",
      "Live 3-minute pitch & Q&A defense",
      "Behavioral & leadership observation",
    ],
    audience: "Builders, management & multidisciplinary teams",
    accent: "coral",
  },
  {
    id: "mock-press-storytelling",
    title: "Mock Press Simulations & Storytelling Circles",
    format: "Debate & Speaking",
    cadence: "Bi-weekly",
    mode: "Online",
    summary:
      "Step into high-pressure Mock Press hot seats or craft resonant narratives in expressive Storytelling & Theatre circles.",
    whatHappens: [
      "Rapid-fire press panel questioning & composure training",
      "Vocal modulation & narrative arc workshops",
      "Community-voted standout storytellers",
    ],
    audience: "Speakers, theatre & law/media enthusiasts",
    accent: "coral",
  },
  {
    id: "interactup-international-meet",
    title: "InteractUp International Monthly Global Meet",
    format: "Global Meet",
    cadence: "Monthly",
    mode: "Online",
    summary:
      "Cross-border online conference connecting delegates across countries and time zones for global dialogue, leadership panels, and networking.",
    whatHappens: [
      "Cross-cultural roundtable dialogues",
      "Global youth keynote & delegate spotlights",
      "International collaboration & idea testing",
    ],
    audience: "Global members & campus delegates",
    accent: "blue",
  },
  {
    id: "connect-circle-weekly",
    title: "Connect Circle: Zero-Ego Peer Meetup",
    format: "Workshop & Arena",
    cadence: "Weekly",
    mode: "Online",
    summary:
      "Warm, unscripted peer conversations designed to turn strangers into genuine friends, share zero-ego referrals, and beat burnout.",
    whatHappens: [
      "Small breakout rooms with guided prompts",
      "Candid career, campus & life check-ins",
      "Zero-ego referral and resource sharing",
    ],
    audience: "All community members",
    accent: "lime",
  },
];

export const PEOPLE_AND_COMMITTEES: PersonOrCommittee[] = [
  {
    id: "shweta-shukla",
    name: "Mrs. Shweta Shukla",
    role: "Certified Fluency Trainer & Mentor",
    group: "Mentor & Trainer",
    focus: "Stage-Fear Elimination & Impromptu Speaking",
    bio: "Leads InteractUp's small-group Fluency Batches, intensive impromptu speaking cohorts, and Weekend Active speaking battles—helping hesitant speakers build lasting stage presence completely free.",
    initiatives: ["Fluency & Weekend Sessions", "Core Student Community", "Weekend Active Showcases"],
  },
  {
    id: "national-core-committee",
    name: "National Core Committee",
    role: "National Governance & Strategy",
    group: "National Committee",
    focus: "Ecosystem Stewardship & Pan-India Operations",
    bio: "Student-led national leadership body selected through multi-stage national selection challenges to steer InteractUp's 13 ecosystems, 45+ campus chapters, and global cohorts.",
    initiatives: ["45+ Campus Chapters", "InteractUp International", "National Showcases"],
  },
  {
    id: "skill-development-committee",
    name: "Skill Development Committee",
    role: "National Curriculum & R&D Vertical",
    group: "National Committee",
    focus: "Speaking Frameworks, R&D & AI Readiness",
    bio: "Researches and deploys student-support speaking workflows, Mock Interview clinics, Mind Nutrients hard-skill sprints, and campus R&D collaborations.",
    initiatives: ["Mind Nutrients", "LinkedIn Personal Branding", "Campus R&D Integration"],
  },
  {
    id: "corporate-committee",
    name: "Corporate Committee",
    role: "Industry & Live Execution Vertical",
    group: "National Committee",
    focus: "Pan-India Live Projects, Audits & Brand Partnerships",
    bio: "Partners with companies and institutions to structure Pan-India Mystery Audits, Stock & Fixed Asset Audits, Market Research, and managed national case competitions.",
    initiatives: ["Live Projects", "Corporate Collaborations", "Campus Activation"],
  },
  {
    id: "campus-chapter-leads",
    name: "45+ Campus Chapter Leads",
    role: "University & College Ambassadors",
    group: "Community Vertical",
    focus: "On-Campus Mobilization Across Streams",
    bio: "Student chapter leaders across Engineering, Medical, Law, Management, Commerce, and Arts campuses bringing speaking circles, internships, and live projects to their peers.",
    initiatives: ["Campus Chapters", "Campus Competitions", "University Immersion"],
  },
  {
    id: "connect-circle-facilitators",
    name: "Connect Circle & Builder Facilitators",
    role: "Peer Hosts & Syndicate Mentors",
    group: "Community Vertical",
    focus: "Wellbeing, Domain Circles & Startup Testing",
    bio: "Working professionals, founders, and community hosts facilitating Connect Circles, InteractUp Professionals city meetups, Blueprint Syndicate, and Start-Up Group.",
    initiatives: ["Connect Circle", "InteractUp Professionals", "Start-Up Group"],
  },
];

export const ATLAS_HUBS: AtlasHub[] = [
  {
    id: "delhi-ncr",
    name: "Delhi NCR & New Delhi Immersion Hub",
    region: "North India",
    type: "Immersion Hub",
    coordinates: [-0.35, 0.72, 0.6],
    latLngLabel: "28.61° N, 77.20° E",
    focus: ["University Immersion Program", "Live Audits", "Campus Chapters"],
    description:
      "Home to InteractUp's flagship multi-day New Delhi University Immersion Program featuring live market challenges, AdMack, Business Pitch, and institutional visits such as Pradhanmantri Sangrahalaya.",
    activePrograms: ["New Delhi Immersion", "Mystery & Stock Audits", "Campus Activation"],
  },
  {
    id: "mumbai",
    name: "Mumbai Metro Cluster",
    region: "West India",
    type: "Metro Chapter Cluster",
    coordinates: [-0.72, 0.35, 0.6],
    latLngLabel: "19.07° N, 72.87° E",
    focus: ["Finance & Management", "Live Audits", "Professional Meetups"],
    description:
      "Active metro hub connecting Management, Commerce, Law, and Tech students with InteractUp Professionals meetups and Pan-India Mystery & Fixed Asset Audits.",
    activePrograms: ["InteractUp Professionals", "Fixed Asset Audit", "Market Research"],
  },
  {
    id: "bengaluru",
    name: "Bengaluru Builder & Tech Cluster",
    region: "South India",
    type: "Metro Chapter Cluster",
    coordinates: [-0.25, -0.45, 0.85],
    latLngLabel: "12.97° N, 77.59° E",
    focus: ["Start-Up Group", "Blueprint Syndicate", "AI & Tech"],
    description:
      "High-density startup and engineering ecosystem powering Blueprint Syndicate idea testing, AI Mind Nutrients sprints, and corporate case collaborations.",
    activePrograms: ["Start-Up Group", "Blueprint Syndicate", "Mind Nutrients"],
  },
  {
    id: "pune",
    name: "Pune Campus Network",
    region: "West India",
    type: "Metro Chapter Cluster",
    coordinates: [-0.58, 0.15, 0.8],
    latLngLabel: "18.52° N, 73.85° E",
    focus: ["Engineering & Liberal Arts", "Debates", "Live Projects"],
    description:
      "Vibrant university cluster driving student Turncoat debates, Mock Interviews, and Pan-India youth research cohorts.",
    activePrograms: ["Core Student Community", "Youth Research", "Theatre Group"],
  },
  {
    id: "kolkata",
    name: "Kolkata & East India Hub",
    region: "East India",
    type: "Metro Chapter Cluster",
    coordinates: [0.45, 0.42, 0.78],
    latLngLabel: "22.57° N, 88.36° E",
    focus: ["Public Speaking", "Stock Audits", "Social Drives"],
    description:
      "Regional hub anchoring Eastern India campus chapters, Stock Audit field execution, and InteractUp Social school outreach.",
    activePrograms: ["Stock Audit", "InteractUp Social", "Fluency Sessions"],
  },
  {
    id: "tier-2-3",
    name: "Pan-India Tier-2 & Tier-3 Campus Network",
    region: "45+ Cities Nationwide",
    type: "Tier-2/3 Network",
    coordinates: [0.15, 0.12, 0.98],
    latLngLabel: "45+ Campuses Pan-India",
    focus: ["Equal Access", "Campus Chapters", "Field Research"],
    description:
      "Breaking metro-only barriers by connecting ambitious students in Tier-2 and Tier-3 cities directly to national competitions, live projects, and free fluency batches.",
    activePrograms: ["45+ Campus Chapters", "100% Free Fluency", "Pan-India Audits"],
  },
  {
    id: "global-online",
    name: "InteractUp International Global Cohort",
    region: "Cross-Border Online",
    type: "Global Online Cohort",
    coordinates: [0.75, 0.55, -0.36],
    latLngLabel: "Multi-Timezone Global",
    focus: ["Monthly Global Meets", "Cross-Border Dialogue", "Idea Testing"],
    description:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border startup testing.",
    activePrograms: ["InteractUp International", "Global Monthly Meets", "30s Speaker Booth"],
  },
];

export const SPEAKER_BOOTH_TOPICS: string[] = [
  "Is AI making Gen-Z more creative or more dependent?",
  "One skill every college student should master before graduating.",
  "Why soft skills still decide who leads in a technical room.",
  "Remote networking vs. in-person campus chapters: which builds real trust?",
  "If you had to launch a campus startup in 48 hours with zero budget, what would it solve?",
  "The biggest myth about public speaking and stage fear.",
  "Should college degrees include mandatory real-world live projects?",
  "How do you turn a room of strangers into collaborators in 30 seconds?",
];

export const HOME_FAQS = [
  {
    question: "How can I practice public speaking online for free on InteractUp?",
    answer:
      "Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.",
  },
  {
    question: "Can students and working professionals anywhere in the world join?",
    answer:
      "Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.",
  },
  {
    question: "How does InteractUp help overcome stage fear and speaking anxiety?",
    answer:
      "InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.",
  },
  {
    question: "How can universities or companies partner with InteractUp?",
    answer:
      "Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.",
  },
];
