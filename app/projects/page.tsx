import type { Metadata } from "next"

import { HomeAmbientBackground } from "@/components/home-ambient-background"
import { AllProjects } from "@/components/projects-section"
import { ScrollToTopOnRefresh } from "@/components/scroll-to-top-on-refresh"
import { SiteNavbar } from "@/components/site-navbar"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Mohamed Elgedawy: AI SaaS, agency websites, e-commerce storefronts, dealership CRM, and enterprise ERP platforms built with Next.js, React, TypeScript, and Node.js.",
  alternates: { canonical: "/projects" },
}

export default function ProjectsPage() {
  return (
    <main className="relative min-h-svh overflow-x-clip bg-background">
      <ScrollToTopOnRefresh />
      <HomeAmbientBackground />
      <div className="relative z-10">
        <SiteNavbar />
        <AllProjects />
      </div>
    </main>
  )
}
