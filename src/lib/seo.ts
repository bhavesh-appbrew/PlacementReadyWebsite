// SEO Configuration and utilities for Placement Ready website

export const siteConfig = {
  name: 'Placement Ready',
  title: 'Placement Ready - Transform Your Tech Career with PRSE Methodology',
  description: 'Master software engineering with our proven PRSE methodology. Get placed in top tech companies with 85% success rate. Programs in Web Development, DSA, System Design & AI.',
  url: 'https://placementready.com',
  ogImage: 'https://placementready.com/og-image.jpg',
  creator: '@placementready',
  keywords: [
    'placement preparation',
    'software engineering training',
    'PRSE methodology',
    'coding bootcamp alternative',
    'tech career transformation',
    'interview preparation',
    'web development course',
    'data structures algorithms',
    'system design training',
    'agentic AI development',
    'FAANG preparation',
    'software engineer placement',
    'coding interview prep',
    'programming skills development',
    'tech skill development',
    'computer science career',
    'full stack development',
    'machine learning career',
    'startup placement program',
    'software development mentorship'
  ]
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Placement Ready',
  alternateName: 'PlacementReady',
  url: 'https://placementready.com',
  logo: 'https://placementready.com/logo.png',
  description: 'Revolutionary software engineering education through PRSE methodology, transforming students into industry-ready professionals.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    addressCountry: 'IN'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9876543210',
    contactType: 'customer service',
    email: 'hello@placementready.tech'
  },
  sameAs: [
    'https://linkedin.com/company/placement-ready',
    'https://twitter.com/placementready',
    'https://instagram.com/placementready',
    'https://youtube.com/placementready'
  ],
  founder: [
    {
      '@type': 'Person',
      name: 'Bhavesh Bansal',
      jobTitle: 'Co-Founder',
      sameAs: 'https://www.linkedin.com/in/bhavesh-bansal-016879148/'
    },
    {
      '@type': 'Person',
      name: 'Vishal Sharma',
      jobTitle: 'Co-Founder', 
      sameAs: 'https://www.linkedin.com/in/vishal-sharma-715136141/'
    }
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'PRSE Training Programs',
    itemListElement: [
      {
        '@type': 'Course',
        name: 'Full-Stack Web Development',
        description: 'Complete web development training with modern frameworks and deployment',
        provider: 'Placement Ready',
        offers: {
          '@type': 'Offer',
          price: '25000',
          priceCurrency: 'INR'
        }
      },
      {
        '@type': 'Course',
        name: 'Data Structures & Algorithms',
        description: 'Master DSA for technical interviews and competitive programming',
        provider: 'Placement Ready',
        offers: {
          '@type': 'Offer',
          price: '25000',
          priceCurrency: 'INR'
        }
      },
      {
        '@type': 'Course',
        name: 'System Design Mastery',
        description: 'Learn to design scalable systems for senior engineering roles',
        provider: 'Placement Ready',
        offers: {
          '@type': 'Offer',
          price: '20000',
          priceCurrency: 'INR'
        }
      },
      {
        '@type': 'Course',
        name: 'Agentic AI Development',
        description: 'Build intelligent AI agents with modern LLM frameworks',
        provider: 'Placement Ready',
        offers: {
          '@type': 'Offer',
          price: '20000',
          priceCurrency: 'INR'
        }
      }
    ]
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '500+',
    bestRating: '5'
  }
}

export const blogStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Placement Ready Tech Blog',
  description: 'Latest insights on software engineering, career tips, interview preparation, and tech industry trends',
  url: 'https://placementready.com/blog',
  publisher: {
    '@type': 'Organization',
    name: 'Placement Ready',
    logo: {
      '@type': 'ImageObject',
      url: 'https://placementready.com/logo.png'
    }
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': 'https://placementready.com/blog'
  }
}

// SEO optimized meta tags for different pages
export const pageMetadata = {
  home: {
    title: 'Placement Ready - Transform Your Tech Career with PRSE Methodology',
    description: 'Master software engineering with our proven PRSE methodology. Get placed in top tech companies with 85% success rate. Programs in Web Development, DSA, System Design & AI.',
    keywords: siteConfig.keywords.slice(0, 15)
  },
  
  programs: {
    title: 'Tech Training Programs - Web Dev, DSA, System Design, AI | Placement Ready',
    description: 'Comprehensive tech training programs with industry mentorship. Individual courses (₹20-25k) and college partnerships available. 85% placement success rate.',
    keywords: [
      'tech training programs',
      'web development course',
      'DSA training',
      'system design course',
      'AI development program',
      'career readiness'
    ]
  },
  
  curriculum: {
    title: '24-Week PRSE Curriculum - Complete Software Engineering Training',
    description: 'Detailed 24-week curriculum covering foundations, specialization, and placement preparation. Master coding, system design, and interview skills.',
    keywords: [
      'software engineering curriculum',
      'PRSE methodology',
      '24 week program',
      'coding bootcamp curriculum',
      'tech career roadmap'
    ]
  },
  
  blog: {
    title: 'Tech Blog - Career Tips, Interview Prep & Industry Insights | Placement Ready',
    description: 'Expert insights on software engineering careers, interview preparation, coding tutorials, and tech industry trends from placement specialists.',
    keywords: [
      'tech blog',
      'software engineering blog',
      'interview preparation tips',
      'coding tutorials',
      'career advice',
      'tech industry insights'
    ]
  },
  
  about: {
    title: 'About Us - Revolutionizing Software Engineering Education | Placement Ready',
    description: 'Learn about Placement Ready\'s mission to bridge the gap between academic learning and industry requirements through innovative PRSE methodology.',
    keywords: [
      'about placement ready',
      'PRSE methodology',
      'software engineering education',
      'founders bhavesh vishal',
      'tech education company'
    ]
  }
}

// Common OpenGraph configuration
export const commonOGConfig = {
  type: 'website',
  siteName: siteConfig.name,
  images: [
    {
      url: siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: 'Placement Ready - Transform Your Tech Career'
    }
  ]
}

// Twitter Card configuration
export const twitterConfig = {
  card: 'summary_large_image',
  site: siteConfig.creator,
  creator: siteConfig.creator
}

// Generate FAQ structured data
export const faqStructuredData = (faqs: Array<{question: string, answer: string}>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
})

// Generate breadcrumb structured data
export const breadcrumbStructuredData = (items: Array<{name: string, url: string}>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
})

// Performance and SEO optimization headers
export const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
}

export const cacheHeaders = {
  'Cache-Control': 'public, max-age=31536000, immutable'
}

// SEO utility functions
export const generateMetaTags = (page: keyof typeof pageMetadata) => {
  const meta = pageMetadata[page]
  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords.join(', '),
    openGraph: {
      ...commonOGConfig,
      title: meta.title,
      description: meta.description,
      url: `${siteConfig.url}${page === 'home' ? '' : `/${page}`}`
    },
    twitter: {
      ...twitterConfig,
      title: meta.title,
      description: meta.description
    }
  }
}

export const generateCanonicalUrl = (path: string = '') => {
  return `${siteConfig.url}${path}`
}