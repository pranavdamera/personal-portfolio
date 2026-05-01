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

/** Work history (left column on /experience) */
export type WorkExperienceItem = {
  role: string;
  organization: string;
  period: string;
  summary?: string;
  tags?: string[];
};

/** Education (right column on /experience) */
export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  detail?: string;
};

export type DemoVideo = {
  title: string;
  description: string;
  embedUrl?: string;
};

export type WritingPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
};

export type ResearchItem = {
  title: string;
  type: "Technical Report" | "Research Note" | "Preprint";
  date: string;
  abstract: string;
  pdfUrl?: string;
};

export const siteData = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Demos", href: "/demos" },
    { label: "Writing", href: "/writing" },
    { label: "Contact", href: "/contact" },
  ] as NavigationItem[],
  person: {
    name: "Your Name",
    /** Add a headshot at `public/portrait.jpg` and set this to `/portrait.jpg`, or leave undefined for a placeholder. */
    photoSrc: undefined as string | undefined,
    title: "Computer Engineering student building AI for the physical world.",
    subtitle:
      "Full-stack ML, geospatial intelligence, healthcare AI, and verification systems — real-world signals to usable software.",
    currentlyBuilding:
      "Currently building Dhara / Vanara Energy Map — ground-truth augmented geospatial intelligence for energy planning.",
    resume: undefined as string | undefined,
    links: [
      { label: "Resume", href: undefined },
      { label: "GitHub", href: "https://github.com/pranavdamera" },
      { label: "LinkedIn", href: "https://linkedin.com/in/psdamera" },
      { label: "Email", href: "mailto:pdamera05@gmail.com" },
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
      links: {
        github: "https://github.com/pranavdamera",
        liveDemo: "/demos",
        videoDemo: "/demos",
        report: "/writing",
      },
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
      links: {
        github: "https://github.com/pranavdamera",
        liveDemo: "/demos",
        videoDemo: "/demos",
        report: "/writing",
      },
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
      links: {
        github: "https://github.com/pranavdamera",
        liveDemo: "/demos",
        videoDemo: "/demos",
        report: "/writing",
      },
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
      links: {
        github: "https://github.com/pranavdamera",
        liveDemo: "/demos",
        videoDemo: "/demos",
        report: "/writing",
      },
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
  workExperience: [
    {
      role: "Computer Engineering Student",
      organization: "George Mason University",
      period: "Aug 2023 - Expected May 2027",
      summary: "Computer engineering degree with focus on AI systems and software engineering.",
    },
    {
      role: "Founder / Builder",
      organization: "GoldenFlow",
      period: "2024 - Present",
      summary: "AI + NIR spectrometry verification systems for product authenticity screening.",
    },
    {
      role: "Builder",
      organization: "Dhara / Vanara Energy Map",
      period: "2025 - Present",
      summary: "Ground-truth geospatial intelligence workflows for field energy planning.",
    },
    {
      role: "AI/ML + Full Stack Builder",
      organization: "Avhita",
      period: "2024 - Present",
      summary: "Remote monitoring platform from ECG stream ingestion to clinician dashboard.",
    },
    {
      role: "Builder",
      organization: "BansuriAI",
      period: "2024 - Present",
      summary: "Audio ML feedback tools for real-time music learning assistance.",
    },
  ] as WorkExperienceItem[],
  education: [] as EducationItem[],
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
      description: "Real-time note detection and corrective feedback for bansuri practice.",
      embedUrl: undefined,
    },
  ] as DemoVideo[],
  writing: [
    {
      slug: "building-ai-systems-physical-world-data",
      title: "Building AI systems for physical-world data",
      excerpt:
        "How to structure signal capture, model pipelines, and product surfaces into one practical ML system.",
      date: "2026-05-01",
      readTime: "5 min",
    },
    {
      slug: "farm-dossier-pipeline-field-evidence",
      title: "Designing a farm dossier pipeline from field evidence",
      excerpt:
        "Notes on turning field observations into structured geospatial intelligence for planning.",
      date: "2026-04-20",
      readTime: "6 min",
    },
    {
      slug: "fastapi-postgres-cloud-run-lessons",
      title: "Lessons from deploying FastAPI and Postgres on Cloud Run",
      excerpt:
        "Operational lessons on shipping reliable backend infrastructure for ML products.",
      date: "2026-03-08",
      readTime: "4 min",
    },
    {
      slug: "realtime-bansuri-pitch-feedback-system",
      title: "Building a real-time pitch feedback system for bansuri",
      excerpt:
        "From signal processing assumptions to interaction design for rapid corrective feedback.",
      date: "2026-02-14",
      readTime: "5 min",
    },
  ] as WritingPost[],
  // Hidden for now in UI navbar; keep this for future publication/report support.
  research: [] as ResearchItem[],
  contact: {
    email: "pdamera05@gmail.com",
    linkedin: "https://linkedin.com/in/psdamera" as string | undefined,
    github: "https://github.com/pranavdamera" as string | undefined,
  },
};

export const getProjectBySlug = (slug: string) =>
  siteData.projects.find((project) => project.slug === slug);

export const getWritingBySlug = (slug: string) =>
  siteData.writing.find((entry) => entry.slug === slug);
