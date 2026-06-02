export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  type: "work" | "education";
  location: string;
  startDate: string;
  endDate: string;
  description?: string;
  highlights: string[];
  logo?: string;
}

export const workExperience: ExperienceEntry[] = [
  {
    id: "gmu-research",
    company: "George Mason University",
    role: "Undergraduate Research Assistant",
    type: "work",
    location: "Fairfax, VA",
    startDate: "Fall 2025",
    endDate: "Present",
    description: "ML research in geospatial intelligence and sensor fusion.",
    highlights: [],
    logo: "/logos/gmu.png",
  },
  {
    id: "goldenflow-founder",
    company: "GoldenFlow Labs",
    role: "Founder",
    type: "work",
    location: "Northern Virginia",
    startDate: "Sep 2025",
    endDate: "Present",
    description:
      "Building portable NIR spectroscopy + AI for honey adulteration detection. Provisional patent filed. 72-mixture pilot study underway with InGaAs hardware.",
    highlights: [
      "Provisional patent filed September 2025",
      "HoneyNIRNet 1D-CNN with ONNX edge export",
    ],
    logo: "/logos/goldenflow.png",
  },
  {
    id: "avhita-cofounder",
    company: "Avhita",
    role: "Co-Founder & ML Engineer",
    type: "work",
    location: "Remote",
    startDate: "Jan 2026",
    endDate: "Present",
    description:
      "Cardiac RPM and EHR platform. FHIR R4 / ABDM-compliant architecture targeting Indian cardiology market.",
    highlights: [],
    logo: "/logos/avhita.png",
  },
];

export const education: ExperienceEntry[] = [
  {
    id: "gmu",
    company: "George Mason University",
    role: "B.S. Computer Engineering",
    type: "education",
    location: "Fairfax, VA",
    startDate: "Aug 2023",
    endDate: "May 2027",
    description: undefined,
    highlights: [
      "Data Structures",
      "Signals & Systems",
      "Embedded Systems",
      "Statistical Analysis",
      "Digital Logic",
    ],
    logo: "/logos/gmu.png",
  },
];

export const skillGroups = [
  { label: "Languages", skills: ["Python", "C", "C++", "Java", "TypeScript", "SQL", "Dart"] },
  { label: "ML / AI", skills: ["PyTorch", "ONNX", "scikit-learn", "YOLOv8", "TensorFlow"] },
  { label: "Geospatial", skills: ["PostGIS", "GEE", "Sentinel-2", "GDAL", "Leaflet"] },
  { label: "Infrastructure", skills: ["FastAPI", "Supabase", "PostgreSQL", "Docker", "Flutter"] },
];
