export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  youtubeId?: string;
  previewImage?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "vanara",
    title: "Vanara — Agricultural Pest Intelligence",
    description:
      "AI-powered pest detection and residue compliance platform for Indian horticulture exporters. YOLOv8 pest classification from field images, WhatsApp-native reporting for field operators, PostGIS geospatial risk mapping across Andhra Pradesh mango orchards, and ESP32 smart trap integration.",
    tags: ["Python", "YOLOv8", "PostGIS", "Flutter", "FastAPI", "WhatsApp API"],
    youtubeId: "",
    githubUrl: "",
  },
  {
    id: "goldenflow",
    title: "GoldenFlow Labs — NIR Honey Authentication",
    description:
      "Portable NIR spectroscopy + AI system for detecting honey adulteration. 1D-CNN with SE attention (HoneyNIRNet) trained on a proprietary spectral database, ONNX edge export for handheld deployment, LOBO cross-validation, and a provisional patent filed Sept 2025.",
    tags: ["Python", "PyTorch", "ONNX", "1D-CNN", "NIR Spectroscopy", "Edge AI"],
    youtubeId: "",
    githubUrl: "",
  },
  {
    id: "dhara",
    title: "Dhara — Geospatial Field Intelligence",
    description:
      "FastAPI + PostGIS geospatial platform processing Sentinel-2 satellite imagery for crop health monitoring. Integrates Google Earth Engine for NDVI time-series, Supabase backend, and a Flutter mobile app for field data collection.",
    tags: ["FastAPI", "PostGIS", "Sentinel-2", "Google Earth Engine", "Flutter", "Supabase"],
    githubUrl: "",
  },
  {
    id: "avhita",
    title: "Avhita — Cardiac Remote Patient Monitoring",
    description:
      "Full-stack cardiac RPM and EHR platform. ECG AI pipeline (neurokit2, PyTorch, ONNX, MLflow), ABDM/FHIR R4 compliant EHR for the Indian market, Flutter BLE mobile app for ECG patch integration, and a 151-table PostgreSQL schema supporting multi-country billing.",
    tags: ["PyTorch", "ONNX", "FHIR R4", "Flutter", "BLE", "FastAPI", "PostgreSQL"],
    githubUrl: "",
  },
  {
    id: "nasa-smap",
    title: "NASA SMAP Anomaly Detection",
    description:
      "LSTM Autoencoder trained on NASA SMAP soil moisture telemetry data for anomaly detection in satellite sensor streams. Reconstruction-error thresholding for flagging degraded or anomalous readings.",
    tags: ["Python", "PyTorch", "LSTM", "NASA", "Time Series", "Anomaly Detection"],
    githubUrl: "",
  },
];
