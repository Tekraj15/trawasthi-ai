export interface Project {
  title: string;
  description: string[];
  tags: string[];
  github: string; // leave "" to hide the "View on GitHub" link
}

export const PROJECTS: Project[] = [
  {
    title:
      "Hybrid LLM and Agentic RAG Powered E-commerce Customer Support Chatbot",
    description: [
      "Designed a modular, Agentic RAG-powered chatbot using Rasa NLU, LangChain, Pinecone vector DB, OpenAI Embedding for advanced retrieval (HyDE + MMR), and DeepSeek-R1 for tool-augmented generation.",
    ],
    tags: ["LLM", "Agentic RAG", "LangChain", "Vector DB"],
    github: "",
  },
  {
    title: "RAG Powered MedBot with Intelligent Query Router for KB & LLM",
    description: [
      "Engineered a Rasa-based Medical assistant chatbot powered by RAG (LangChain with Pinecone vector store), routing queries to knowledge base or LLM synthesis based on complexity.",
    ],
    tags: ["LLM", "RAG", "Query Routing", "Rasa"],
    github: "",
  },
  {
    title: "QLoRA-MiniSAM - A Quantized LoRA-Adapted Lightweight SAM",
    description: [
      "Developed a 4-bit quantized, LoRA-adapted lightweight Segment Anything Model (SAM) using ViT-B, enabling real-time medical image segmentation with >30 FPS on consumer GPUs and less than 6 GB VRAM.",
    ],
    tags: ["Computer Vision", "QLoRA", "Quantization", "Medical Imaging"],
    github: "",
  },
  {
    title: "JobMatcher-AI",
    description: [
      "Built an end-to-end hybrid search-powered job-matching system for jobseekers, using Mantiks API, SentenceTransformer embeddings, and Pinecone Vector DB.",
    ],
    tags: ["Hybrid Search", "Embeddings", "Vector DB", "NLP"],
    github: "",
  },
  {
    title:
      "Real-Time Sign Language Recognition System Using Deep NN Architecture",
    description: [
      "Built a SOTA computer vision-powered web app (in Flask) for American Sign Language recognition using the integration of Single Shot Detector (SSD) and MobileNetv2 models, employed with Transfer Learning.",
    ],
    tags: ["Computer Vision", "Deep Learning", "Transfer Learning"],
    github: "",
  },
  {
    title: "Cognitune",
    description: [
      "All-in-one platform for LLMOps, featuring distributed data processing, multi-GPU fine-tuning, dynamic evaluation, and one-click high-throughput API deployment. ",
    ],
    tags: ["LLMOps", "Fine-tuning", "Distributed Training", "Model Deployment"],
    github: "",
  },
];
