"use client"

import * as React from "react"
import { HardDrives, LockKey, TerminalWindow } from "@phosphor-icons/react"

import { useSplashReady } from "@/components/splash-ready"

const profileFacts = [
  ["role", "Full Stack Engineer"],
  ["location", "Egypt / Remote"],
  ["focus", "performance, SEO, scalable systems"],
  ["status", "open to new opportunities"],
]

const skillProgress = [
  ["React / Next.js", "94%"],
  ["TypeScript", "90%"],
  ["Node / NestJS", "86%"],
  ["Docker / CI", "78%"],
]

const terminalResponses: Record<string, string[]> = {
  help: [
    "linux commands:",
    "pwd, whoami, ls, ls -la, cd <dir>, cat <file>, echo <text>, clear",
    "portfolio files:",
    "cat about.txt, cat skills.txt, cat contact.txt, cat resume.txt",
  ],
  about: [
    "Mohamed Elgedawy",
    "Full Stack Engineer building scalable React, Next.js, Node.js, and cloud-ready products.",
  ],
  skills: [
    "React / Next.js: 94%",
    "TypeScript: 90%",
    "Node / NestJS: 86%",
    "Docker / CI: 78%",
  ],
  contact: [
    "email: mohamedelgedawy40@gmail.com",
    "linkedin: linkedin.com/in/mohamed-elgedawy-780500242",
    "github: github.com/Elgedawy31",
  ],
  resume: ["resume: /mohamed-elgedawy-fullStack.pdf"],
  status: [
    "open to new opportunities",
    "available for frontend, full-stack, and performance-focused product work",
  ],
}

const directories: Record<string, string[]> = {
  "/home/mohamed": [
    "about.txt",
    "skills.txt",
    "contact.txt",
    "resume.txt",
    "projects",
    "stack",
  ],
  "/home/mohamed/projects": [
    "nabrix",
    "wingital",
    "shams-lifestyle",
    "milano-palace",
    "auto-power",
    "luxe",
    "alomera",
    "fofodio",
  ],
  "/home/mohamed/projects/nabrix": ["README.md", "stack.txt"],
  "/home/mohamed/projects/wingital": ["README.md", "stack.txt"],
  "/home/mohamed/projects/shams-lifestyle": ["README.md", "stack.txt"],
  "/home/mohamed/projects/milano-palace": ["README.md", "stack.txt"],
  "/home/mohamed/projects/auto-power": ["README.md", "stack.txt"],
  "/home/mohamed/projects/luxe": ["README.md", "stack.txt"],
  "/home/mohamed/projects/alomera": ["README.md", "stack.txt"],
  "/home/mohamed/projects/fofodio": ["README.md", "stack.txt"],
  "/home/mohamed/stack": ["frontend.txt", "backend.txt", "devops.txt"],
}

const files: Record<string, string[]> = {
  "/home/mohamed/about.txt": terminalResponses.about,
  "/home/mohamed/skills.txt": terminalResponses.skills,
  "/home/mohamed/contact.txt": terminalResponses.contact,
  "/home/mohamed/resume.txt": terminalResponses.resume,
  "/home/mohamed/projects/nabrix/README.md": [
    "Nabrix",
    "AI restaurant analytics SaaS: POS sync, live dashboards, reports, forecasts, and a bilingual assistant.",
  ],
  "/home/mohamed/projects/nabrix/stack.txt": [
    "Next.js, TypeScript, AI assistant, analytics dashboards, Arabic/English",
  ],
  "/home/mohamed/projects/wingital/README.md": [
    "Wingital",
    "Arabic company site for an ERP, accounting, and digital services agency.",
  ],
  "/home/mohamed/projects/wingital/stack.txt": [
    "Next.js, TypeScript, RTL, SEO, blog",
  ],
  "/home/mohamed/projects/shams-lifestyle/README.md": [
    "Shams Lifestyle",
    "Bilingual beauty and body-care storefront with cart, accounts, and multi-currency pricing.",
  ],
  "/home/mohamed/projects/shams-lifestyle/stack.txt": [
    "Next.js, TypeScript, e-commerce, Arabic/English, RTL",
  ],
  "/home/mohamed/projects/milano-palace/README.md": [
    "Milano Palace",
    "Flowers and gifts brand site in Oman with collections, occasions, and branch info.",
  ],
  "/home/mohamed/projects/milano-palace/stack.txt": ["React, Vite, RTL, SEO"],
  "/home/mohamed/projects/auto-power/README.md": [
    "Auto Power",
    "Car dealership and CRM platform with listings, APIs, Docker, and CI/CD.",
  ],
  "/home/mohamed/projects/auto-power/stack.txt": [
    "Next.js, TypeScript, shadcn/ui, CRM, CI/CD",
  ],
  "/home/mohamed/projects/luxe/README.md": [
    "Luxe",
    "Premium e-commerce storefront for curated luxury collections and product discovery.",
  ],
  "/home/mohamed/projects/luxe/stack.txt": [
    "Next.js, TypeScript, Tailwind CSS, e-commerce, Cloudinary, multilingual",
  ],
  "/home/mohamed/projects/alomera/README.md": [
    "Alomera",
    "Agriculture e-commerce platform with dashboard operations and deployment foundations.",
  ],
  "/home/mohamed/projects/alomera/stack.txt": [
    "Next.js, TypeScript, dashboard, Docker, CI/CD",
  ],
  "/home/mohamed/projects/fofodio/README.md": [
    "Fofodio Platform",
    "Enterprise ERP/CRM modules with frontend, backend, and deployment workflows.",
  ],
  "/home/mohamed/projects/fofodio/stack.txt": [
    "ERP, CRM, monorepo, module federation, Docker",
  ],
  "/home/mohamed/stack/frontend.txt": [
    "React, Next.js, TypeScript, React Native, Tailwind CSS, TanStack Query",
  ],
  "/home/mohamed/stack/backend.txt": [
    "Node.js, NestJS, Express.js, REST, GraphQL, WebSockets, OpenAPI",
  ],
  "/home/mohamed/stack/devops.txt": [
    "Docker, Kubernetes, CI/CD, Nginx, AWS, Azure, Linux, Terraform",
  ],
}

function resolvePath(cwd: string, target = ".") {
  if (target === "~") {
    return "/home/mohamed"
  }

  const basePath = target.startsWith("/")
    ? target
    : `${cwd}/${target === "." ? "" : target}`
  const parts = basePath.split("/").filter(Boolean)
  const resolvedParts: string[] = []

  for (const part of parts) {
    if (part === ".") {
      continue
    }

    if (part === "..") {
      resolvedParts.pop()
      continue
    }

    resolvedParts.push(part)
  }

  return `/${resolvedParts.join("/")}`
}

function formatPath(path: string) {
  return path.replace("/home/mohamed", "~")
}

function runShellCommand(command: string, cwd: string) {
  const normalizedCommand = command.trim()
  const [program = "", ...args] = normalizedCommand.split(/\s+/)
  const firstArg = args[0]

  if (terminalResponses[normalizedCommand]) {
    return { cwd, output: terminalResponses[normalizedCommand] }
  }

  switch (program) {
    case "pwd":
      return { cwd, output: [cwd] }
    case "whoami":
      return { cwd, output: ["mohamed"] }
    case "hostname":
      return { cwd, output: ["portfolio"] }
    case "ls": {
      const targetPath = resolvePath(
        cwd,
        firstArg?.startsWith("-") ? "." : firstArg
      )
      const entries = directories[targetPath]

      if (!entries) {
        return {
          cwd,
          output: [`ls: cannot access '${firstArg ?? "."}': No such directory`],
        }
      }

      if (args.includes("-la") || args.includes("-al")) {
        return {
          cwd,
          output: [
            "drwxr-xr-x  mohamed  mohamed  .",
            "drwxr-xr-x  mohamed  mohamed  ..",
            ...entries.map((entry) => {
              const entryPath = resolvePath(targetPath, entry)
              const mode = directories[entryPath] ? "drwxr-xr-x" : "-rw-r--r--"

              return `${mode}  mohamed  mohamed  ${entry}`
            }),
          ],
        }
      }

      return { cwd, output: [entries.join("  ")] }
    }
    case "cd": {
      const nextPath = resolvePath(cwd, firstArg ?? "~")

      if (!directories[nextPath]) {
        return {
          cwd,
          output: [`cd: no such file or directory: ${firstArg ?? ""}`],
        }
      }

      return { cwd: nextPath, output: [] }
    }
    case "cat": {
      if (!firstArg) {
        return { cwd, output: ["cat: missing file operand"] }
      }

      const filePath = resolvePath(cwd, firstArg)
      const output = files[filePath]

      if (!output) {
        return { cwd, output: [`cat: ${firstArg}: No such file`] }
      }

      return { cwd, output }
    }
    case "echo":
      return {
        cwd,
        output: [
          args
            .join(" ")
            .replace("$STATUS", "Open to new opportunities")
            .replace("$USER", "mohamed")
            .replace("$PWD", cwd),
        ],
      }
    case "date":
      return { cwd, output: [new Date().toString()] }
    case "clear":
      return { cwd, output: [] }
    default:
      return {
        cwd,
        output: [
          `${program}: command not found`,
          `type "help" for available commands`,
        ],
      }
  }
}

function LinuxWorkstation() {
  const terminalOutputRef = React.useRef<HTMLDivElement>(null)
  const terminalInputRef = React.useRef<HTMLInputElement>(null)
  const isSplashReady = useSplashReady()
  const [command, setCommand] = React.useState("")
  const [cwd, setCwd] = React.useState("/home/mohamed")
  const [commandHistory, setCommandHistory] = React.useState<string[]>([])
  const [historyIndex, setHistoryIndex] = React.useState<number | null>(null)
  const [history, setHistory] = React.useState([
    { command: "echo $STATUS", output: ["Open to new opportunities"] },
    { command: "help", output: terminalResponses.help },
  ])

  React.useEffect(() => {
    const terminalOutput = terminalOutputRef.current

    if (!terminalOutput) {
      return
    }

    terminalOutput.scrollTo({
      top: terminalOutput.scrollHeight,
      behavior: "smooth",
    })
  }, [history])

  React.useEffect(() => {
    if (!isSplashReady) {
      return
    }

    const focusTimer = window.setTimeout(() => {
      terminalInputRef.current?.focus()
    }, 450)

    return () => {
      window.clearTimeout(focusTimer)
    }
  }, [isSplashReady])

  function runCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedCommand = command.trim()

    if (!normalizedCommand) {
      return
    }

    if (normalizedCommand === "clear") {
      setHistory([])
      setCommand("")
      setCommandHistory((currentHistory) => [
        ...currentHistory,
        normalizedCommand,
      ])
      setHistoryIndex(null)
      return
    }

    const result = runShellCommand(normalizedCommand, cwd)

    setHistory((currentHistory) => [
      ...currentHistory,
      {
        command: `${formatPath(cwd)} $ ${normalizedCommand}`,
        output: result.output,
      },
    ])
    setCwd(result.cwd)
    setCommandHistory((currentHistory) => [
      ...currentHistory,
      normalizedCommand,
    ])
    setHistoryIndex(null)
    setCommand("")
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault()

      const nextIndex =
        historyIndex === null
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1)

      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex)
        setCommand(commandHistory[nextIndex] ?? "")
      }
    }

    if (event.key === "ArrowDown") {
      event.preventDefault()

      if (historyIndex === null) {
        return
      }

      const nextIndex = historyIndex + 1

      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(null)
        setCommand("")
        return
      }

      setHistoryIndex(nextIndex)
      setCommand(commandHistory[nextIndex] ?? "")
    }

    if (event.key === "Tab") {
      event.preventDefault()

      const currentEntries = directories[cwd] ?? []
      const commands = [
        "help",
        "pwd",
        "whoami",
        "ls",
        "ls -la",
        "cd",
        "cat",
        "echo",
        "date",
        "clear",
      ]
      const suggestions = [...commands, ...currentEntries]
      const match = suggestions.find((item) => item.startsWith(command.trim()))

      if (match) {
        setCommand(match)
      }
    }
  }

  return (
    <aside className="relative min-h-[34rem] overflow-hidden border border-border/70 bg-background/20 font-mono text-xs text-muted-foreground backdrop-blur-xl lg:min-h-[39rem]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_38%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_38%,transparent)_1px,transparent_1px)] bg-[size:42px_42px] opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent_42%),linear-gradient(to_bottom,color-mix(in_oklch,var(--background)_18%,transparent),color-mix(in_oklch,var(--background)_86%,transparent))]" />

      <div className="relative flex items-center justify-between border-b border-border/70 bg-background/30 px-4 py-3">
        <div className="flex items-center gap-2 text-foreground">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2">mohamed@portfolio:~</span>
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <LockKey weight="duotone" className="size-4 text-primary" />
          <span>ssh secure</span>
        </div>
      </div>

      <div className="relative grid gap-4 p-4">
        <div className="border border-border/70 bg-background/35 p-4 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-foreground">
              <TerminalWindow
                weight="duotone"
                className="size-4 text-primary"
              />
              <span>developer-profile</span>
            </div>
            <span className="border border-emerald-500/35 bg-emerald-500/10 px-2 py-1 text-emerald-500">
              Works
            </span>
          </div>
          <div className="space-y-2 leading-6">
            <p>
              <span className="text-primary">$</span> cat ./mohamed/summary.txt
            </p>
            <p className="pl-4 text-foreground">
              Full Stack Engineer focused on production-ready web apps.
            </p>
            <p>
              <span className="text-primary">$</span> grep --skills ./resume.md
            </p>
            <p className="pl-4">
              React Next.js TypeScript Node.js NestJS Docker PostgreSQL SEO
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_0.85fr]">
          <div className="border border-border/70 bg-background/30 p-4 backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-2 text-foreground">
              <HardDrives weight="duotone" className="size-4 text-primary" />
              <span>profile.info</span>
            </div>
            <div className="space-y-2">
              {profileFacts.map(([name, value]) => (
                <div
                  key={name}
                  className="grid grid-cols-[4.5rem_1fr] items-start gap-3 border-b border-border/50 pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="text-muted-foreground">{name}</span>
                  <span className="text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border/70 bg-background/30 p-4 backdrop-blur-xl">
            <div className="mb-3 text-foreground">skills.progress</div>
            <div className="space-y-3">
              {skillProgress.map(([label, value]) => (
                <div key={label} className="space-y-1.5">
                  <div className="flex justify-between">
                    <span>{label}</span>
                    <span className="text-primary">{value}</span>
                  </div>
                  <div className="h-1.5 bg-muted">
                    <div
                      className="h-full bg-primary"
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-border/70 bg-background/30 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between text-foreground">
            <span>interactive-shell</span>
            <span className="text-muted-foreground">type help</span>
          </div>
          <div
            ref={terminalOutputRef}
            className="max-h-40 space-y-3 overflow-y-auto pr-1 leading-6"
          >
            {history.map((entry, index) => (
              <div key={`${entry.command}-${index}`}>
                <p className="text-foreground">
                  <span className="text-primary">$</span> {entry.command}
                </p>
                {entry.output.map((line) => (
                  <p key={line} className="pl-4">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <form
            onSubmit={runCommand}
            className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3"
          >
            <span className="text-primary">{formatPath(cwd)} $</span>
            <input
              ref={terminalInputRef}
              value={command}
              onChange={(event) => setCommand(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Portfolio terminal command"
              placeholder='Type "help" for commands...'
              className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/70"
            />
            <div className="h-5 w-2 animate-pulse bg-primary" />
          </form>
        </div>
      </div>
    </aside>
  )
}

export { LinuxWorkstation }
