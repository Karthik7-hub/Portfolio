/**
 * Lab & Technical Studies — Archival Book Volumes
 * Experimental sketches, engineering deep-dives, and architectural explorations.
 */
export const mockExperiments = {
  sectionTitle: "Lab & Technical Studies",
  index: "06",
  lead: "Physical archive of architectural experiments, real-time prototypes, and technical notes from building software.",
  volumes: [
    {
      id: "vol-01",
      number: "VOL. 01",
      title: "Real-Time Bidding State Engine",
      spineTitle: "AUCTION STATE ENGINE",
      category: "REAL-TIME SYNC",
      year: "2025",
      spineWidth: "82px",
      openWidth: "560px",
      height: "410px",
      variant: "charcoal",
      summary: "Exploring server-side state machines to handle concurrent bids, live countdown timer synchronization, and in-memory undo rolls.",
      learned: "In-memory transaction logs with optimistic client updates make high-frequency bidding feel instantaneous without database locks.",
      tags: ["Socket.IO", "Node.js", "State Machines"],
      media: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/Karthik7-hub/AUCTIONSYSTEM"
    },
    {
      id: "vol-02",
      number: "VOL. 02",
      title: "FAISS Vector Search & Change Streams",
      spineTitle: "FAISS VECTOR SEARCH",
      category: "SEMANTIC SEARCH",
      year: "2025",
      spineWidth: "88px",
      openWidth: "580px",
      height: "430px",
      variant: "bone",
      summary: "Connecting high-speed FAISS vector similarity search to MongoDB document updates via real-time Change Stream listeners.",
      learned: "Decoupling vector indexing from primary writes through background event listeners keeps search fast and responsive.",
      tags: ["FAISS", "FastAPI", "MongoDB Streams"],
      media: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/Karthik7-hub/ANAND_UTSAV"
    },
    {
      id: "vol-03",
      number: "VOL. 03",
      title: "LangGraph Multi-Agent Evaluator",
      spineTitle: "LANGGRAPH AGENT GRAPH",
      category: "AI AGENTS",
      year: "2026",
      spineWidth: "80px",
      openWidth: "560px",
      height: "395px",
      variant: "charcoal",
      summary: "Orchestrating multi-step AI evaluation workflows with LangGraph and Pinecone RAG to score handwritten student answers against rubrics.",
      learned: "Breaking scoring into discrete, specialized agent nodes with validation checkpoints produces far more reliable evaluations than monolithic prompts.",
      tags: ["LangGraph", "Pinecone", "Python"],
      media: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/aissaes/AISS_AES"
    },
    {
      id: "vol-04",
      number: "VOL. 04",
      title: "QR Script Computer Vision Ingestion",
      spineTitle: "QR SCRIPT DIGITIZATION",
      category: "INGESTION PIPELINE",
      year: "2026",
      spineWidth: "86px",
      openWidth: "570px",
      height: "420px",
      variant: "bone",
      summary: "Automating the physical-to-digital booklet workflow by detecting QR codes on physical answer sheets and mapping them to student profiles.",
      learned: "Image pre-processing with adaptive thresholding ensures consistent QR code detection even with varying scan qualities and lighting.",
      tags: ["OCR", "Computer Vision", "FastAPI"],
      media: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/aissaes/AISS_AES"
    },
    {
      id: "vol-05",
      number: "VOL. 05",
      title: "Algorithmic Complexity & Graph Traversals",
      spineTitle: "DSA BENCHMARKS",
      category: "CORE ALGORITHMS",
      year: "2025",
      spineWidth: "82px",
      openWidth: "560px",
      height: "405px",
      variant: "charcoal",
      summary: "Exploring cache locality, graph traversal optimizations, and dynamic programming patterns across 350+ competitive programming challenges.",
      learned: "Writing clean, modular algorithmic solutions under timed contest conditions builds an intuitive reflex for production code performance.",
      tags: ["C++", "Algorithms", "Optimization"],
      media: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
      link: "https://github.com/Karthik7-hub"
    }
  ]
};
