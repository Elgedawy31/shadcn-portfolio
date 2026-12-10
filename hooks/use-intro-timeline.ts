"use client"

import type { RefObject } from "react"

import { gsap, motionOk, useGSAP } from "@/lib/gsap"

/**
 * Runs a one-time GSAP entrance timeline once `enabled` turns true (after the splash).
 * Load-time only: nothing here is tied to scroll position.
 * Skipped entirely when the user prefers reduced motion.
 */
function useIntroTimeline(
  scope: RefObject<HTMLElement | null>,
  enabled: boolean,
  build: (timeline: gsap.core.Timeline) => void
) {
  useGSAP(
    () => {
      if (!enabled) {
        return
      }

      const media = gsap.matchMedia()

      media.add(motionOk, () => {
        build(
          gsap.timeline({ defaults: { duration: 0.8, ease: "power3.out" } })
        )
      })

      return () => media.revert()
    },
    { scope, dependencies: [enabled] }
  )
}

export { useIntroTimeline }
