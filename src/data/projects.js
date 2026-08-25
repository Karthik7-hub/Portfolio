/**
 * Featured Projects Data — Vana Karthik
 */
export const mockProjects = [
  {
    id: "project-01",
    index: "01",
    total: "03",
    title: "Real-Time Live Auction System",
    subtitle: "Synchronized Live Bidding Engine",
    category: "Real-Time Distributed Web",
    year: "2025 — Ongoing",
    role: "Full-Stack Developer",
    summary: "A real-time cricket auction platform featuring synchronized live bidding, auction timers, and server-side validation with in-memory undo support and optimized MongoDB read queries.",
    details: [
      "Synchronized live bidding rooms with real-time countdown timers and strict server-side state validation.",
      "Engineered in-memory state rollback/undo support and optimized database query projections for fast reads during live auctions."
    ],
    tech: ["React.js", "Socket.IO", "Node.js", "Express.js", "MongoDB"],
    media: {
      hero: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
      alt: "Real-Time Live Auction System Interface",
      aspect: "16/10",
      caption: "Fig 01 — Synchronized Socket.IO Live Bidding Room & Timer State"
    },
    metrics: [
      { label: "Sync Protocol", value: "Socket.IO" },
      { label: "State Rollback", value: "In-Memory Undo" },
      { label: "DB Read Strategy", value: "Field Projections" }
    ],
    links: {
      demo: "https://the-auctionsystem.vercel.app",
      source: "https://github.com/Karthik7-hub/AUCTIONSYSTEM"
    }
  },
  {
    id: "project-02",
    index: "02",
    total: "03",
    title: "Anand Utsav",
    subtitle: "One Digital Marketplace for Every Celebration",
    category: "Marketplace & ML Search",
    year: "2025",
    role: "Full-Stack & ML Engineer",
    summary: "A unified digital celebration marketplace connecting event vendors with customers, featuring OTP/JWT auth, booking workflows, real-time messaging, and FAISS-powered semantic search.",
    details: [
      "Built a complete event marketplace platform where vendors meet customers with direct bookings and real-time Socket.IO messaging.",
      "Implemented high-accuracy semantic and location search using FAISS, kept synchronized with MongoDB Change Streams."
    ],
    tech: ["React.js", "FastAPI", "FAISS", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    media: {
      hero: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1600&q=80",
      alt: "Anand Utsav Event Marketplace Interface",
      aspect: "16/10",
      caption: "Fig 02 — FAISS Vector Search & MongoDB Change Stream Sync Pipeline"
    },
    metrics: [
      { label: "Semantic Search", value: "FAISS Vector Index" },
      { label: "Index Synchronization", value: "Mongo Change Streams" },
      { label: "Authentication", value: "OTP / JWT" }
    ],
    links: {
      demo: "https://anand-utsav.vercel.app",
      source: "https://github.com/Karthik7-hub/ANAND_UTSAV"
    }
  },
  {
    id: "project-03",
    index: "03",
    total: "03",
    title: "AISS: AI Exam Evaluation System",
    subtitle: "AI-Powered Handwritten Script Evaluation",
    category: "AI Systems & OCR Agents",
    year: "2026 — Ongoing",
    role: "AI Systems Engineer",
    summary: "An automated exam evaluation pipeline utilizing OCR, LangGraph AI agents, and Pinecone RAG to evaluate handwritten answer scripts, paired with a QR-based booklet digitization system.",
    details: [
      "Engineered an automated evaluation workflow using FastAPI, LangGraph multi-agent orchestration, and a Pinecone RAG service to score student responses.",
      "Developed a QR-based booklet digitization pipeline that automatically links scanned handwritten scripts directly to student profiles."
    ],
    tech: ["FastAPI", "LangGraph", "Pinecone", "Express.js", "React.js", "Python"],
    media: {
      hero: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
      alt: "AISS AI Exam Evaluation System Interface",
      aspect: "16/10",
      caption: "Fig 03 — LangGraph RAG Agent Workflow & QR Script Mapping"
    },
    metrics: [
      { label: "AI Orchestration", value: "LangGraph Agents" },
      { label: "RAG Retrieval", value: "Pinecone Vector Store" },
      { label: "Ingestion Pipeline", value: "QR-Linked OCR" }
    ],
    links: {
      demo: "https://aiss-aes-frontend.vercel.app/",
      source: "https://github.com/aissaes/AISS_AES"
    }
  }
];
