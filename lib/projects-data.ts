import { Car, Factory, ShieldCheck } from "@phosphor-icons/react"
import type { Icon } from "@phosphor-icons/react"

export type ProjectEntry = {
  title: string
  category: string
  status: string
  summary: string
  impact: string
  liveUrl?: string
  repoLinks?: readonly {
    label: string
    href: string
  }[]
  imageSrc?: string
  imageAlt?: string
  tags: readonly string[]
  highlights: readonly string[]
  Icon: Icon
}

/**
 * Featured projects aligned with `public/mohamed-elgedawy-frontend.pdf`.
 */
export const projectEntries: readonly ProjectEntry[] = [
  {
    title: "Auto Power",
    category: "Car Dealership & Showcase Platform",
    status: "Live",
    summary:
      "A modern automotive platform showcasing multiple car brands with responsive UI and optimized performance for seamless browsing.",
    impact:
      "Structured layouts, fast navigation, and SEO-friendly pages that improve visibility and conversion for dealership operations.",
    liveUrl: "https://autopower.sa",
    imageSrc: "/projects/auto-power-showcase.png",
    imageAlt: "Auto Power car dealership platform screenshot",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Zod"],
    highlights: [
      "Developed a modern automotive platform showcasing multiple car brands with responsive UI and optimized performance.",
      "Implemented structured layouts and fast navigation for a seamless browsing experience.",
      "Built SEO-friendly pages to improve visibility and conversion across the dealership funnel.",
    ],
    Icon: Car,
  },
  {
    title: "RD App",
    category: "Insurance Management System",
    status: "Live",
    summary:
      "A comprehensive insurance management dashboard with secure authentication and a user-friendly interface for agents and customers.",
    impact:
      "Scalable state management and data handling that keeps agent and customer workflows fast, reliable, and easy to navigate.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Zod"],
    highlights: [
      "Developed a comprehensive insurance management dashboard with secure authentication flows.",
      "Designed a user-friendly interface tailored for both agents and end customers.",
      "Built scalable state management and data handling using modern React tools for efficient performance.",
    ],
    Icon: ShieldCheck,
  },
  {
    title: "Clad Cut",
    category: "Cladding Fabrication & CNC Automation",
    status: "Live",
    summary:
      "A specialized engineering platform for generating cladding fabrication drawings and CNC files, reducing manual effort in industrial workflows.",
    impact:
      "Optimized data processing and intuitive UI that minimize errors and improve accuracy in cladding fabrication operations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Zod"],
    highlights: [
      "Developed a specialized engineering platform for generating cladding fabrication drawings and CNC files.",
      "Significantly reduced manual effort and production time in industrial operations.",
      "Implemented optimized data processing and intuitive UI to minimize errors and improve accuracy.",
    ],
    Icon: Factory,
  },
]
