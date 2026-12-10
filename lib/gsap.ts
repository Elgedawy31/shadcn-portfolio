"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"

gsap.registerPlugin(useGSAP)
// Optional parts (a chapter without tags, a section without a label) select nothing; that is expected.
gsap.config({ nullTargetWarn: false })

const motionOk = "(prefers-reduced-motion: no-preference)"

export { gsap, motionOk, useGSAP }
