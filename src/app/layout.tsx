import "@/styles/globals.css";
import { type Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import PlausibleProvider from 'next-plausible'

export const metadata: Metadata = {
  title: "SAT Buddy: Free SAT Study Tools for Math, Reading, Writing",
  description: "Boost your SAT scores with free online practice tests, timed quizzes, and detailed explanations. Comprehensive preparation for SAT Math, Reading, and Writing sections. Track your progress and improve your skills.",
  keywords: ["SAT practice", "free SAT prep", "SAT math", "SAT reading", "SAT writing", "SAT study guide", "SAT online tool"],
  openGraph: {
    title: "SAT Buddy: Free SAT Study Tools",
    description: "Comprehensive SAT preparation with free practice tests, timed quizzes, and detailed explanations for all SAT sections.",
    type: "website",
    locale: "en_US",
    url: "https://satbuddy.vehbi.me/",
    siteName: "SAT Buddy",
  },
  twitter: {
    card: "summary",
    title: "SAT Buddy: Free SAT Study Tools",
    description: "Comprehensive SAT preparation with free practice tests, timed quizzes, and detailed explanations for all SAT sections.",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
};

export const viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PlausibleProvider domain="satbuddy.vehbi.me" customDomain="https://plausible.vehbi.me" selfHosted trackOutboundLinks trackFileDownloads trackLocalhost>
      <html lang="en" className={`${GeistSans.variable}`}>
        <body>
          {/* Main Children */}
          {children}

          {/* React Scan */}
          {/* <script src="https://unpkg.com/react-scan/dist/auto.global.js"></script> */}

          {/* Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "EducationalOrganization",
                "name": "SAT Buddy",
                "description": "Free online SAT preparation platform offering practice tests and study resources.",
                "url": "https://satbuddy.vehbi.me/",
                "offers": {
                  "@type": "Offer",
                  "category": "Educational",
                  "price": "0"
                }
              })
            }}
          />
        </body>
      </html>
    </PlausibleProvider>
  );
}