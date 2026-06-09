import type { Icon } from "@phosphor-icons/react"
import { Cloud, Code, Cpu, PaintBrush } from "@phosphor-icons/react"

export type SkillGroup = {
  title: string
  blurb: string
  Icon: Icon
  skills: readonly string[]
}

/** Grouped skills — keep aligned with `public/mohamed-elgedawy-frontend.pdf`. */
export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Frontend",
    blurb: "Modern interfaces, component architecture, and web performance.",
    Icon: Code,
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "React Native",
      "Vite",
      "Webpack",
    ],
  },
  {
    title: "UI & Styling",
    blurb: "Design systems, responsive layouts, and accessible experiences.",
    Icon: PaintBrush,
    skills: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Sass",
      "shadcn/ui",
      "Responsive Design",
      "Accessibility",
      "SEO",
    ],
  },
  {
    title: "State & Testing",
    blurb: "Predictable data flow, forms, and quality assurance.",
    Icon: Cpu,
    skills: [
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Jest",
      "React Testing Library",
      "Cypress",
    ],
  },
  {
    title: "Backend & Platform",
    blurb: "API integration, services, and shipping infrastructure.",
    Icon: Cloud,
    skills: [
      "Node.js",
      "Express.js",
      "NestJS",
      "REST APIs",
      "GraphQL",
      "Git",
      "Docker",
      "CI/CD",
      "Linux",
      "AWS",
    ],
  },
]
