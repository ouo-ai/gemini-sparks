import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gemini-sparks.org'

export const metadata: Metadata = {
  title: 'Gemini-sparks | AI Prompt Workspace for Creative Teams',
  description: 'Gemini-sparks helps creators turn rough ideas into Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative direction.',
  keywords: ['Gemini-sparks', 'Gemini Sparks', 'Gemini prompt workspace', 'AI prompt workspace', 'prompt engineering', 'creative direction', 'marketing AI', 'product briefs'],
  authors: [{ name: 'Gemini-sparks' }],
  creator: 'Gemini-sparks',
  publisher: 'Gemini-sparks',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Gemini-sparks',
    title: 'Gemini-sparks | AI Prompt Workspace for Creative Teams',
    description: 'Gemini-sparks helps creators turn rough ideas into Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative direction.',
    images: [
      {
        url: '/images/precision-workflow.png',
        width: 1200,
        height: 630,
        alt: 'Gemini-sparks - AI Workspace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gemini-sparks | AI Prompt Workspace for Creative Teams',
    description: 'Gemini-sparks helps creators turn rough ideas into Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative direction.',
    images: ['/images/precision-workflow.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#09090B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Gemini-sparks',
        description: 'Gemini-sparks is an independent AI prompt workspace for creators, marketers, and builders to turn rough ideas into Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative direction.',
        publisher: {
          '@id': `${siteUrl}/#organization`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Gemini-sparks',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/icon.svg`,
        },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${siteUrl}/#software`,
        name: 'Gemini-sparks',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: 'Web',
        description: 'An independent AI prompt workspace that transforms rough ideas into Gemini-ready prompts, campaign angles, product briefs, and launch-ready creative direction.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: 'Waitlist access for the planned Gemini-sparks prompt workspace',
        },
        creator: {
          '@id': `${siteUrl}/#organization`,
        },
      },
    ],
  }

  return (
    <html lang="en" className="bg-[#09090B]">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
