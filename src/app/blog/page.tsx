import { Metadata } from 'next'
import BlogSection from '@/components/BlogSection'

export const metadata: Metadata = {
  title: 'Blog - Latest Tech Insights & Career Tips | Placement Ready',
  description: 'Discover the latest trends in software engineering, placement preparation tips, interview guides, and career advice from industry experts at Placement Ready.',
  keywords: [
    'software engineering blog',
    'placement preparation',
    'interview tips',
    'coding tutorials',
    'tech career advice',
    'system design',
    'data structures algorithms',
    'web development',
    'AI development'
  ],
  openGraph: {
    title: 'Blog - Latest Tech Insights & Career Tips | Placement Ready',
    description: 'Discover the latest trends in software engineering, placement preparation tips, interview guides, and career advice from industry experts.',
    type: 'website',
    url: 'https://placementready.com/blog',
    images: [
      {
        url: 'https://placementready.com/og-blog.jpg',
        width: 1200,
        height: 630,
        alt: 'Placement Ready Blog - Tech Insights & Career Tips'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Latest Tech Insights & Career Tips | Placement Ready',
    description: 'Discover the latest trends in software engineering, placement preparation tips, interview guides, and career advice from industry experts.',
    images: ['https://placementready.com/twitter-blog.jpg']
  }
}

const BlogPage = () => {
  return (
    <main className="min-h-screen">
      <BlogSection />
    </main>
  )
}

export default BlogPage