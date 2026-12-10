"use client"

import * as React from "react"
import { ArrowRight, ArrowUpRight, X } from "@phosphor-icons/react"
import Image from "next/image"
import Link from "next/link"

import { useSplashReady } from "@/components/splash-ready"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import type { ProjectEntry } from "@/lib/projects-data"
import { useIntroTimeline } from "@/hooks/use-intro-timeline"
import { projectEntries } from "@/lib/projects-data"

function ProjectPreview({
  index,
  project,
  eager = false,
}: {
  index: number
  project: ProjectEntry
  eager?: boolean
}) {
  if (project.imageSrc) {
    return <ImageProjectPreview project={project} eager={eager} />
  }

  const title = project.title
  const rows = ["w-4/5", "w-2/3", "w-3/5"]
  const tiles = index === 0 ? 5 : index === 1 ? 4 : 6

  return (
    <div className="relative h-full min-h-[19rem] overflow-hidden bg-muted/20 sm:min-h-[22rem]">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_50%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_50%,transparent)_1px,transparent_1px)] bg-size-[52px_52px] opacity-30"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,color-mix(in_oklch,var(--primary)_24%,transparent),transparent_32%),linear-gradient(180deg,transparent_0%,color-mix(in_oklch,var(--background)_82%,transparent)_100%)]"
      />

      <div className="absolute inset-x-5 top-5 flex items-center justify-between rounded-t-xl border border-b-0 border-border/55 bg-background/80 px-4 py-3 shadow-sm backdrop-blur-xl">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-primary/80" />
          <span className="size-2 rounded-full bg-muted-foreground/35" />
          <span className="size-2 rounded-full bg-muted-foreground/20" />
        </div>
        <span className="font-mono text-[0.62rem] tracking-[0.16em] text-muted-foreground uppercase">
          {title}
        </span>
      </div>

      <div className="absolute inset-x-5 top-[4.25rem] bottom-5 rounded-b-xl border border-border/55 bg-background/82 p-4 shadow-[0_24px_90px_color-mix(in_oklch,var(--foreground)_10%,transparent)] backdrop-blur-xl transition-transform duration-500 group-hover:scale-[1.04]">
        <div className="grid h-full gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.78fr)]">
          <div className="min-h-0 overflow-hidden rounded-lg border border-border/45 bg-muted/20 p-3">
            <div className="mb-4 h-7 w-1/2 rounded-sm bg-foreground/12" />
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: tiles }).map((_, tileIndex) => (
                <div
                  key={tileIndex}
                  className="min-h-20 rounded-md border border-border/40 bg-background/75 p-2"
                >
                  <div className="mb-2 aspect-[16/9] rounded-sm bg-linear-to-br from-primary/20 via-muted/50 to-foreground/10" />
                  <div className="h-2 w-4/5 rounded-full bg-foreground/14" />
                  <div className="mt-1.5 h-2 w-1/2 rounded-full bg-muted-foreground/16" />
                </div>
              ))}
            </div>
          </div>

          <div className="hidden min-h-0 flex-col justify-between rounded-lg border border-border/45 bg-background/70 p-4 md:flex">
            <div className="space-y-3">
              <div className="h-8 w-8 rounded-md border border-primary/35 bg-primary/12" />
              {rows.map((width) => (
                <div
                  key={width}
                  className={`${width} h-2.5 rounded-full bg-muted-foreground/18`}
                />
              ))}
            </div>
            <div className="space-y-2">
              <div className="h-9 rounded-md bg-primary/85" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-7 rounded-md border border-border/45 bg-muted/20" />
                <div className="h-7 rounded-md border border-border/45 bg-muted/20" />
                <div className="h-7 rounded-md border border-border/45 bg-muted/20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ImageProjectPreview({
  project,
  eager = false,
}: {
  project: ProjectEntry
  eager?: boolean
}) {
  return (
    <div className="relative h-full min-h-[19rem] overflow-hidden bg-[#ececec] sm:min-h-[22rem]">
      <Image
        src={project.imageSrc ?? ""}
        alt={project.imageAlt ?? `${project.title} project screenshot`}
        fill
        sizes="(min-width: 1280px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.07]"
        priority={eager}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/45 to-transparent"
      />
    </div>
  )
}

function ProjectCard({
  index,
  project,
  eager = false,
}: {
  index: number
  project: ProjectEntry
  eager?: boolean
}) {
  const projectNumber = String(index + 1).padStart(2, "0")

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-project-card
          className="group relative flex min-h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/55 bg-background/88 text-left shadow-sm ring-1 ring-border/20 backdrop-blur-sm transition-[translate,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_24px_70px_color-mix(in_oklch,var(--foreground)_10%,transparent)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-colors"
        >
          <div className="relative border-b border-border/45">
            <ProjectPreview index={index} project={project} eager={eager} />
          </div>

          <div className="flex flex-col gap-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-5">
              <div className="min-w-0 space-y-2">
                <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted-foreground uppercase">
                  {project.category}
                </p>
                <div className="flex min-w-0 items-center gap-3">
                  <span className="font-mono text-sm tracking-widest text-muted-foreground/70 tabular-nums">
                    {projectNumber}
                  </span>
                  <h3 className="min-w-0 font-heading text-2xl leading-tight font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden font-mono text-[0.68rem] tracking-[0.14em] text-primary uppercase sm:inline-flex">
                  {project.status}
                </span>
                <div className="grid size-11 place-items-center rounded-full border border-border/55 bg-muted/20">
                  <ArrowUpRight
                    weight="bold"
                    className="size-4 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border/35 pt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border/55 bg-muted/15 px-2.5 py-1 font-mono text-[0.65rem] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="max-w-[min(58rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border-white/10 bg-[#0b0b0b] p-0 text-white shadow-[0_24px_100px_rgba(0,0,0,0.58)] ring-1 ring-white/10"
      >
        <div className="relative overflow-hidden">
          <DialogClose className="absolute top-3 right-3 z-20 grid size-10 place-items-center rounded-full border border-white/15 bg-black/55 text-white/75 shadow-xl backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/45 focus-visible:outline-none">
            <X weight="bold" className="size-4" />
            <span className="sr-only">Close</span>
          </DialogClose>

          <div className="relative min-h-[13rem] overflow-hidden bg-muted/20 sm:min-h-[17rem] lg:min-h-[19rem]">
            {project.imageSrc ? (
              <Image
                src={project.imageSrc}
                alt={project.imageAlt ?? `${project.title} project screenshot`}
                fill
                sizes="(min-width: 1024px) 58rem, 100vw"
                className="object-cover object-top"
                priority={false}
              />
            ) : (
              <ProjectPreview index={index} project={project} />
            )}
            <div
              aria-hidden
              className="absolute inset-0 bg-linear-to-b from-transparent via-black/12 to-[#0b0b0b]"
            />
            <span
              aria-hidden
              className="absolute right-7 bottom-3 hidden font-heading text-7xl font-semibold tracking-tighter text-white/8 sm:block"
            >
              {projectNumber}
            </span>
          </div>

          <div className="grid gap-7 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-8">
            <DialogHeader className="gap-4">
              <p className="w-fit border-b border-primary/60 pb-1 font-mono text-[0.68rem] tracking-[0.16em] text-white/64 uppercase">
                {project.category}
              </p>
              <DialogTitle className="text-3xl text-white sm:text-4xl">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-sm leading-7 text-white/62 sm:text-base sm:leading-8">
                {project.summary}
              </DialogDescription>

              <p className="border-l border-primary/45 pl-4 font-mono text-xs leading-relaxed text-pretty text-white/70">
                {project.impact}
              </p>

              <div className="space-y-3 pt-2">
                <p className="font-mono text-[0.65rem] tracking-[0.22em] text-white/38 uppercase">
                  Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-white/12 bg-white/[0.06] px-2.5 py-1.5 font-mono text-[0.68rem] text-white/72"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 border border-white/16 bg-white/[0.06] px-4 py-2.5 font-mono text-xs text-white/82 transition-colors hover:bg-white/10"
                >
                  Live Preview
                  <ArrowUpRight weight="bold" className="size-3.5" />
                </a>
              ) : null}

              {project.repoLinks?.length ? (
                <div className="flex flex-wrap gap-2">
                  {project.repoLinks.map((repoLink) => (
                    <a
                      key={repoLink.href}
                      href={repoLink.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-fit items-center gap-2 border border-white/16 bg-white/[0.06] px-4 py-2.5 font-mono text-xs text-white/82 transition-colors hover:bg-white/10"
                    >
                      {repoLink.label}
                      <ArrowUpRight weight="bold" className="size-3.5" />
                    </a>
                  ))}
                </div>
              ) : null}
            </DialogHeader>

            <aside className="space-y-6 border-t border-white/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="space-y-3">
                <p className="font-mono text-[0.65rem] tracking-[0.22em] text-white/38 uppercase">
                  Features
                </p>
                <ol className="space-y-3">
                  {project.highlights.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="grid grid-cols-[1.6rem_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-white/70"
                    >
                      <span className="font-mono text-[0.68rem] text-primary/85 tabular-nums">
                        {String(itemIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  id,
}: {
  eyebrow: string
  title: string
  description: string
  as?: "h1" | "h2"
  id: string
}) {
  return (
    <div className="max-w-3xl space-y-6">
      <div data-intro className="flex items-center gap-4">
        <span className="shrink-0 font-mono text-[0.65rem] font-medium tracking-[0.22em] text-muted-foreground uppercase">
          {eyebrow}
        </span>
        <span
          className="h-px min-w-8 flex-1 bg-linear-to-r from-border via-border/70 to-transparent"
          aria-hidden
        />
      </div>
      <div className="space-y-4 sm:space-y-5">
        <Heading
          id={id}
          data-intro
          className={
            Heading === "h1"
              ? "font-heading text-5xl leading-[0.95] font-semibold tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl"
              : "bg-linear-to-br from-foreground via-primary to-foreground/55 bg-clip-text font-heading text-3xl font-semibold tracking-tight text-transparent sm:text-4xl"
          }
        >
          {title}
        </Heading>
        <div data-intro className="border-l-2 border-primary/35 pl-3 sm:pl-4">
          <p className="font-mono text-xs leading-relaxed tracking-wide text-pretty text-muted-foreground sm:text-[0.8125rem] sm:leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

const featuredProjects = projectEntries.filter((project) => project.featured)

/** Home page: the featured projects plus a link to the full list. */
function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-7xl border-t border-border/70 px-4 py-16 sm:py-20"
    >
      <div className="space-y-12 sm:space-y-14">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected builds"
          title="Projects with real product weight"
          description="Live products, from SaaS and agency platforms to e-commerce storefronts, built end to end."
        />

        <div className="grid gap-5 xl:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} index={index} project={project} />
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-border/45 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[0.9375rem]">
            {projectEntries.length} projects in total, including dealership,
            agriculture, and enterprise ERP/CRM platforms.
          </p>
          <Button asChild size="lg" className="group h-10 w-fit px-4">
            <Link href="/projects">
              View all projects
              <ArrowRight
                weight="bold"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

/** `/projects` page: every project, with a load-time GSAP entrance. */
function AllProjects() {
  const isSplashReady = useSplashReady()
  const scopeRef = React.useRef<HTMLElement>(null)

  useIntroTimeline(scopeRef, isSplashReady, (timeline) => {
    timeline
      .from("[data-intro]", { autoAlpha: 0, y: 24, stagger: 0.08 })
      .from(
        "[data-project-card]",
        { autoAlpha: 0, y: 36, duration: 0.9, stagger: 0.08 },
        0.25
      )
  })

  return (
    <section
      ref={scopeRef}
      aria-labelledby="all-projects-heading"
      className="mx-auto w-full max-w-7xl px-4 pt-14 pb-16 sm:pt-20 sm:pb-20"
    >
      <div className="space-y-12 sm:space-y-14">
        <SectionHeading
          as="h1"
          id="all-projects-heading"
          eyebrow={`~/projects · ${projectEntries.length} builds`}
          title="Everything I have shipped"
          description="SaaS, agency, e-commerce, dealership, and enterprise platforms. Open any card for the stack, features, and live link."
        />

        <div className="grid gap-5 xl:grid-cols-2">
          {projectEntries.map((project, index) => (
            <ProjectCard
              key={project.title}
              index={index}
              project={project}
              eager={index < 2}
            />
          ))}
        </div>

        <div
          data-intro
          className="flex flex-col gap-4 border-t border-border/45 pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-2xl text-sm leading-relaxed text-pretty text-muted-foreground sm:text-[0.9375rem]">
            Have a product in mind? Send a short brief and I&apos;ll reply with
            next steps.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-10 px-4">
              <Link href="/#contact">Start a project</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-10 border-border/70 bg-transparent px-4"
            >
              <a
                href="https://github.com/Elgedawy31"
                target="_blank"
                rel="noreferrer"
              >
                View GitHub
                <ArrowUpRight weight="bold" className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export { AllProjects, ProjectsSection }
