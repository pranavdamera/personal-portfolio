export type LinkItem = {
  label: string;
  href?: string;
};

export type ProjectLinkKey = "github" | "liveDemo" | "videoDemo" | "caseStudy";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  shortDescription: string;
  status: "Active" | "In Progress" | "Prototype" | "Exploration";
  tags: string[];
  links: Record<ProjectLinkKey, string | undefined>;
  caseStudy: {
    oneLineSummary: string;
    problem: string;
    whyItMatters: string;
    whatIBuilt: string;
    architecture: string;
    techStack: string[];
    mediaPlaceholder: string;
    resultsAndStatus: string;
    nextSteps: string;
  };
};

export type Report = {
  title: string;
  type: "Technical Report" | "Research Note" | "Preprint";
  date: string;
  abstractPreview: string;
  pdfLink?: string;
  projectLink?: string;
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
};

export type DemoVideo = {
  title: string;
  description: string;
  embedUrl?: string;
};

export type Post = {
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
  person: {
    name: "Your Name",
    tagline:
      "Computer Engineering student building AI systems for climate, healthcare, and physical-world verification.",
    intro:
      "I design and ship applied AI systems that connect data collection, model pipelines, and product interfaces. My focus is practical ML infrastructure and decision support tools that can be deployed in real workflows.",
    ctaLinks: [
      { label: "Resume", href: undefined },
      { label: "GitHub", href: undefined },
      { label: "LinkedIn", href: undefined },
      { label: "Email", href: "mailto:your-email@example.com" },
    ] as LinkItem[],
  },
  projects: [
    {
      slug: "dhara-vanara-energy-map",
      title: "Dhara / Vanara Energy Map",
      summary:
        "Ground-truth augmented geospatial intelligence platform for smallholder farm energy planning, combining field-collected evidence, farm mapping, and site-readiness scoring for DER and agrivoltaic opportunities.",
      shortDescription:
        "Dhara is the active project; Vanara is the parent climate AI venture framing long-term platform direction.",
      status: "Active",
      tags: [
        "Climate AI",
        "Geospatial",
        "DER Planning",
        "Field Data",
        "Site Intelligence",
      ],
      links: {
        github: undefined,
        liveDemo: undefined,
        videoDemo: undefined,
        caseStudy: "/projects/dhara-vanara-energy-map",
      },
      caseStudy: {
        oneLineSummary:
          "Dhara under the Vanara umbrella turns farm-ground evidence into geospatial site intelligence for distributed energy planning.",
        problem:
          "Energy planning for smallholder farms is often done with incomplete data, resulting in poor siting decisions and low confidence in DER deployment readiness.",
        whyItMatters:
          "Reliable site intelligence can improve deployment outcomes, reduce wasted surveys, and help climate interventions reach viable farm clusters faster.",
        whatIBuilt:
          "A workflow for collecting field evidence, mapping parcels, and scoring site readiness with a structured evidence layer that supports human review.",
        architecture:
          "Field capture and map data ingestion feed a geospatial scoring service and storage layer, then surface in a dashboard for prioritization and auditability.",
        techStack: [
          "Next.js",
          "TypeScript",
          "FastAPI",
          "Postgres/PostGIS",
          "Mapbox",
        ],
        mediaPlaceholder:
          "Add map screenshots, field evidence views, and a short walkthrough clip.",
        resultsAndStatus:
          "Project is in active build mode with site intelligence and workflow foundations in progress.",
        nextSteps:
          "Tighten scoring calibration, improve reviewer UX, and add stronger validation loops from field-to-dashboard.",
      },
    },
    {
      slug: "goldenflow",
      title: "GoldenFlow",
      summary:
        "AI + NIR spectrometry system for honey authenticity screening, designed to help quality teams detect adulteration risk and create verifiable product integrity records.",
      shortDescription:
        "Quality screening workflow that combines spectral signal capture and ML-backed risk insights.",
      status: "In Progress",
      tags: ["FoodTech", "NIR", "Applied ML", "Quality Systems"],
      links: {
        github: undefined,
        liveDemo: undefined,
        videoDemo: undefined,
        caseStudy: "/projects/goldenflow",
      },
      caseStudy: {
        oneLineSummary:
          "GoldenFlow combines low-cost spectral capture and ML inference to flag potential honey adulteration risk.",
        problem:
          "Traditional authenticity checks can be expensive, slow, and difficult to run frequently in distributed supply chains.",
        whyItMatters:
          "Accessible screening can improve trust, speed up triage, and support stronger product integrity records.",
        whatIBuilt:
          "A prototype pipeline for spectral input handling, model-driven scoring, and report-friendly outputs for quality teams.",
        architecture:
          "Spectral reads are transformed into feature vectors, scored by inference services, and surfaced through a lightweight operator interface.",
        techStack: ["Python", "FastAPI", "Signal Processing", "ML Models"],
        mediaPlaceholder:
          "Add prototype hardware photos, signal plots, and a quick operator flow demo.",
        resultsAndStatus:
          "Prototype stage with model and data workflow iterating toward more robust validation.",
        nextSteps:
          "Expand calibration sets, improve explainability, and harden traceability exports.",
      },
    },
    {
      slug: "avhita",
      title: "Avhita",
      summary:
        "Remote cardiac monitoring platform with a Flutter patient app, continuous ECG streaming, FastAPI backend, and clinician dashboard for review and abnormal event detection.",
      shortDescription:
        "Health monitoring stack connecting patient signal streams with clinician-facing review tools.",
      status: "In Progress",
      tags: ["Healthcare AI", "ECG", "Flutter", "FastAPI"],
      links: {
        github: undefined,
        liveDemo: undefined,
        videoDemo: undefined,
        caseStudy: "/projects/avhita",
      },
      caseStudy: {
        oneLineSummary:
          "Avhita supports remote ECG workflows from patient data capture to clinician review.",
        problem:
          "Many remote monitoring solutions struggle with continuity, alert reliability, and practical clinician workflow integration.",
        whyItMatters:
          "Better continuous monitoring can improve response times and reduce blind spots between patient check-ins.",
        whatIBuilt:
          "An end-to-end flow with streaming ingestion, backend processing, and a dashboard experience for reviewing abnormal events.",
        architecture:
          "Flutter client streams ECG data to an API layer that stores and processes events before rendering review modules for clinicians.",
        techStack: ["Flutter", "FastAPI", "Postgres", "WebSockets"],
        mediaPlaceholder:
          "Add patient app screenshots, clinician dashboard panels, and streaming pipeline diagrams.",
        resultsAndStatus:
          "Core platform pieces are assembled; active iteration on reliability and reviewer ergonomics.",
        nextSteps:
          "Refine event thresholds, improve monitoring observability, and expand clinician export workflows.",
      },
    },
    {
      slug: "bansuriai",
      title: "BansuriAI",
      summary:
        "Audio ML tutor for bansuri flute players, using pitch and feature extraction to detect off-notes and provide real-time feedback.",
      shortDescription:
        "Interactive audio feedback system for instrumental practice and technique correction.",
      status: "Prototype",
      tags: ["Audio ML", "DSP", "Realtime Feedback", "Education"],
      links: {
        github: undefined,
        liveDemo: undefined,
        videoDemo: undefined,
        caseStudy: "/projects/bansuriai",
      },
      caseStudy: {
        oneLineSummary:
          "BansuriAI provides immediate note-level feedback during flute practice sessions.",
        problem:
          "Learners often need high-frequency feedback loops but cannot always access expert guidance in real time.",
        whyItMatters:
          "Fast correction cycles can accelerate practice quality and reduce bad technique reinforcement.",
        whatIBuilt:
          "A pitch and feature extraction pipeline with feedback cues for off-note detection and session review.",
        architecture:
          "Audio capture and processing modules feed inference logic and then return timing-aligned feedback to the learner interface.",
        techStack: ["Python", "Audio DSP", "Feature Extraction", "ML Inference"],
        mediaPlaceholder:
          "Add practice session waveform overlays and demo clips showing realtime feedback.",
        resultsAndStatus:
          "Prototype demonstrates core tutoring loop; feedback quality tuning is underway.",
        nextSteps:
          "Improve latency, expand raga-aware features, and test with broader learner cohorts.",
      },
    },
  ] as Project[],
  reports: [
    {
      title:
        "Ground-Truth Augmented DER Mapping for Smallholder Energy Planning",
      type: "Technical Report",
      date: "2026",
      abstractPreview:
        "A practical framework for combining geospatial baselines with field evidence to improve distributed energy siting confidence across smallholder contexts.",
      pdfLink: undefined,
      projectLink: "/projects/dhara-vanara-energy-map",
    },
    {
      title:
        "Low-Cost Spectral Signal Capture for Honey Adulteration Screening",
      type: "Research Note",
      date: "2026",
      abstractPreview:
        "Early findings on low-cost NIR signal acquisition and feature pipelines for rapid authenticity risk screening in honey supply workflows.",
      pdfLink: undefined,
      projectLink: "/projects/goldenflow",
    },
  ] as Report[],
  experience: [
    {
      role: "Founder / Builder",
      organization: "Dhara / Vanara Labs",
      period: "2025 - Present",
      location: "Remote",
      summary:
        "Building climate-focused AI systems for field intelligence, geospatial planning, and execution support.",
      tags: ["Climate AI", "Geospatial", "Product Build"],
    },
    {
      role: "Founder",
      organization: "GoldenFlow Labs",
      period: "2025 - Present",
      location: "Remote",
      summary:
        "Developing AI-assisted authenticity screening workflows that connect sensing signals to decision interfaces.",
      tags: ["Spectrometry", "Applied ML", "Quality Tech"],
    },
    {
      role: "AI/ML + Full Stack Builder",
      organization: "Avhita",
      period: "2024 - Present",
      location: "Remote",
      summary:
        "Shipping remote monitoring infrastructure from mobile data capture to backend services and clinician tooling.",
      tags: ["Healthcare AI", "Streaming", "Full Stack"],
    },
    {
      role: "Computer Engineering Student",
      organization: "George Mason University",
      period: "Current",
      location: "Fairfax, VA",
      summary:
        "Focusing on AI systems, software engineering, and building practical products at the hardware-data-software boundary.",
      tags: ["Computer Engineering", "AI Systems"],
    },
  ] as ExperienceItem[],
  videos: [
    {
      title: "Dhara Field-to-Dashboard Demo",
      description: "Ground evidence capture to map intelligence workflow walkthrough.",
      embedUrl: undefined,
    },
    {
      title: "GoldenFlow Spectral Prototype Demo",
      description: "Signal capture and adulteration risk scoring prototype flow.",
      embedUrl: undefined,
    },
    {
      title: "BansuriAI Pitch Feedback Demo",
      description: "Realtime off-note detection and feedback loop demonstration.",
      embedUrl: undefined,
    },
    {
      title: "Avhita ECG Streaming Demo",
      description: "Patient-to-clinician ECG stream and event review experience.",
      embedUrl: undefined,
    },
  ] as DemoVideo[],
  posts: [
    {
      slug: "farm-dossier-pipeline",
      title: "Building a farm dossier pipeline from field data",
      date: "2026-04-01",
      excerpt:
        "Notes on structuring collection, validation, and synthesis layers for farm-level intelligence.",
      readTime: "6 min",
      body: {
        intro:
          "Farm dossiers become useful when field observations, map context, and scoring logic stay tightly linked and auditable.",
        keyPoints: [
          "Define strict evidence schemas before scaling collection.",
          "Treat geospatial joins as product logic, not only data plumbing.",
          "Design reviewer workflows early to reduce downstream rework.",
        ],
        closing:
          "The biggest gains came from tightening feedback loops between field and dashboard teams.",
      },
    },
    {
      slug: "fastapi-postgres-cloud-run",
      title: "Lessons from deploying FastAPI + Postgres on Cloud Run",
      date: "2026-03-11",
      excerpt:
        "Operational notes from packaging backend services for reliability and cost-aware scaling.",
      readTime: "5 min",
      body: {
        intro:
          "Cloud Run can be a strong fit for lean applied AI products when service boundaries and startup behavior are tuned.",
        keyPoints: [
          "Keep cold-start paths minimal and explicit.",
          "Instrument request latency and failure modes from day one.",
          "Model database connection behavior under burst traffic.",
        ],
        closing:
          "Deployment quality is mostly about operational clarity, not just shipping containers.",
      },
    },
    {
      slug: "ai-hardware-data-dashboard",
      title: "Designing AI systems that connect hardware, data, and dashboards",
      date: "2026-02-07",
      excerpt:
        "A practical framing for physical-world AI products where sensing and software must co-evolve.",
      readTime: "7 min",
      body: {
        intro:
          "Physical-world verification systems fail when hardware assumptions and dashboard semantics drift apart.",
        keyPoints: [
          "Make calibration and drift visible in the product UI.",
          "Version signal pipelines with the same discipline as model code.",
          "Use human-in-the-loop review to improve trust and model behavior.",
        ],
        closing:
          "The best systems bridge raw signal truth to decision-ready software without hiding uncertainty.",
      },
    },
  ] as Post[],
  contact: {
    email: "your-email@example.com",
    github: undefined,
    linkedin: undefined,
  },
};

export const getProjectBySlug = (slug: string) =>
  siteData.projects.find((project) => project.slug === slug);

export const getPostBySlug = (slug: string) =>
  siteData.posts.find((post) => post.slug === slug);
