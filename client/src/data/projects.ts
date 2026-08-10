export interface Project {
  id: string;
  slug: string;
  title: string;
  year: string;
  type: string;
  image: string;
  award: string;
  summary: string;
  detail: string;
  stack: string[];
  body: string[];
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "pharmachain",
    title: "PHARMACHAIN",
    year: "2026",
    type: "BLOCKCHAIN / HEALTHCARE",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1600&q=85",
    award: "2ND RUNNER UP / DATATHON",
    summary:
      "A blockchain-based system for tracing medicines through the supply chain.",
    detail:
      "Counterfeit medicine is not only a supply problem. It is a problem of trust. PharmaChain explores how an immutable record can make the journey from manufacturer to patient visible.",
    stack: [
      "HYPERLEDGER FABRIC",
      "BLOCKCHAIN",
      "SMART CONTRACTS",
      "QR CODES",
      "ECDSA",
      "SHA-256",
    ],
    body: [
      "PharmaChain records the movement of a medicine across the supply chain, creating a verifiable history from factory to patient.",
      "Each participant receives a digital identity and every important transaction becomes part of a shared ledger rather than disappearing into disconnected systems.",
      "A QR code on the medicine package provides a bridge between the physical object and its digital history.",
      "The system was designed around a simple question: what would happen if trust could be inspected instead of assumed?",
    ],
  },

  {
    id: "02",
    slug: "lost-and-found",
    title: "LOST / FOUND",
    year: "2026",
    type: "DESIGN THINKING / WEB",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=85",
    award: "",
    summary:
      "A human-centred approach to reconnecting people with things they thought were gone.",
    detail:
      "A lost object is a small disruption in someone's day. The system around it should not make that disruption larger.",
    stack: [
      "HTML",
      "CSS",
      "JAVASCRIPT",
      "UX RESEARCH",
      "PROTOTYPING",
    ],
    body: [
      "The Lost & Found project began with a familiar problem: objects disappear, but the process of finding them is often fragmented and difficult to navigate.",
      "The design focuses on reducing friction between the person who lost something and the person who found it.",
      "Rather than treating the problem as a database exercise, the project looks at the emotional and practical distance between an object and its owner.",
    ],
  },

  {
    id: "03",
    slug: "music-analytics",
    title: "LISTENING / DATA",
    year: "2026",
    type: "DATA / MUSIC",
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1600&q=85",
    award: "",
    summary:
      "A personal listening analytics system that turns music history into something observable.",
    detail:
      "Thousands of songs become interesting when they stop being individual moments and begin forming patterns.",
    stack: [
      "PYTHON",
      "PANDAS",
      "NUMPY",
      "DATA VISUALIZATION",
      "API",
    ],
    body: [
      "Music is usually experienced as something intimate and immediate. Data gives it another dimension.",
      "The project explores listening behaviour through statistics, temporal patterns, artists, genres, and recurring habits.",
      "Instead of trying to tell the listener what their music means, the system simply makes the patterns visible and leaves interpretation to the person looking at them.",
    ],
  },

  {
    id: "04",
    slug: "creative-systems",
    title: "CREATIVE SYSTEMS",
    year: "2026",
    type: "VISUAL DESIGN / COMPUTING",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=85",
    award: "3RD RUNNER UP / PROMPT WARS",
    summary:
      "An exploration of the space where computation, visual language, and creative direction meet.",
    detail:
      "Technology is often described through what it can calculate. This project is interested in what it can make people feel.",
    stack: [
      "CANVA",
      "VISUAL DESIGN",
      "PROMPT ENGINEERING",
      "AI",
      "TYPOGRAPHY",
      "ART DIRECTION",
    ],
    body: [
      "The project explores the relationship between generative technology and visual communication.",
      "The goal is not simply to generate an image or automate a design, but to build a visual language around an idea.",
      "It reflects an interest that runs through the rest of the portfolio: technical systems become more interesting when they are treated as things people have to experience, not merely operate.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
