import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://chaveirosuldailha.vercel.app"),
  title: "Chaveiro Sul da Ilha | (48) 98498-7858 | Chaveiro 24h - Florianópolis",
  description:
    "Serviços de chaveiro profissional em Florianópolis. Abertura de portas, cópia de chaves, troca de fechaduras e chaves codificadas. Atendimento 24h. Ligue: (48) 98498-7858",
  keywords:
    "chaveiro, abertura de portas, cópia de chaves, troca de fechaduras, chaves codificadas, 24h, Florianópolis, Sul da Ilha",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  verification: {
    google: "OQ18zxm5jwjtUma02of36qhsH3hzOuIvHqnZSk-kd_A",
  },
  openGraph: {
    title: "Chaveiro Sul da Ilha | (48) 98498-7858 | Chaveiro 24h - Florianópolis",
    description:
      "Perdeu as chaves do carro ou da casa? Não se preocupe! Serviços de chaveiro profissional em Florianópolis. Cópias rápidas e eficientes. Atendimento 24h!",

    type: "website",
    locale: "pt_BR",
    siteName: "Chaveiro Sul da Ilha",
    url: "https://chaveirosuldailha.vercel.app",
    images: [
      {
        url: "https://chaveirosuldailha.vercel.app/images/og-images.jpg",
        width: 1080,
        height: 1080,
        alt: "Chaveiro Sul da Ilha - Perdeu as chaves do carro ou da casa? Ligue (48) 98498-7858",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chaveiro Sul da Ilha | (48) 98498-7858 | Chaveiro 24h - Florianópolis",
    description:
      "Perdeu as chaves do carro ou da casa? Não se preocupe! Cópias rápidas e eficientes. Atendimento 24h em Florianópolis!",
    images: ["https://chaveirosuldailha.vercel.app/images/og-images.jpg"],
  },
  alternates: {
    canonical: "https://chaveirosuldailha.vercel.app",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content="OQ18zxm5jwjtUma02of36qhsH3hzOuIvHqnZSk-kd_A" />
      </head>
      <body className={`font-sans ${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
