"use client"

import * as React from "react"

const NAV_OFFSET = 88

/**
 * On mount: jump to the section named in the URL hash (e.g. `/#skills` from the
 * projects page), otherwise start at the top instead of a restored position.
 */
function ScrollToTopOnRefresh() {
  React.useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }

    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = id ? document.getElementById(id) : null

    if (!target) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" })
      return
    }

    const frame = requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY
      window.scrollTo({ top: Math.max(top - NAV_OFFSET, 0), behavior: "auto" })
    })

    return () => cancelAnimationFrame(frame)
  }, [])

  return null
}

export { ScrollToTopOnRefresh }
