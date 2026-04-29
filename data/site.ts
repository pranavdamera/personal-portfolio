export type NavigationItem = {
  label: string;
  href: string;
};

export type LinkItem = {
  label: "Resume" | "GitHub" | "LinkedIn" | "Email";
  href?: string;
};

export type Project = {
  slug: string;
  title: string;
  status: "Currently Building" | "Patent Pending / Prototype" | "MVP / Prototype" | "Prototype";
  oneLine: string;
  description: string;
  tags: string[];
  links: {
    github?: string;
    liveDemo?: string;
    videoDemo?: string;
    report?: string;
  };
  caseStudy: {
    problem: string;
    whyItMatters: string;
    whatIBuilt: string;
    systemArchitecture: string;
    techStack: string[];
    mediaPlaceholder: string;
    progress: string;
    nextSteps: string;
  };
};

export type ResearchItem = {
  title: string;
  type: "Technical Report" | "Research Note" | "Preprint in Progress";
  date: string;
  abstractPreview: string;
  relatedProject: string;
  links: {
    pdf?: string;
    code?: string;
  };
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  summary: string;
  tags: string[];
};

export type DemoVideo = {
  title: string;
  description: string;
  embedUrl?: string;
};

export type WritingPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  body: {
    intro: string;
    keyPoints: string[];
    closing: string;
  };
};

export const siteData = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Research", href: "/research" },
    { label: "Experience", href: "/experience" },
    { label: "Demos", href: "/demos" },
    { label: "Writing", href: "/writing" },
    { label: "Contact", href: "/contact" },
  ] as NavigationItem[],
  person: {
    name: "Pranav Damera",
    title: "Computer Engineering student building AI systems for the physical world.",
    subtitle:
      "I build full-stack ML products across climate, healthcare, music, and verification systems - combining data, models, cloud infrastructure, and clean user interfaces.",
    currentlyBuilding:
      "Dhara / Vanara Energy Map - ground-truth augmented geospatial intelligence for smallholder energy planning.",
    links: [
      { label: "Resume", href: undefined },
      { label: "GitHub", href: "https://github.com/pranavdamera" },
      { label: "LinkedIn", href: undefined },
      { label: "Email", href: "mailto:your-email@example.com" },
    ] as LinkItem[],
  },
  featuredAreas: [
    {
      title: "Climate & Energy Intelligence",
      description: "Geospatial and field-evidence systems for practical DER planning workflows.",
    },
    {
      title: "Healthcare AI Systems",
      description: "Remote monitoring pipelines linking patient signals to clinician decisions.",
    },
    {
      title: "Physical-World Verification",
      description: "Signal-driven integrity systems that improve trust in real-world products.",
    },
    {
      title: "Creative ML / Music AI",
      description: "Audio feedback products that convert signal features into useful instruction.",
    },
  ],
  projects: [
    {
      slug: "dhara-vanara-energy-map",
      title: "Dhara / Vanara Energy Map",
      status: "Currently Building",
      oneLine:
        "Dhara is the active project under the broader Vanara climate venture direction.",
      description:
        "Ground-truth augmented geospatial intelligence platform for smallholder farm energy planning, combining field-collected evidence, farm mapping, and site-readiness scoring for DER and agrivoltaic opportunities.",
      tags: ["FastAPI", "PostGIS", "Next.js", "Geospatial ML", "Energy", "Field Data"],
      links: {},
      caseStudy: {
        problem:
          "Smallholder energy planning often lacks reliable site-level evidence, making deployment decisions inconsistent and slow.",
        whyItMatters:
          "Higher-quality siting decisions can reduce survey waste and improve climate-tech deployment outcomes.",
        whatIBuilt:
          "A product workflow that links field observations, farm map context, and readiness scoring in one decision layer.",
        systemArchitecture:
          "Field capture streams into backend services and geospatial storage, then powers scoring and dashboard views for planner review.",
        techStack: ["FastAPI", "PostGIS", "Next.js", "Python", "TypeScript"],
        mediaPlaceholder: "Add map screenshots, scoring views, and a field-to-dashboard video walkthrough.",
        progress:
          "Currently building core site intelligence workflows and improving data-review loops.",
        nextSteps:
          "Refine scoring calibration, strengthen validation datasets, and add better planner interaction tools.",
      },
    },
    {
      slug: "goldenflow",
      title: "GoldenFlow",
      status: "Patent Pending / Prototype",
      oneLine: "Spectral signal intelligence for honey authenticity screening.",
      description:
        "AI + NIR spectrometry system for honey authenticity screening, designed to help quality teams detect adulteration risk and create verifiable product integrity records.",
      tags: ["Spectrometry", "ML", "Hardware", "Food Authenticity", "Blockchain"],
      links: {},
      caseStudy: {
        problem:
          "Authenticity checks are often expensive and difficult to run frequently across distributed quality workflows.",
        whyItMatters:
          "Lower-cost screening can improve product trust and speed up quality triage in supply chains.",
        whatIBuilt:
          "A prototype that combines spectral capture, inference logic, and report-ready outputs for operators.",
        systemArchitecture:
          "Sensor readings feed preprocessing and model scoring services, then results are surfaced in an operator dashboard.",
        techStack: ["Python", "FastAPI", "NIR Spectrometry", "ML Inference"],
        mediaPlaceholder: "Add hardware prototype photos, spectral charts, and operator flow snippets.",
        progress:
          "Prototype is operational with active model/data iteration; patent process is in progress.",
        nextSteps:
          "Expand calibration data, improve explainability artifacts, and tighten end-to-end traceability.",
      },
    },
    {
      slug: "avhita",
      title: "Avhita",
      status: "MVP / Prototype",
      oneLine: "Continuous ECG monitoring workflow from patient app to clinician dashboard.",
      description:
        "Remote cardiac monitoring platform with a Flutter patient app, continuous ECG streaming, FastAPI backend, and clinician dashboard for review and abnormal event detection.",
      tags: ["Flutter", "FastAPI", "ECG", "Healthcare AI", "Cloud Run"],
      links: {},
      caseStudy: {
        problem:
          "Remote cardiac monitoring products often struggle with stream reliability and clear clinician review workflows.",
        whyItMatters:
          "Better monitoring continuity can reduce blind spots and improve response quality in remote care.",
        whatIBuilt:
          "An MVP pipeline linking patient-side signal capture to backend processing and clinician event review.",
        systemArchitecture:
          "Flutter streaming clients send ECG data to API services with storage and event processing, then dashboard modules support review.",
        techStack: ["Flutter", "FastAPI", "Postgres", "Cloud Run", "WebSockets"],
        mediaPlaceholder: "Add patient app screens, event timeline views, and dashboard snapshots.",
        progress:
          "MVP pieces are integrated; reliability and event detection thresholds are actively improving.",
        nextSteps:
          "Improve observability, harden edge-case stream handling, and expand review tooling.",
      },
    },
    {
      slug: "bansuriai",
      title: "BansuriAI",
      status: "Prototype",
      oneLine: "Audio ML feedback loop for bansuri practice sessions.",
      description:
        "Audio ML tutor for bansuri flute players, using pitch and feature extraction to detect off-notes and provide real-time feedback.",
      tags: ["Audio ML", "Pitch Detection", "Mobile AI", "Music Tech"],
      links: {},
      caseStudy: {
        problem:
          "Many learners lack immediate feedback loops during solo practice, slowing technique improvement.",
        whyItMatters:
          "Real-time signal feedback can help musicians correct errors faster and practice more intentionally.",
        whatIBuilt:
          "A prototype tutor pipeline that identifies off-notes and returns immediate practice guidance.",
        systemArchitecture:
          "Audio capture is processed through feature extraction and pitch tracking, then inference outputs are rendered as feedback cues.",
        techStack: ["Python", "Audio DSP", "Feature Extraction", "Mobile Integration"],
        mediaPlaceholder: "Add waveform overlays, note accuracy visualizations, and session clips.",
        progress:
          "Core prototype feedback loop is functioning with active tuning for latency and robustness.",
        nextSteps:
          "Improve real-time stability and test with a broader range of players and practice contexts.",
      },
    },
  ] as Project[],
  research: [
    {
      title: "Ground-Truth Augmented DER Mapping for Smallholder Energy Planning",
      type: "Technical Report",
      date: "2026",
      abstractPreview:
        "A systems framing for combining field evidence with geospatial planning signals to prioritize practical DER deployment opportunities.",
      relatedProject: "Dhara / Vanara Energy Map",
      links: {},
    },
    {
      title: "Low-Cost Spectral Signal Capture for Honey Adulteration Screening",
      type: "Research Note",
      date: "2026",
      abstractPreview:
        "Early prototype observations on low-cost NIR signal capture and inference workflows for authenticity risk triage.",
      relatedProject: "GoldenFlow",
      links: {},
    },
  ] as ResearchItem[],
  experience: [
    {
      role: "Founder / Builder",
      organization: "Dhara / Vanara Labs",
      period: "2025 - Present",
      summary: "Building geospatial and field-intelligence systems for climate and energy planning.",
      tags: ["Climate AI", "Geospatial", "Product Engineering"],
    },
    {
      role: "Founder",
      organization: "GoldenFlow Labs",
      period: "2025 - Present",
      summary: "Developing spectral verification workflows for authenticity and product integrity.",
      tags: ["ML", "Spectrometry", "Verification"],
    },
    {
      role: "AI/ML + Full Stack Builder",
      organization: "Avhita",
      period: "2024 - Present",
      summary: "Shipping patient-to-clinician monitoring pipelines and full-stack health product features.",
      tags: ["Healthcare AI", "Streaming", "Full Stack"],
    },
    {
      role: "Builder",
      organization: "BansuriAI",
      period: "2024 - Present",
      summary: "Designing audio ML learning feedback loops for music practice assistance.",
      tags: ["Audio ML", "DSP", "Realtime Systems"],
    },
    {
      role: "Computer Engineering Student",
      organization: "George Mason University",
      period: "Current",
      summary: "Focusing on applied AI systems, infrastructure, and software-hardware interfaces.",
      tags: ["Computer Engineering", "AI Systems"],
    },
  ] as ExperienceItem[],
  demos: [
    {
      title: "Dhara Field-to-Dashboard Demo",
      description: "Field evidence capture through geospatial scoring and planner dashboard review.",
      embedUrl: undefined,
    },
    {
      title: "GoldenFlow Spectral Prototype Demo",
      description: "Capture-to-risk workflow for honey authenticity screening.",
      embedUrl: undefined,
    },
    {
      title: "Avhita ECG Streaming Demo",
      description: "Continuous ECG stream ingestion and clinician-facing event review.",
      embedUrl: undefined,
    },
    {
      title: "BansuriAI Pitch Feedback Demo",
      description: "Realtime note accuracy guidance from audio feature processing.",
      embedUrl: undefined,
    },
  ] as DemoVideo[],
  writing: [
    {
      slug: "farm-dossier-pipeline",
      title: "Building a farm dossier pipeline from field data",
      date: "2026-04-01",
      excerpt: "How I structured evidence, map context, and scoring into one repeatable workflow.",
      readTime: "6 min",
      body: {
        intro: "Field-to-dashboard products improve quickly when evidence quality and reviewer workflows are designed together.",
        keyPoints: [
          "Use strict evidence schemas to preserve data trust.",
          "Treat map joins as core product behavior, not just ETL.",
          "Design review loops with explicit uncertainty signaling.",
        ],
        closing: "Operational quality came from connecting data collection habits with product UI decisions.",
      },
    },
    {
      slug: "fastapi-postgres-cloud-run",
      title: "Lessons from deploying FastAPI + Postgres on Cloud Run",
      date: "2026-03-11",
      excerpt: "Deployment notes for reliable API performance and practical cost control.",
      readTime: "5 min",
      body: {
        intro: "Cloud deployment feels simple until startup paths and database behavior are tested under real load.",
        keyPoints: [
          "Reduce cold-start path complexity.",
          "Track latency and retries from the first release.",
          "Model connection pooling with burst traffic assumptions.",
        ],
        closing: "Small operational disciplines compound quickly in full-stack ML products.",
      },
    },
    {
      slug: "ai-hardware-data-dashboard",
      title: "Designing AI systems that connect hardware, data, and dashboards",
      date: "2026-02-07",
      excerpt: "A systems view for products built at the signal-to-software boundary.",
      readTime: "7 min",
      body: {
        intro: "Physical-world systems break when hardware assumptions are invisible to software operators.",
        keyPoints: [
          "Expose calibration and drift signals in product interfaces.",
          "Version signal preprocessing alongside model code.",
          "Use review workflows to balance trust and automation.",
        ],
        closing: "The goal is clear, decision-grade interfaces without hiding real-world uncertainty.",
      },
    },
    {
      slug: "audio-pitch-to-feedback",
      title: "From audio pitch detection to real-time music feedback",
      date: "2026-01-18",
      excerpt: "What changed when turning offline audio analysis into realtime learner guidance.",
      readTime: "4 min",
      body: {
        intro: "Realtime feedback systems require explicit trade-offs between stability, latency, and interpretability.",
        keyPoints: [
          "Tuning frame windows affects user-perceived responsiveness.",
          "Feedback wording matters as much as prediction quality.",
          "A simple confidence signal can improve user trust.",
        ],
        closing: "Musical feedback products are strongest when signal engineering and UX evolve together.",
      },
    },
  ] as WritingPost[],
  contact: {
    email: "your-email@example.com",
    linkedin: undefined as string | undefined,
    github: "https://github.com/pranavdamera" as string | undefined,
  },
};

export const getProjectBySlug = (slug: string) =>
  siteData.projects.find((project) => project.slug === slug);

export const getWritingPostBySlug = (slug: string) =>
  siteData.writing.find((post) => post.slug === slug);
