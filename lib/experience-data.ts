export type ExperienceEntry = {
  /** Job title */
  title: string
  /** Organization name */
  company: string
  /** City / region */
  location: string
  /** e.g. Hybrid, Full-time */
  arrangement: string
  /** ISO-like labels for sorting; display strings are derived in UI */
  startLabel: string
  endLabel: string | null
  /** When true, `endLabel` is ignored for display in favor of "Present" */
  current?: boolean
  highlights: readonly string[]
}

/**
 * Work history aligned with `public/mohamed-elgedawy-frontend.pdf`.
 * Update this file when the résumé changes.
 */
export const experienceEntries: readonly ExperienceEntry[] = [
  {
    title: "Frontend Developer",
    company: "DomApp",
    location: "Egypt",
    arrangement: "Hybrid, Full-time",
    startLabel: "2025-05",
    endLabel: null,
    current: true,
    highlights: [
      "Develop and maintain high-performance dashboards using React, Next.js, and TypeScript.",
      "Implement secure authentication flows and integrate REST APIs for efficient data management.",
      "Optimized performance and reduced page load time by 35%.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "Rafeeq Group",
    location: "Egypt",
    arrangement: "Hybrid, Full-time",
    startLabel: "2024-12",
    endLabel: "2025-05",
    highlights: [
      "Developed production-level web applications using React, Next.js, and TypeScript.",
      "Built responsive e-commerce and corporate platforms with polished, conversion-focused UX.",
      "Optimized performance, SEO, and user experience across applications.",
    ],
  },
  {
    title: "Frontend Developer",
    company: "Auvnet",
    location: "Dubai, UAE",
    arrangement: "Remote, Part-time",
    startLabel: "2023-02",
    endLabel: "2024-12",
    highlights: [
      "Developed modern web applications using React, Next.js, and TypeScript for scalable production environments.",
      "Improved application performance, increasing Lighthouse score from 72 to 95.",
      "Reduced frontend bundle size by 25%, improving loading speed and overall user experience.",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "DevGlobalLLC",
    location: "Egypt",
    arrangement: "Remote, Full-time",
    startLabel: "2022-07",
    endLabel: "2024-07",
    highlights: [
      "Developed web applications using React, Next.js, and TypeScript.",
      "Built interactive HR systems, email platforms, and ERP/CRM dashboards.",
      "Integrated REST APIs and implemented efficient client-side state and data management.",
    ],
  },
  {
    title: "Freelance Developer",
    company: "Self Employed",
    location: "Worldwide",
    arrangement: "Freelance / contract",
    startLabel: "2022-02",
    endLabel: "2025-09",
    highlights: [
      "Delivered 10+ freelance web projects with high client satisfaction and consistent on-time delivery.",
      "Built modern web applications using React, Next.js, and TypeScript with a focus on performance.",
      "Developed responsive, SEO-friendly websites that helped clients strengthen their online presence.",
    ],
  },
]

const monthFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
})

function parseYearMonth(ym: string): Date {
  const [y, m] = ym.split("-").map(Number)
  return new Date(y, (m ?? 1) - 1, 1)
}

export function formatMonthYear(ym: string): string {
  return monthFormatter.format(parseYearMonth(ym))
}

/** `YYYY-MM` → `YYYY-MM-01` for valid `dateTime` on `<time>`. */
export function yearMonthToDateAttr(ym: string): string {
  return `${ym}-01`
}
