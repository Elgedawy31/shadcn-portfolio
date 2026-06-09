import type { Metadata } from "next"
import { JetBrains_Mono, Montserrat, Oxanium } from "next/font/google"

import "./globals.css"
import { CustomCursor } from "@/components/custom-cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SplashScreen } from "@/components/splash-screen"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const siteUrl = "https://mohamedelgedawy.com"
const profileImage = "/logo.png"
const resumeUrl = "/mohamed-elgedawy-frontend.pdf"
const previewImageUrl = `${siteUrl}${profileImage}`
const resumePreviewUrl = `${siteUrl}${resumeUrl}`

const fontHeading = Oxanium({
  subsets: ["latin"],
  variable: "--font-heading",
})

const fontSans = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohamed Elgedawy | Senior Frontend Engineer",
    template: "%s | Mohamed Elgedawy",
  },
  description:
    "Resume and portfolio of Mohamed Elgedawy, a Senior Frontend Engineer specializing in React, Next.js, TypeScript, responsive UI, performance optimization, REST API integration, and scalable component architecture.",
  applicationName: "Mohamed Elgedawy Portfolio",
  authors: [{ name: "Mohamed Elgedawy", url: siteUrl }],
  creator: "Mohamed Elgedawy",
  publisher: "Mohamed Elgedawy",
  category: "Portfolio",
  classification: "Senior Frontend Engineer Resume and Portfolio",
  keywords: [
    "Mohamed Elgedawy",
    "Mohamed Elgedawy resume",
    "Senior Frontend Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Frontend Engineer",
    "UI Engineer",
    "React Native Developer",
    "TanStack Query",
    "Zustand",
    "Tailwind CSS",
    "shadcn/ui",
    "Node.js",
    "REST APIs",
    "Performance Optimization",
    "Lighthouse",
    "Egypt software engineer",
  ],
  alternates: {
    canonical: "/",
    types: {
      "application/pdf": resumeUrl,
    },
  },
  icons: {
    icon: [
      {
        url: profileImage,
        type: "image/png",
        sizes: "1024x1536",
      },
    ],
    shortcut: profileImage,
    apple: [
      {
        url: profileImage,
        type: "image/png",
        sizes: "1024x1536",
      },
    ],
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: siteUrl,
    siteName: "mohamedelgedawy.com",
    title: "Mohamed Elgedawy | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer building scalable, high-performance web applications with React, Next.js, TypeScript, TanStack Query, and REST API integration.",
    firstName: "Mohamed",
    lastName: "Elgedawy",
    username: "mohamedelgedawy",
    gender: "male",
    images: [
      {
        url: previewImageUrl,
        width: 1024,
        height: 1536,
        alt: "Mohamed Elgedawy, Senior Frontend Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Elgedawy | Senior Frontend Engineer",
    description:
      "React, Next.js, TypeScript, TanStack Query, and performance-focused Senior Frontend Engineer with backend integration experience.",
    images: [
      {
        url: previewImageUrl,
        alt: "Mohamed Elgedawy, Senior Frontend Engineer",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "profile:first_name": "Mohamed",
    "profile:last_name": "Elgedawy",
    "profile:username": "mohamedelgedawy",
    "website:domain": "mohamedelgedawy.com",
    "resume:url": resumePreviewUrl,
    "contact:email": "mohamedelgedawy40@gmail.com",
    "linkedin:profile": "https://www.linkedin.com/in/mohamedelgedawy",
    "github:profile": "https://github.com/Elgedawy31",
  },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohamed Elgedawy",
  alternateName: "Mohamed Elgedawy Senior Frontend Engineer",
  jobTitle: "Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer with 4 years of experience building scalable, high-performance web applications using React, Next.js, TypeScript, and REST API integration.",
  url: siteUrl,
  image: previewImageUrl,
  email: "mailto:mohamedelgedawy40@gmail.com",
  telephone: "+201003098950",
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
  },
  sameAs: [
    "https://www.linkedin.com/in/mohamedelgedawy",
    "https://github.com/Elgedawy31",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Kafrelshiekh University",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "Tailwind CSS",
    "shadcn/ui",
    "TanStack Query",
    "Zustand",
    "Redux Toolkit",
    "React Hook Form",
    "Zod",
    "Jest",
    "React Testing Library",
    "Cypress",
    "Node.js",
    "Express.js",
    "NestJS",
    "REST APIs",
    "GraphQL",
    "React Native",
    "Docker",
    "CI/CD",
    "AWS",
    "SEO",
    "Performance Optimization",
    "Accessibility",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "Senior Frontend Engineer",
    skills:
      "React, Next.js, TypeScript, TanStack Query, Zustand, Tailwind CSS, REST APIs, Node.js, NestJS, Jest, Cypress",
  },
}

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: "Mohamed Elgedawy Resume and Portfolio",
  url: siteUrl,
  mainEntity: personJsonLd,
  relatedLink: [resumePreviewUrl],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "font-sans antialiased",
        fontSans.variable,
        fontHeading.variable,
        jetbrainsMono.variable
      )}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <CustomCursor />
          <SplashScreen>
            <SmoothScroll>{children}</SmoothScroll>
          </SplashScreen>
        </ThemeProvider>
      </body>
    </html>
  )
}
