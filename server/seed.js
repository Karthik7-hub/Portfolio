import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { Profile } from './models/Profile.js';
import { Project } from './models/Project.js';
import { Experience } from './models/Experience.js';
import { Skill } from './models/Skill.js';
import { Lab } from './models/Lab.js';
import { Article } from './models/Article.js';

export const seedDatabase = async () => {
  console.log('[Seed] Checking database collections...');

  const defaultProfileData = {
    name: "Vana Karthik",
    title: "NIT Raipur Undergraduate",
    location: "Srikakulam, Andhra Pradesh, India",
    availability: "Open for internships / opportunities",
    brandYear: "2026",
    hero: {
      tagline: "Personal Monograph & Selected Works",
      statementTop: "BUILD SOMETHING",
      statementMid: "THEN LEARN",
      statementAlt: "FOR IT",
      statementBot: "FROM IT",
      subtext: "Computer Science undergraduate building software, experimenting with real-time systems, and learning from every project.",
      portrait: {
        url: "/karthik_portrait.jpg",
        alt: "Portrait of Vana Karthik",
        caption: "Vana Karthik — Srikakulam / NIT Raipur"
      }
    },
    about: {
      index: "02",
      sectionTitle: "About & Perspective",
      heading: "Build. Learn. Repeat.",
      lead: "I like building things, figuring out how they work, and making things easier for people.",
      paragraphs: [
        "Rather than just reading theory, I learn by building software from scratch. When something breaks or a bug shows up, I get curious about why it happened. Most of the time, fixing the problem teaches me something new."
      ],
      tenetsHeader: "CORE PRINCIPLES",
      tenets: [
        {
          number: "01",
          title: "Learn from building",
          description: "I understand things better when I build them. I learn by trying things, running into problems, and figuring out how to fix them."
        },
        {
          number: "02",
          title: "Build for real users",
          description: "Software feels good when someone actually uses what I built and likes it. Their feedback gives me something new to learn and improve."
        },
        {
          number: "03",
          title: "Make things easier",
          description: "I like finding problems that make things harder than they need to be, then building something that makes them simpler."
        }
      ]
    },
    navigation: [
      { index: "01", label: "Intro", target: "#intro" },
      { index: "02", label: "About", target: "#about" },
      { index: "03", label: "Work", target: "#work" },
      { index: "04", label: "Experience", target: "#experience" },
      { index: "05", label: "Skills", target: "#practice" },
      { index: "06", label: "Lab", target: "#lab" },
      { index: "07", label: "Writing", target: "#writing" },
      { index: "08", label: "Contact", target: "#contact" }
    ],
    sections: {
      intro: {
        index: "01",
        header: "ARCHIVE",
        category: "NIT Raipur Undergraduate",
        footer: "01 // MONOGRAPH ENTRANCE",
        hint: "SCROLL TO UNFURL SCENE 02 ↓"
      },
      about: {
        index: "02",
        header: "PERSPECTIVE",
        category: "PHILOSOPHY & CRAFT",
        footer: "02 // MONOGRAPH PERSPECTIVE",
        hint: "SCROLL TO UNFURL SCENE 03 ↓"
      },
      work: {
        index: "03",
        header: "SELECTED WORKS",
        category: "FEATURED MONOGRAPH",
        footer: "03 // FEATURED MONOGRAPH",
        hint: "DRAG CAPSULE OR CLICK TO NAVIGATE ↓"
      },
      experience: {
        index: "04",
        header: "CAREER CHRONOLOGY",
        category: "CHRONOLOGY DIAL",
        footer: "04 // ROTARY CHRONOLOGY DIAL",
        hint: "SCROLL TO ROTATE CAREER DIAL ↻"
      },
      practice: {
        index: "05",
        header: "PRACTICES & DISCIPLINES",
        category: "TYPE SPECIMENS // DESK SURFACE",
        footer: "CURATED ARTIFACTS",
        hint: "HOVER SPECIMEN TO REVEAL TECHNICAL SPECIFICATION ↓",
        watermark: "SPECIMENS",
        usedInTag: "USED IN"
      },
      lab: {
        index: "06",
        header: "LAB & VISUAL STUDIES",
        category: "ARCHIVAL NOTEBOOK VOLUMES",
        footer: "PHYSICAL ARCHIVE",
        hint: "HOVER OR CLICK ANY VOLUME TO INSPECT ↓",
        buttonText: "Launch Interactive Study"
      },
      writing: {
        index: "07",
        header: "WRITING & NOTES",
        category: "LOOSE EDITORIAL SHEETS",
        title: "Writing & Notes",
        lead: "Notes on systems, interfaces, experiments, and things I learned while building them.",
        footer: "EDITORIAL ESSAYS",
        hint: "HOVER ANY ARTICLE TO INSPECT FOLIO ↓",
        articlePrefix: "ARCHIVAL ARTICLE"
      },
      contact: {
        index: "08",
        header: "CONCLUSION",
        category: "THE LAST DESK // PHYSICAL WORKSPACE",
        footer: "END OF MONOGRAPH // THE LAST DESK",
        hint: "SCROLL TOP TO RESTART ↑"
      }
    },
    footer: {
      copyright: "© 2026 Vana Karthik. All rights reserved.",
      colophon: "Designed & Engineered with physical material metaphors.",
      edition: "Vol. 2026 Monograph Edition",
      credits: "Crafted with React, GSAP & Node.js",
      status: "NIT Raipur // Available for Opportunities",
      timezone: "IST (UTC+5:30) • Srikakulam, India",
      navLabel: "Personal Monograph & Selected Works"
    },
    contact: {
      index: "08",
      sectionTitle: "Contact",
      heading: "Have a problem? Give me one.",
      subtext: "Whether you have an interesting challenge to solve, want to collaborate on a project, or just want to say hi—drop me an email.",
      email: "vkarthik4321@gmail.com",
      handwrittenNote: "drop me a line",
      notesLog: "• Auction timers synced\n• FAISS embeddings verified\n• learn by building",
      notesTag: "NOTES // LOG",
      callingCard: {
        tag: "STUDIO DISPATCH",
        year: "2026",
        role: "Design & Systems",
        direct: "Direct Inquiry Line",
        buttonText: "Mail Dispatch"
      },
      socials: [
        { label: "GitHub", handle: "Karthik7-hub", url: "https://github.com/Karthik7-hub" },
        { label: "LinkedIn", handle: "in/vana-karthik", url: "https://www.linkedin.com/in/vana-karthik-36aa25290" }
      ],
      colophon: "Follow me on these platforms for updates, projects, and insights."
    }
  };

  // 1. Profile
  const existingProfile = await Profile.findOne();
  if (!existingProfile) {
    await Profile.create(defaultProfileData);
    console.log('[Seed] Profile created.');
  } else {
    await Profile.updateOne({ _id: existingProfile._id }, { $set: defaultProfileData });
    console.log('[Seed] Profile updated with full footers, SEO, navigation, and section HUDs.');
  }

  // 2. Projects
  const defaultProjects = [
    {
      slug: "live-auction-system",
      index: "01",
      total: "04",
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
      },
      featured: true,
      status: "published",
      order: 1
    },
    {
      slug: "anand-utsav",
      index: "02",
      total: "04",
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
      },
      featured: true,
      status: "published",
      order: 2
    },
    {
      slug: "lanarcade",
      index: "03",
      total: "04",
      title: "LanArcade: Local Multiplayer Arcade",
      subtitle: "Offline-First Host Engine & WebSocket Broker",
      category: "Distributed Mesh & Real-Time Systems",
      year: "2026 — v1.0.5",
      role: "Systems & Engine Architect",
      summary: "An offline-first local multiplayer arcade platform designed for trains, road trips, and dead zones. One device hosts an authoritative QuickJS game engine and local WebSocket broker over Wi-Fi hotspots, allowing nearby phones to join instantly via web browsers with zero internet or accounts.",
      details: [
        "Engineered a host-authoritative game runtime in Flutter using embedded QuickJS to execute deterministic JavaScript game logic (UNO, Project Coop) completely offline.",
        "Built an ad-hoc local discovery and low-latency state synchronization bridge combining mDNS, local HTTP asset serving (shelf), and WebSocket broadcasts over local Wi-Fi."
      ],
      tech: ["Flutter", "Dart", "WebSockets", "QuickJS", "React.js", "SQLite (Drift)", "mDNS"],
      media: {
        hero: "https://ik.imagekit.io/captain0795/portfolio_assets/lan_arcade_hero.jpg",
        alt: "LanArcade Offline Local Multiplayer Platform Interface",
        aspect: "16/9",
        caption: "Fig 03 — Host-Authoritative QuickJS Game Kernel & Local WebSocket Broadcast Grid"
      },
      metrics: [
        { label: "Host Architecture", value: "Authoritative QuickJS" },
        { label: "Sync Protocol", value: "Local WebSockets" },
        { label: "Cloud Dependency", value: "0% (Offline-First)" }
      ],
      links: {
        demo: "https://github.com/Karthik7-hub/LanArcade/releases/tag/v1.0.5",
        source: "https://github.com/Karthik7-hub/LanArcade"
      },
      featured: true,
      status: "published",
      order: 3
    },
    {
      slug: "aiss-exam-evaluation",
      index: "04",
      total: "04",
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
        caption: "Fig 04 — LangGraph RAG Agent Workflow & QR Script Mapping"
      },
      metrics: [
        { label: "AI Orchestration", value: "LangGraph Agents" },
        { label: "RAG Retrieval", value: "Pinecone Vector Store" },
        { label: "Ingestion Pipeline", value: "QR-Linked OCR" }
      ],
      links: {
        demo: "https://aiss-aes-frontend.vercel.app/",
        source: "https://github.com/aissaes/AISS_AES"
      },
      featured: true,
      status: "published",
      order: 4
    }
  ];

  for (const proj of defaultProjects) {
    await Project.findOneAndUpdate(
      { slug: proj.slug },
      { $set: proj },
      { upsert: true, new: true }
    );
  }
  console.log('[Seed] Projects synced & updated (4 projects).');

  // 3. Experience
  const expCount = await Experience.countDocuments();
  if (expCount === 0) {
    await Experience.insertMany([
      {
        period: "2026",
        year: "2026",
        role: "Core Coordinator — Eclectika",
        company: "Sanskriti Club, NIT Raipur",
        location: "Raipur, Chhattisgarh",
        description: "Directed a 25-member coordinator team managing operations, security logistics, and resource allocation across 5 sub-committees for NIT Raipur's annual cultural festival serving 1,000+ attendees.",
        highlights: [
          "Supervised 25 coordinators and 5 sub-committees to execute festival operations smoothly.",
          "Managed on-ground logistics, venue coordination, and attendee safety for 1,000+ visitors."
        ],
        tech: ["Team Leadership", "Operations", "Resource Allocation", "Event Logistics"],
        order: 1,
        status: "published"
      },
      {
        period: "2024 — 2025",
        year: "2025",
        role: "Competitive Problem Solving",
        company: "LeetCode · CodeChef · Codeforces",
        location: "Online Contests",
        description: "Solved 350+ algorithmic challenges across platforms; achieved 3-Star status on CodeChef with a peak rating of 1628 through timed contests.",
        highlights: [
          "Solved 350+ data structures and algorithmic challenges.",
          "Achieved 1628 peak rating (3-Star) on CodeChef in timed competitive programming contests."
        ],
        tech: ["C++", "Data Structures", "Algorithms", "Optimization"],
        order: 2,
        status: "published"
      },
      {
        period: "2023 — 2027",
        year: "2024",
        role: "B.Tech in Computer Science and Engineering",
        company: "National Institute of Technology Raipur",
        location: "Raipur, Chhattisgarh",
        description: "Pursuing Bachelor of Technology in Computer Science & Engineering (CGPA: 7.84 / 10), building a deep foundation in core computer science, systems, and full-stack development.",
        highlights: [
          "Current CGPA: 7.84 / 10.0.",
          "Core Coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks."
        ],
        tech: ["C++", "Python", "SQL", "DBMS", "Operating Systems", "Computer Networks"],
        order: 3,
        status: "published"
      }
    ]);
    console.log('[Seed] Experience created.');
  }

  // 4. Skills
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany([
      {
        keyId: "specimen-react",
        name: "React.js & Next.js",
        category: "FRONTEND FRAMEWORKS",
        tag: "SPECIMEN // 01",
        variant: "bone",
        rotation: -4.5,
        top: "7%",
        left: "5%",
        width: "215px",
        annotation: "Interactive & Responsive UIs",
        summary: "Building fast, reactive client interfaces, managing state smoothly, and crafting intuitive component hierarchies.",
        projects: "Auction System · Anand Utsav · AISS",
        order: 1,
        status: "published"
      },
      {
        keyId: "specimen-fastapi",
        name: "FastAPI & Python",
        category: "AI & BACKEND SERVICES",
        tag: "SPECIMEN // 02",
        variant: "charcoal",
        rotation: 3.5,
        top: "5%",
        left: "37%",
        width: "195px",
        annotation: "Async REST & AI Endpoints",
        summary: "Asynchronous APIs, clean schema validation with Pydantic, and fast Python model inference pipelines.",
        projects: "AISS Evaluation · Anand Utsav",
        order: 2,
        status: "published"
      },
      {
        keyId: "specimen-langgraph",
        name: "LangGraph & AI Agents",
        category: "AI AGENTS & WORKFLOWS",
        tag: "SPECIMEN // 03",
        variant: "ivory",
        rotation: -3,
        top: "8%",
        left: "70%",
        width: "210px",
        annotation: "Multi-Step Evaluation Graphs",
        summary: "Stateful agent loops, structured evaluation workflows, and combining OCR with language model agents.",
        projects: "AISS Exam Evaluation System",
        order: 3,
        status: "published"
      },
      {
        keyId: "specimen-faiss",
        name: "FAISS & Pinecone",
        category: "VECTOR SEARCH",
        tag: "SPECIMEN // 04",
        variant: "charcoal",
        rotation: 5,
        top: "35%",
        left: "3%",
        width: "215px",
        annotation: "Semantic Retrieval & Indexing",
        summary: "High-speed vector similarity indexing, embedding search, and real-time synchronization with primary databases.",
        projects: "Anand Utsav · AISS Evaluation",
        order: 4,
        status: "published"
      },
      {
        keyId: "specimen-socketio",
        name: "Socket.IO & WebSockets",
        category: "REAL-TIME SYNC",
        tag: "SPECIMEN // 05",
        variant: "bone",
        rotation: -5.5,
        top: "27%",
        left: "48%",
        width: "205px",
        annotation: "Live Events & Shared Timers",
        summary: "Low-latency bidirectional event channels, synchronized live bidding states, and instant room broadcasts.",
        projects: "Real-Time Live Auction System",
        order: 5,
        status: "published"
      },
      {
        keyId: "specimen-mongodb",
        name: "MongoDB & MySQL",
        category: "DATA PERSISTENCE",
        tag: "SPECIMEN // 06",
        variant: "charcoal",
        rotation: 2.5,
        top: "32%",
        left: "76%",
        width: "215px",
        annotation: "Change Streams & Query Tuning",
        summary: "Document data models, relational schema design, query projection optimization, and real-time change stream listeners.",
        projects: "Auction System · Anand Utsav",
        order: 6,
        status: "published"
      },
      {
        keyId: "specimen-cpp",
        name: "C++ & Core Algorithms",
        category: "PROBLEM SOLVING",
        tag: "SPECIMEN // 07",
        variant: "ivory",
        rotation: -4,
        top: "60%",
        left: "12%",
        width: "225px",
        annotation: "Data Structures & Contests",
        summary: "Strong intuition for time and space complexity, graph algorithms, dynamic programming, and competitive contests.",
        projects: "350+ Problems · 3★ CodeChef",
        order: 7,
        status: "published"
      },
      {
        keyId: "specimen-node",
        name: "Node.js & Express.js",
        category: "SERVER RUNTIMES",
        tag: "SPECIMEN // 08",
        variant: "bone",
        rotation: 4.5,
        top: "54%",
        left: "42%",
        width: "220px",
        annotation: "Server Logic & Middleware",
        summary: "REST API architectures, JWT authentication, server-side validation, and integrating real-time backends.",
        projects: "Auction System · Anand Utsav",
        order: 8,
        status: "published"
      },
      {
        keyId: "specimen-tailwind",
        name: "Tailwind CSS & Web UI",
        category: "INTERFACE DESIGN",
        tag: "SPECIMEN // 09",
        variant: "charcoal",
        rotation: -2.5,
        top: "56%",
        left: "69%",
        width: "215px",
        annotation: "Clean & Intuitive Styling",
        summary: "Crafting modern, accessible layouts, responsive typography, and tactile UI details that feel good to use.",
        projects: "All Full-Stack Web Projects",
        order: 9,
        status: "published"
      }
    ]);
    console.log('[Seed] Skills created.');
  }

  // 5. Lab
  const labCount = await Lab.countDocuments();
  if (labCount === 0) {
    await Lab.insertMany([
      {
        keyId: "vol-01",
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
        link: "https://github.com/Karthik7-hub/AUCTIONSYSTEM",
        order: 1,
        status: "published"
      },
      {
        keyId: "vol-02",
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
        link: "https://github.com/Karthik7-hub/ANAND_UTSAV",
        order: 2,
        status: "published"
      },
      {
        keyId: "vol-03",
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
        link: "https://github.com/aissaes/AISS_AES",
        order: 3,
        status: "published"
      },
      {
        keyId: "vol-04",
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
        link: "https://github.com/aissaes/AISS_AES",
        order: 4,
        status: "published"
      },
      {
        keyId: "vol-05",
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
        link: "https://github.com/Karthik7-hub",
        order: 5,
        status: "published"
      }
    ]);
    console.log('[Seed] Lab volumes created.');
  }

  // 6. Articles / Writing
  const defaultArticles = [
    {
      slug: "realtime-bidding-socketio",
      number: "01",
      title: "Building Real-Time Bidding Systems with Socket.IO",
      publication: "Engineering Notes",
      date: "Upcoming",
      readTime: "5 min read",
      excerpt: "Handling synchronized auction timers, managing in-memory state rollbacks, and avoiding write locks during high-traffic live bidding sessions.",
      topics: ["WebSockets", "Socket.IO", "Real-Time", "Node.js"],
      url: "https://github.com/Karthik7-hub/AUCTIONSYSTEM",
      order: 1,
      status: "published"
    },
    {
      slug: "faiss-change-streams",
      number: "02",
      title: "Syncing MongoDB Change Streams with FAISS Vector Indexes",
      publication: "Architecture Notes",
      date: "Upcoming",
      readTime: "6 min read",
      excerpt: "How to build an event-driven synchronization bridge that reflects database document updates in semantic vector search indexes in near real-time.",
      topics: ["FAISS", "Vector Search", "MongoDB", "FastAPI"],
      url: "https://github.com/Karthik7-hub/ANAND_UTSAV",
      order: 2,
      status: "published"
    },
    {
      slug: "ai-exam-evaluation-pipeline",
      number: "03",
      title: "Lessons from Building an AI Exam Evaluation Pipeline",
      publication: "AI & Systems",
      date: "Upcoming",
      readTime: "7 min read",
      excerpt: "Designing multi-agent evaluation workflows with LangGraph and Pinecone RAG to score handwritten scripts with consistent rubric alignment.",
      topics: ["LangGraph", "RAG", "Pinecone", "AI Agents"],
      url: "https://github.com/aissaes/AISS_AES",
      order: 3,
      status: "published"
    },
    {
      slug: "algorithmic-problem-solving-insights",
      number: "04",
      title: "What 350+ Algorithmic Problems Taught Me About Clean Code",
      publication: "Reflections",
      date: "Upcoming",
      readTime: "4 min read",
      excerpt: "Why competitive programming isn't just about speed—it's about building intuition for edge cases, memory limits, and simple abstractions.",
      topics: ["C++", "Competitive Programming", "DSA", "Problem Solving"],
      url: "https://github.com/Karthik7-hub",
      order: 4,
      status: "published"
    },
    {
      slug: "offline-first-local-multiplayer-trains",
      number: "05",
      title: "Building an Offline-First Local Multiplayer Arcade for Trains & Dead Zones",
      publication: "Architecture Notes",
      date: "Upcoming",
      readTime: "5 min read",
      excerpt: "How to turn nearby phones into an instant zero-cloud local arcade over Wi-Fi hotspots when traveling through internet dead zones, using host-authoritative QuickJS engines.",
      topics: ["Flutter", "Offline-First", "WebSockets", "QuickJS", "Game Architecture"],
      url: "https://github.com/Karthik7-hub/LanArcade",
      order: 5,
      status: "published"
    }
  ];

  for (const art of defaultArticles) {
    await Article.findOneAndUpdate(
      { slug: art.slug },
      { $set: art },
      { upsert: true, new: true }
    );
  }
  console.log('[Seed] Articles synced & updated (5 articles).');

  console.log('[Seed] Seeding completed.');
};

// If run directly via node seed.js
if (process.argv[1]?.endsWith('seed.js')) {
  (async () => {
    await connectDB();
    await seedDatabase();
    process.exit(0);
  })();
}
