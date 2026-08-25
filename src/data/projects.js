/**
 * Featured Projects Data
 * Each project gets its own viewport composition and custom transition choreography.
 */
export const mockProjects = [
  {
    id: "project-01",
    index: "01",
    total: "03",
    title: "Real-Time Collaboration Substrate",
    subtitle: "High-Concurrency CRDT Sync Engine",
    category: "Distributed Systems & UI",
    year: "2026",
    role: "Lead Systems Architect",
    summary: "Architected a local-first peer-to-peer state synchronization engine with WebAssembly-backed conflict resolution and sub-15ms visual frame convergence across geo-distributed clients.",
    details: [
      "Zero-server dependency option utilizing WebRTC data channels and secure cryptographic verification.",
      "Optimistic UI rendering with deterministic rollback queues and frame-accurate timeline scrubbing."
    ],
    tech: ["React", "WebSockets", "CRDTs (Yjs)", "WASM / Rust", "Tailored CSS"],
    media: {
      hero: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=80",
      alt: "Abstract multi-node architectural visualization",
      aspect: "16/10",
      caption: "Fig 01 — Distributed Topology & Client Node State"
    },
    metrics: [
      { label: "Convergence Latency", value: "< 14ms" },
      { label: "Concurrent Peers", value: "10,000+" },
      { label: "Memory Footprint", value: "4.2 MB" }
    ],
    links: {
      demo: "https://example.com/demo-alpha",
      source: "https://github.com/example/crdt-substrate"
    }
  },
  {
    id: "project-02",
    index: "02",
    total: "03",
    title: "Procedural Shader Workbench",
    subtitle: "Node-Based GPU Graphic Synthesizer",
    category: "Creative Computation",
    year: "2025",
    role: "Graphics Engineer & Designer",
    summary: "Created an in-browser visual node graph for compiling WebGL fragments and compute shaders in real time, featuring interactive parameter modulation and live canvas rasterization.",
    details: [
      "Dynamic abstract syntax tree generation with instant compilation to optimized GLSL pipelines.",
      "Custom spring-physics node connection system and hardware-accelerated UI layering."
    ],
    tech: ["WebGL 2.0", "GLSL", "TypeScript", "React", "Canvas API"],
    media: {
      hero: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1600&q=80",
      alt: "Procedural generative fluid shader render",
      aspect: "16/10",
      caption: "Fig 02 — Node Graph Execution & Real-Time Raster"
    },
    metrics: [
      { label: "Render Framerate", value: "60 FPS Stable" },
      { label: "Shader Compilation", value: "12ms JIT" },
      { label: "Built-in Operators", value: "140+ Nodes" }
    ],
    links: {
      demo: "https://example.com/shader-bench",
      source: "https://github.com/example/shader-workbench"
    }
  },
  {
    id: "project-03",
    index: "03",
    total: "03",
    title: "Spatial Audio Interaction Canvas",
    subtitle: "Binaural DSP & Tactile Interface",
    category: "Audio Engineering & Interaction",
    year: "2025",
    role: "Full-Stack & DSP Developer",
    summary: "Built an interactive physical soundscape composer using the Web Audio API and custom DSP filters, translating 2D cursor gestures into 3D spatial acoustic reverberations.",
    details: [
      "Custom convolution reverb algorithms with realistic acoustic modeling of architectural spaces.",
      "Fluid physical gesture tracking with adaptive low-pass filter sweeps."
    ],
    tech: ["Web Audio API", "WebAssembly", "React", "SVG Vectors", "Custom Physics"],
    media: {
      hero: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=80",
      alt: "Architectural soundwave visualization",
      aspect: "16/10",
      caption: "Fig 03 — 3D Spatial Acoustic Coordinate Mapping"
    },
    metrics: [
      { label: "Buffer Underruns", value: "0% @ 48kHz" },
      { label: "Spatial Accuracy", value: "360° Ambisonic" },
      { label: "DSP Latency", value: "5.8ms" }
    ],
    links: {
      demo: "https://example.com/spatial-audio",
      source: "https://github.com/example/spatial-audio-canvas"
    }
  }
];
