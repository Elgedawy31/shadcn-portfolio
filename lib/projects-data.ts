import {
  BracketsCurly,
  Buildings,
  Car,
  ChartLineUp,
  Flower,
  Leaf,
  ShoppingBag,
  Sparkle,
} from "@phosphor-icons/react"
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
  /** Shown on the home page. Every project is listed on `/projects`. */
  featured?: boolean
}

/**
 * All portfolio projects, newest first. Entries with `featured: true` appear on
 * the home page; the full list lives on `/projects`.
 */
export const projectEntries: readonly ProjectEntry[] = [
  {
    title: "Nabrix",
    category: "AI Restaurant Analytics SaaS",
    status: "Live",
    summary:
      "An AI analytics platform for restaurants that connects to the POS and turns sales into live dashboards, ready-made reports, forecasts, and a bilingual assistant.",
    impact:
      "Owners and branch managers get answers about sales, peak hours, and demand in seconds instead of building spreadsheets.",
    liveUrl: "https://nabrix-ai.com/",
    imageSrc: "/projects/nabrix-showcase.png",
    imageAlt: "Nabrix restaurant analytics platform screenshot",
    tags: ["Next.js", "TypeScript", "AI Assistant", "Dashboards", "SaaS"],
    highlights: [
      "POS integration feeding live sales, orders, and branch performance dashboards.",
      "Ready-to-use reports, peak-hour analysis, and demand forecasts per branch.",
      "AI assistant that answers questions about the restaurant in Arabic or English.",
      "Marketing site with free-trial onboarding, light/dark themes, and EN/AR switching.",
    ],
    Icon: ChartLineUp,
    featured: true,
  },
  {
    title: "Wingital",
    category: "ERP & Digital Agency Website",
    status: "Live",
    summary:
      "The Arabic-first company website for Wingital, an agency delivering ERP and accounting systems, web and app development, SEO, and digital marketing.",
    impact:
      "Presents a broad service offering as one clear story and turns visitors into booked consultations.",
    liveUrl: "https://wingital.com/",
    imageSrc: "/projects/wingital-showcase.png",
    imageAlt: "Wingital ERP and digital agency website screenshot",
    tags: ["Next.js", "TypeScript", "RTL", "SEO", "Blog"],
    highlights: [
      "Animated RTL hero that maps the four service lines into one journey.",
      "Services, blog, about, and contact pages built for search visibility.",
      "Consultation booking flow and an on-page help assistant.",
    ],
    Icon: Buildings,
    featured: true,
  },
  {
    title: "Shams Lifestyle",
    category: "Beauty & Body-care E-commerce",
    status: "Live",
    summary:
      "A bilingual storefront for natural beauty and body-care products, with category browsing, new arrivals, best sellers, and offers.",
    impact:
      "Gives the brand a polished Arabic/English shopping experience with regional currency support.",
    liveUrl: "https://shamslifestyle.com/",
    imageSrc: "/projects/shams-showcase.png",
    imageAlt: "Shams Lifestyle beauty e-commerce storefront screenshot",
    tags: ["Next.js", "TypeScript", "E-commerce", "Arabic/English", "RTL"],
    highlights: [
      "Campaign hero slider with collection-focused calls to action.",
      "Shop by category, new arrivals, best sellers, and offers sections.",
      "Cart, customer accounts, search, and currency selection.",
      "Full Arabic (RTL) and English versions of the store.",
    ],
    Icon: Sparkle,
    featured: true,
  },
  {
    title: "Milano Palace",
    category: "Flowers & Gifts Brand Site",
    status: "Live",
    summary:
      "A brand website for a flowers and gifts shop in Muscat, Oman, covering bouquets, gifts, event styling, occasions, and branches.",
    impact:
      "Moves the shop's story and occasion services online, with delivery reach across Oman.",
    liveUrl: "https://milanopalace.store/",
    imageSrc: "/projects/milano-palace-showcase.png",
    imageAlt: "Milano Palace flowers and gifts website screenshot",
    tags: ["React", "Vite", "RTL", "SEO"],
    highlights: [
      "Editorial Arabic hero with layered cards and brand motion.",
      "Brand story, product world, occasions, and branches sections.",
      "Inquiry flow for planning occasions and custom gift arrangements.",
    ],
    Icon: Flower,
    featured: true,
  },
  {
    title: "Auto Power",
    category: "Car Dealership & CRM Platform",
    status: "Live",
    summary:
      "A full-stack car listings and CRM system for inventory, customer operations, APIs, and reliable deployment.",
    impact:
      "Dealership operations connected through listings, CRM workflows, and production-ready infrastructure.",
    liveUrl: "https://autopower.sa",
    imageSrc: "/projects/auto-power-showcase.png",
    imageAlt: "Auto Power car dealership platform screenshot",
    tags: ["Next.js", "TypeScript", "shadcn/ui", "CRM", "CI/CD"],
    highlights: [
      "Built the platform across frontend and backend, including API design and data management.",
      "Dockerized the application for consistent delivery across environments.",
      "Implemented CI/CD pipelines to improve deployment reliability and release speed.",
    ],
    Icon: Car,
  },
  {
    title: "Luxe",
    category: "Luxury E-commerce Platform",
    status: "Live",
    summary:
      "A premium e-commerce experience for curated luxury collections, product discovery, wishlist flows, cart actions, and concierge content.",
    impact:
      "Transforms a fashion storefront into a polished shopping journey with editorial collection pages and conversion-focused product cards.",
    liveUrl: "https://luxe-theta-six.vercel.app/",
    imageSrc: "/projects/luxe-showcase.png",
    imageAlt: "Luxe luxury e-commerce platform screenshot",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "E-commerce",
      "Cloudinary",
      "Multilingual",
    ],
    highlights: [
      "Built a polished storefront with hero campaigns, curated collection sections, and featured product merchandising.",
      "Implemented shopping interactions including product cards, wishlist actions, cart entry points, and account navigation.",
      "Integrated Cloudinary-hosted visual content for crisp luxury imagery and fast storefront presentation.",
      "Structured the experience for multilingual browsing with concierge, contact, and brand-story pages.",
    ],
    Icon: ShoppingBag,
  },
  {
    title: "Alomera",
    category: "Agriculture E-commerce & Dashboard",
    status: "Case study",
    summary:
      "An agriculture e-commerce platform with product catalog, customer flows, dashboard operations, and reliable deployment.",
    impact:
      "Built to support agricultural product sales, admin operations, and maintainable product growth.",
    liveUrl: "https://agri.alomera-eg.com/",
    imageSrc: "/projects/alomera-showcase.png",
    imageAlt: "Alomera agriculture e-commerce platform screenshot",
    tags: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Dashboard",
      "Docker",
      "CI/CD",
      "Architecture",
    ],
    highlights: [
      "Built an Arabic storefront for agricultural products with category and product browsing.",
      "Developed dashboard tooling for products, orders, and content operations.",
      "Prepared Docker and CI/CD foundations for reliable deployment.",
    ],
    Icon: Leaf,
  },
  {
    title: "Fofodio Platform",
    category: "Enterprise ERP/CRM Platform",
    status: "GitHub",
    summary:
      "A modular enterprise platform with admin, CRM, communication, backend services, and deployment workflows.",
    impact:
      "Large-scale business modules structured for maintainable frontend and backend development.",
    repoLinks: [
      {
        label: "Frontend Repo",
        href: "https://github.com/Elgedawy31/rofodio-frontend",
      },
      {
        label: "Backend Repo",
        href: "https://github.com/Elgedawy31/rofodio-backend",
      },
    ],
    tags: ["ERP", "CRM", "Monorepo", "Module federation"],
    highlights: [
      "Built enterprise modules including admin panel, CRM, and communication workflows.",
      "Structured frontend delivery with monorepo architecture and Vite module federation.",
      "Designed backend services and Docker-based deployment pipelines for complex business workflows.",
    ],
    Icon: BracketsCurly,
  },
]
