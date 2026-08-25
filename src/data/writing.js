/**
 * Writing, Essays & Technical Notes Data
 */
export const mockWriting = {
  sectionTitle: "Writing & Thoughts",
  index: "07",
  lead: "Essays, architectural retrospectives, and field notes on interaction design and systems engineering.",
  articles: [
    {
      id: "note-01",
      number: "01",
      title: "On the Physicality of Digital Materials",
      publication: "Design & Computation Journal",
      date: "February 2026",
      readTime: "6 min read",
      excerpt: "Why digital software feels lifeless when every animation is reduced to a uniform fade-upward, and how physical metaphors of paper, light, and mass restore tactile satisfaction.",
      topics: ["Interaction Design", "Materiality", "CSS Physics"],
      url: "https://example.com/writing/physicality-of-materials"
    },
    {
      id: "note-02",
      number: "02",
      title: "Architecting Sub-15ms Real-Time Collaboration",
      publication: "Systems Engineering Review",
      date: "November 2025",
      readTime: "11 min read",
      excerpt: "A deep technical dissection of managing high-concurrency document edits using CRDTs, optimistic delta compression, and WebAssembly workers.",
      topics: ["Distributed Systems", "CRDTs", "WASM", "WebRTC"],
      url: "https://example.com/writing/sub-15ms-collaboration"
    },
    {
      id: "note-03",
      number: "03",
      title: "Fluid Typography Curves in Modern Browser Layouts",
      publication: "Frontend Architecture Notes",
      date: "July 2025",
      readTime: "5 min read",
      excerpt: "Moving beyond rigid breakpoints: utilizing viewport clamp functions and geometric progressions to build editorial layouts that scale continuously.",
      topics: ["Typography", "CSS Architecture", "Responsive Design"],
      url: "https://example.com/writing/fluid-typography-curves"
    },
    {
      id: "note-04",
      number: "04",
      title: "What I Learned from a Failed State Sync Pipeline",
      publication: "Post-Mortem & Architecture",
      date: "March 2025",
      readTime: "8 min read",
      excerpt: "An honest exploration of race conditions, clock skew, and boundary failures in our initial peer-to-peer state propagation prototype.",
      topics: ["Retrospective", "Distributed State", "Debugging"],
      url: "https://example.com/writing/failed-state-sync"
    }
  ]
};
