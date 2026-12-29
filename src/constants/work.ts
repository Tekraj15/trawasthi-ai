import IncedoLogo from "../assets/incedo-inc.jpg";
import CollaberaDigitalLogo from "../assets/collabera-digital.jpeg";
import BungeeTechLogo from "../assets/bungee-tech.jpeg";
import AnthologyResearchLogo from "../assets/anthology-research.webp";
import FeatherflowLogo from "../assets/featherflow.webp";
export interface WorkItem {
  id: number;
  company: string;
  jobTitle: string;
  description: string[];
  dateRange: string;
  mode: "On Site" | "Remote" | "Hybrid";
  location?: string;
  tag?: string;
  logo?: string; // path to image; initials are shown when omitted
  showLink?: boolean;
}

export const WORK_EXPERIENCE: WorkItem[] = [
  {
    id: 1,
    company: "Anthology Research",
    jobTitle: "ML Research Fellowship",
    description: [
      "Built the solutions for LLM Inference and Kernel Optimization research problems on Nvidia CUDA and Triton.",
    ],
    dateRange: "Oct 2026 – Dec 2026",
    mode: "Remote",
    location: "San Francisco, USA",
    logo: AnthologyResearchLogo,
  },
  {
    id: 2,
    company: "Featherflow",
    jobTitle: "AI Engineer (Working Student)",
    description: [
      "Led the design, development, and deployment of an end-to-end LLM Pipeline with a multi-agent generation pipeline in LangGraph producing 9-chapter consulting reports; cut generation time by nearly 3 times (from 27 min to 10 min) using wave-parallel orchestration and batched embeddings.",
      "Built a two-stage advanced RAG system (with cross-encoder reranking) with per-tenant isolation, plus a grounded Deep Research pipeline using Gemini and Claude models, and human-in-the-loop (HITL) review.",
      "Engineered an LLM-as-a-Judge evaluation framework (11 judges, 40+ deterministic checks) and dual-detector repair loop that structurally eliminated hallucinations and reclaimed 19% wasted runtime.",
      "Instrumented self-hosted Langfuse for end-to-end LLMOps tracing (tokens, cost, latency, prompts) and halved output token consumption on complex chapters through deterministic engines.",
      "Owned GCP infrastructure via Terraform (Cloud Run, Cloud SQL, Pub/Sub), scaling API concurrency from 1 to 5 instances with ephemeral Pub/Sub subscriptions.",
    ],
    dateRange: "May 2026 – Oct 2026",
    mode: "Remote",
    location: "Germany",
    logo: FeatherflowLogo,
  },
  {
    id: 3,
    company: "Incedo Inc",
    jobTitle: "Senior Data Engineer",
    description: [
      "Led the migration of Roche data warehouse from AWS to Snowflake, accelerating customer analytics and reducing monthly API operation and ad-hoc query costs by 28–30%.",
      " Built MLOps experiment tracking pipeline (MLFlow, DagsHub) to analyze model performance and user feedback for Roche Medicine sales.",
      "Optimized PySpark ETL pipeline using Adaptive Query Execution(AQE) and Cache/Persist strategy on 350 GB+ datasets: reduced runtime by 2.5 times and shuffle volume 70%.",
    ],
    dateRange: "March 2024 – Oct 2024",
    mode: "On Site",
    logo: IncedoLogo,
  },
  {
    id: 4,
    company: "Collabera Digital(Client - ZS Associates)",
    jobTitle: "Data Engineer",
    description: [
      "Migrated the legacy Oracle Data warehouse to Snowflake and introduced configurable features, resulting in 32-35% faster data availability.",
      "Automated Snowflake Materialized View refresh using Stored Proc, resulting in 1.5x faster data availability.",
      "Orchestrated ETL workflows using Airflow, and automated infra provisioning with Terraform.",
    ],
    dateRange: "July 2023 – March 2024",
    mode: "On Site",
    logo: CollaberaDigitalLogo,
  },
  {
    id: 5,
    company: "Bungee Tech",
    jobTitle: "Data and ML Engineer",
    description: [
      " Developed an ML-powered product category segmentation using SentenceTransformer model, enhancing assortment segmentation accuracy by nearly 25%.",
      "Orchestrated ML workflows and experiment tracking for retail price matching model using MLflow and DagsHub",
      "Automated client onboarding and catalog ingestion pipeline using Python, PySpark, and AWS, reducing manual onboarding effort by 40%.",
    ],
    dateRange: "June 2021 – April 2023",
    mode: "On Site",
    logo: BungeeTechLogo,
    showLink: true,
  },
];
