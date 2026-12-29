export const PROJECT_CATEGORIES = [
  {
    id: "llm-inference",
    name: "LLM Inference & Optimization",
    description:
      "GPU kernels, sparsity, quantization and memory-bound training on constrained hardware.",
    dotClass: "bg-blue-600",
  },
  {
    id: "generative-vision",
    name: "Generative Modelling & Vision",
    description:
      "Diffusion pipelines, edge deployment and efficient vision models.",
    dotClass: "bg-orange-700",
  },
  {
    id: "applied-ai",
    name: "Applied AI — RAG & Agentic AI",
    description:
      "Retrieval-augmented assistants, agentic workflows and semantic search.",
    dotClass: "bg-violet-600",
  },
] as const;

export type ProjectCategoryId = (typeof PROJECT_CATEGORIES)[number]["id"];

export interface Project {
  title: string;
  subtitle?: string;
  category: ProjectCategoryId;
  description: string[]; // highlights; the first 3 show before "+N more highlights"
  tags: string[];
  github: string; // leave "" to hide the "View on GitHub" link
  liveUrl?: string; // leave "" or omit to hide the "Live App" link
}

export const PROJECTS: Project[] = [
  {
    title: "metalSPARSE",
    subtitle: "2:4 Semi-Structured Sparse GEMV Kernels for Apple Silicon GPUs",
    category: "llm-inference",
    description: [
      "Built the first 2:4 sparse LLM inference engine for Apple GPUs (Metal, C++): GEMV kernels at 96% of memory bandwidth, split-K attention, and a fused decode MLP.",
      "Rebuilt prefill with fused causal flash attention and a 2:4 tile-decompressing GEMM kernel: prefill 0.85× to 0.94× dense, with 2.4× short-generation and 3.2× long-context speedups.",
      "Recovered quality at 50% sparsity with block reconstruction and a jointly trained 4-bit low-rank correction: perplexity 3.01× to 1.34× dense.",
      "Decoded 3.6× faster than PyTorch-MPS on an 8 GB M2, ~1.6× faster than MLX and oMLX on an M4, and 4.45× faster than HuggingFace OPT-1.3B model.",
      "Currently, writing the framework for making metalSPARSE open source.",
    ],
    tags: ["LLM Inference", "Sparsity", "GPU Kernels", "Metal"],
    github: "",
  },
  {
    title: "Sketch-to-Render AI",
    subtitle: "Photorealistic Renders from Hand-Drawn Sketches",
    category: "generative-vision",
    description: [
      "Engineered the CUDA inference path for a ControlNet + Stable Diffusion 1.5 pipeline on HF ZeroGPU: fp16 UNet/ControlNet with an fp32 VAE forward-hook that eliminated fp16 overflow, ~6.5 s/render on local machine; now extending it with Triton kernel fusion (GroupNorm+SiLU, ControlNet residual-add), CUDA Graphs and INT8/FP8 quantization, profiled with Nsight.",
      "Optimized edge inference through ML compilation and quantization: compiled the pipeline to Core ML (chunked UNet, ANE split-einsum attention), 6-bit palettized ControlNet, and moved it from CPU PyTorch onto the Neural Engine, cutting p50 latency 7.5× at 1.95 GB peak memory with no measured quality loss.",
      "Built an automated inference-evaluation harness that traced 87% of latency to one CPU-bound operator and caught a batch-shape bug breaking classifier-free guidance.",
      "Served the app on two inference backends from one codebase (Core ML on Apple Neural Engine for edge, CUDA on ZeroGPU for cloud) using SD 1.5, ControlNet and LCM-LoRA 4-step distillation.",
    ],
    tags: ["Generative AI", "Diffusion", "Edge Inference", "CUDA"],
    github: "",
    liveUrl: "",
  },
  {
    title: "QLoRA-MiniSAM",
    subtitle: "A Quantized LoRA-Adapted Lightweight SAM",
    category: "generative-vision",
    description: [
      "Engineered a high-performance computer vision model for medical image segmentation by distilling SAM-ViT-L (608M params) into a 4-bit NF4-quantized ViT-B, reducing memory footprint by 75%.",
      "Achieved 22 FPS inference on 8GB GPU, a 4.2% Dice improvement over zero-shot SAM via LoRA fine-tuning, and reduced training cost by 90%, enabling interactive clinical deployment.",
    ],
    tags: ["Computer Vision", "Distillation", "QLoRA", "Medical Imaging"],
    github: "",
  },
  {
    title: "Bonsai-LLaVA",
    subtitle: "Memory-Bound VLM Training & Inference Optimization",
    category: "llm-inference",
    description: [
      "Built a 0.59B vision-language model (SigLIP + Qwen2.5-0.5B), 12× smaller than LLaVA-7B; LoRA SFT with 1.7% trainable params.",
      "Profiled GPU memory on 8GB unified memory: traced a 60× slowdown to a swap cliff and fixed it for a 108× speedup (2214 to 20.5 s/step).",
      "Sliced the 152K-vocab LM head off 196 image positions (bit-exact loss and gradients); shape bucketing cut peak memory 1.1GB by reducing graph recompiles.",
      "In progress: fused Triton cross-entropy kernel and INT4 quantized serving on CUDA, benchmarked against PyTorch baselines.",
    ],
    tags: ["VLM", "LoRA", "Memory Optimization", "Triton"],
    github: "",
  },
  {
    title:
      "Hybrid LLM and Agentic RAG Powered E-commerce Customer Support Chatbot",
    category: "applied-ai",
    description: [
      "Designed a modular, Agentic RAG-powered chatbot using Rasa NLU, LangChain, Pinecone vector DB, OpenAI Embedding for advanced retrieval (HyDE + MMR), and DeepSeek-R1 for tool-augmented generation.",
    ],
    tags: ["LLM", "Agentic RAG", "LangChain", "Vector DB"],
    github: "",
  },
  {
    title: "RAG Powered MedBot with Intelligent Query Router for KB & LLM",
    category: "applied-ai",
    description: [
      "Engineered a Rasa-based Medical assistant chatbot powered by RAG (LangChain with Pinecone vector store), routing queries to knowledge base or LLM synthesis based on complexity.",
    ],
    tags: ["LLM", "RAG", "Query Routing", "Rasa"],
    github: "",
  },
  {
    title: "JobMatcher-AI",
    category: "applied-ai",
    description: [
      "Built an end-to-end hybrid search-powered job-matching system for jobseekers, using Mantiks API, SentenceTransformer embeddings, and Pinecone Vector DB.",
    ],
    tags: ["Hybrid Search", "Embeddings", "Vector DB", "NLP"],
    github: "",
  },
];
