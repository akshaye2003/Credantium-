import type { Metadata } from "next"
import { Inter, Syne } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["600", "700"],
})

export const metadata: Metadata = {
  title: "Credantium - AI Automation Agency",
  description: "Custom AI & Automation solutions for real business problems. We design, develop, and deploy bespoke AI systems.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${syne.variable} font-sans antialiased`}>
        <div className="grain-overlay" aria-hidden />
        {children}
      </body>
    </html>
  )
}
