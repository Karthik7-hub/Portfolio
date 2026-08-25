/**
 * Profile and Personal Identity Data
 * Edit this file to replace mock personal data with your real information.
 */
export const mockProfile = {
  name: "Alex Mercer",
  title: "Software Designer & Systems Engineer",
  location: "San Francisco, California",
  availability: "Available for select collaborations (Q3 2026)",
  
  hero: {
    tagline: "Personal Monograph & Selected Works",
    statementTop: "BUILDING SOFTWARE",
    statementMid: "THAT FEELS PHYSICAL,",
    statementBot: "REACTIVE & ALIVE.",
    subtext: "Exploring the boundary between distributed systems architecture, tactile graphic interfaces, and high-frame-rate interaction design.",
    portrait: {
      url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80",
      alt: "Monochrome portrait study",
      caption: "Alex Mercer — San Francisco Studio"
    }
  },

  about: {
    index: "02",
    sectionTitle: "About & Perspective",
    lead: "I work at the intersection of systems engineering, interactive typography, and tactile digital surfaces.",
    paragraphs: [
      "Rather than treating software as a static sequence of flat cards, I explore how computation can feel like a responsive physical environment—where materials have weight, layers interact with optical depth, and transitions feel choreographed rather than automated.",
      "My work spans real-time distributed collaboration protocols, GPU-accelerated canvas interfaces, and high-precision frontend architecture crafted with deliberate restraint."
    ],
    tenets: [
      {
        number: "01",
        title: "Materiality",
        description: "Surfaces, paper layers, and translucent planes should move with physical logic and intentional inertia."
      },
      {
        number: "02",
        title: "Sub-16ms Fidelity",
        description: "Interaction without perceived latency transforms software from a tool into an extension of thought."
      },
      {
        number: "03",
        title: "Editorial Restraint",
        description: "Generous whitespace, architectural typography, and rigorous layout hierarchy over decorative noise."
      }
    ]
  },

  contact: {
    index: "08",
    sectionTitle: "Contact",
    heading: "Let's build something exceptional together.",
    subtext: "Whether you are looking to architect a new high-performance system, design a tactile product, or explore experimental interfaces—I'd love to talk.",
    email: "alex.mercer@example.com",
    socials: [
      { label: "GitHub", handle: "@alexmercer", url: "https://github.com" },
      { label: "LinkedIn", handle: "in/alexmercer", url: "https://linkedin.com" },
      { label: "Twitter / X", handle: "@alexmercer_dev", url: "https://twitter.com" },
      { label: "ReadCV", handle: "read.cv/alexmercer", url: "https://read.cv" }
    ],
    colophon: "Designed as an editorial monograph. Crafted with React, GSAP, and Custom CSS."
  }
};
