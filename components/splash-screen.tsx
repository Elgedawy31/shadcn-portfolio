"use client"

import * as React from "react"

import { AmbientGridPattern } from "@/components/ambient-grid"
import {
  markSplashReady,
  useSplashDocumentScrollLock,
  useSplashReady,
} from "@/components/splash-ready"
import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

function SplashScreen({ children }: { children: React.ReactNode }) {
  const overlayRef = React.useRef<HTMLDivElement>(null)
  const barRef = React.useRef<HTMLDivElement>(null)
  const percentRef = React.useRef<HTMLSpanElement>(null)
  const isReady = useSplashReady()
  const [isVisible, setIsVisible] = React.useState(true)

  useSplashDocumentScrollLock(isVisible)

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
      const progress = { value: 0 }
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      })

      if (reduceMotion) {
        gsap.set("[data-splash-ring], [data-splash-item]", { autoAlpha: 1 })
      } else {
        timeline
          .fromTo(
            "[data-splash-ring]",
            { autoAlpha: 0, scale: 0.9 },
            { autoAlpha: 1, scale: 1, duration: 0.55 }
          )
          .fromTo(
            "[data-splash-item]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 },
            0.15
          )
      }

      timeline
        .to(
          progress,
          {
            value: 100,
            duration: reduceMotion ? 0.45 : 2.2,
            ease: "power1.inOut",
            onUpdate: () => {
              const value = Math.round(progress.value)

              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${value / 100})`
              }

              if (percentRef.current) {
                percentRef.current.textContent = `${value}%`
              }
            },
          },
          0
        )
        .add(() => markSplashReady())
        .to(overlayRef.current, {
          autoAlpha: 0,
          scale: reduceMotion ? 1 : 1.015,
          filter: reduceMotion ? "none" : "blur(10px)",
          duration: reduceMotion ? 0.15 : 0.55,
          ease: "power2.inOut",
          onComplete: () => setIsVisible(false),
        })
    },
    { scope: overlayRef }
  )

  return (
    <>
      {isVisible ? (
        <div
          ref={overlayRef}
          data-splash-overlay
          aria-live="polite"
          aria-label="Loading Mohamed Elgedawy portfolio"
          className="fixed inset-0 z-50 grid min-h-svh place-items-center overflow-hidden bg-background px-6 text-foreground"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklch,var(--primary)_16%,transparent),transparent_52%)]" />
          <AmbientGridPattern />

          <div className="relative flex w-full max-w-xl flex-col items-center gap-8 text-center">
            <div
              data-splash-ring
              className="invisible grid size-20 place-items-center rounded-full border border-border/70 bg-background/70 shadow-[0_24px_80px_color-mix(in_oklch,var(--foreground)_12%,transparent)] backdrop-blur-xl"
            >
              <div className="size-11 animate-spin rounded-full border-2 border-primary/20 border-t-primary [animation-duration:0.9s] motion-reduce:animate-none" />
            </div>

            <div className="space-y-3">
              <p
                data-splash-item
                className="invisible text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase"
              >
                Full Stack Engineer
              </p>
              <h1
                data-splash-item
                className="invisible bg-[linear-gradient(115deg,var(--foreground),var(--primary),color-mix(in_oklch,var(--primary)_50%,var(--foreground)))] bg-clip-text font-heading text-4xl leading-tight font-semibold text-transparent sm:text-6xl"
              >
                Mohamed Elgedawy
              </h1>
              <p
                data-splash-item
                className="invisible mx-auto max-w-md text-sm leading-6 text-muted-foreground sm:text-base"
              >
                Preparing a fast, polished portfolio experience.
              </p>
            </div>

            <div
              data-splash-item
              className="invisible w-full max-w-sm space-y-3"
            >
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  ref={barRef}
                  style={{ transform: "scaleX(0)" }}
                  className="h-full origin-left rounded-full bg-[linear-gradient(90deg,var(--primary),color-mix(in_oklch,var(--primary)_45%,var(--foreground)))]"
                />
              </div>
              <div className="flex items-center justify-between text-[0.68rem] font-medium tracking-[0.22em] text-muted-foreground uppercase">
                <span>Loading</span>
                <span ref={percentRef}>0%</span>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <div
        data-splash-content
        className={cn(
          "transition-opacity delay-100 duration-350 motion-reduce:transition-none",
          isReady ? "opacity-100" : "opacity-0"
        )}
      >
        {children}
      </div>
    </>
  )
}

export { SplashScreen }
