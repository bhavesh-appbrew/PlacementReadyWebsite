import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Placement Ready - Elite Software Engineering Programs | Transform Your Career',
  description: 'Join Placement Ready\'s revolutionary PRSE program. Master DSA patterns, system design, and full-stack development with our industry-leading curriculum. Get placement-ready in 24 weeks.',
  keywords: 'placement ready, software engineering, DSA, system design, full stack development, coding bootcamp, career transformation, tech placement, programming courses',
  authors: [{ name: 'Placement Ready Team' }],
  creator: 'Placement Ready',
  publisher: 'Placement Ready',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://placementready.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
    },
  },
  openGraph: {
    title: 'Placement Ready - Elite Software Engineering Programs',
    description: 'Transform your career with our revolutionary PRSE program. Industry-leading curriculum designed for elite talent development.',
    url: 'https://placementready.com',
    siteName: 'Placement Ready',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Placement Ready - Elite Software Engineering Programs',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Placement Ready - Elite Software Engineering Programs',
    description: 'Transform your career with our revolutionary PRSE program. Industry-leading curriculum designed for elite talent development.',
    images: ['/twitter-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#3b82f6" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Placement Ready",
              "url": "https://placementready.com",
              "logo": "https://placementready.com/logo.png",
              "description": "Elite software engineering programs designed for career transformation and placement success.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-XXXXXXXXXX",
                "contactType": "Customer Service"
              },
              "sameAs": [
                "https://www.linkedin.com/in/bhavesh-bansal-016879148/",
                "https://www.linkedin.com/in/vishal-sharma-715136141/"
              ]
            })
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  )
}