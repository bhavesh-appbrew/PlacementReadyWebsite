'use client'

import { motion } from 'framer-motion'
import { 
  Layers, 
  Clock, 
  CheckCircle, 
  Users, 
  BookOpen,
  ArrowRight,
  Database,
  Server,
  Globe,
  Shield,
  TrendingUp,
  Zap
} from 'lucide-react'

const SystemDesignCurriculum = () => {
  const curriculum = {
    title: 'System Design Mastery',
    subtitle: 'Scalable Architecture & Real-world Systems',
    duration: '10 Weeks',
    totalHours: '80+ Hours',
    caseStudies: '12 Real Case Studies',
    level: 'Advanced',
    
    phases: [
      {
        title: 'Phase 1: System Design Fundamentals (Weeks 1-3)',
        duration: '3 weeks',
        description: 'Core concepts for scalable systems',
        topics: [
          'Scalability Principles',
          'Load Balancing Basics',
          'Database Fundamentals (SQL vs NoSQL)',
          'Caching Strategies (Redis)',
          'API Design & REST',
          'Basic System Architecture',
          'Performance Metrics',
          'Trade-off Analysis'
        ],
        projects: ['Simple Load Balancer Design'],
        skills: ['System Thinking', 'Architecture Basics', 'Trade-offs']
      },
      {
        title: 'Phase 2: Core System Components (Weeks 4-6)',
        duration: '3 weeks', 
        description: 'Essential building blocks of large systems',
        topics: [
          'Database Sharding & Replication',
          'Message Queues & Event Streaming',
          'Microservices vs Monoliths',
          'CDN & Content Delivery',
          'Rate Limiting & Throttling',
          'Consistent Hashing',
          'Data Partitioning Strategies',
          'Monitoring & Logging'
        ],
        projects: ['Chat Application Architecture'],
        skills: ['Distributed Systems', 'Data Management', 'Service Design']
      },
      {
        title: 'Phase 3: Interview Case Studies (Weeks 7-8)',
        duration: '2 weeks',
        description: 'Practice with real interview scenarios',
        topics: [
          'Design Twitter/Social Media Feed',
          'Design URL Shortener (like bit.ly)',
          'Design Chat Application (WhatsApp)',
          'Design Video Streaming (YouTube)',
          'Design Ride Sharing (Uber)',
          'Design Food Delivery (Swiggy)',
          'Design Payment System (PhonePe)',
          'Design E-commerce (Amazon)'
        ],
        projects: ['System Design Portfolio'],
        skills: ['Interview Problem Solving', 'Design Communication', 'Requirements Analysis']
      },
      {
        title: 'Phase 4: Interview Mastery (Weeks 9-10)',
        duration: '2 weeks',
        description: 'Perfect your system design interview skills',
        topics: [
          'System Design Interview Framework',
          'Requirements Gathering Process',
          'Capacity Estimation Techniques',
          'Drawing System Diagrams',
          'Handling Follow-up Questions',
          'Common Interview Mistakes',
          'Mock Interview Practice',
          'Presentation Skills'
        ],
        projects: ['Mock Interview Sessions'],
        skills: ['Interview Communication', 'Problem Framework', 'Confident Presentation']
      }
    ],
    
    tools: [
      { name: 'AWS/GCP/Azure', icon: Globe },
      { name: 'Docker', icon: Server },
      { name: 'Kubernetes', icon: Server },
      { name: 'Redis', icon: Database },
      { name: 'Nginx', icon: Shield },
      { name: 'Monitoring Tools', icon: TrendingUp }
    ],
    
    outcomes: [
      'Confidently approach system design interviews',
      'Design scalable systems for common use cases',
      'Understand fundamental system design concepts',
      'Communicate technical ideas clearly',
      'Analyze trade-offs in system architecture',
      'Handle follow-up questions in interviews'
    ],
    
    companies: [
      { name: 'Zerodha', description: 'Trading Platform Architecture' },
      { name: 'PhonePe', description: 'Payment System Design' },
      { name: 'Swiggy', description: 'Food Delivery System' },
      { name: 'CRED', description: 'Credit Card Platform' },
      { name: 'Razorpay', description: 'Payment Gateway' },
      { name: 'Flipkart', description: 'E-commerce Platform' }
    ]
  }

  return (
    <section id="system-design-curriculum" className="py-20 lg:py-32 bg-gradient-to-br from-orange-50 to-red-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-red-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-4">
            <Layers className="w-4 h-4 mr-2" />
            Detailed Curriculum
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {curriculum.title}
            <br />
            <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              {curriculum.subtitle}
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-orange-600" />
              {curriculum.duration}
            </div>
            <div className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-orange-600" />
              {curriculum.totalHours}
            </div>
            <div className="flex items-center">
              <Layers className="w-5 h-5 mr-2 text-orange-600" />
              {curriculum.caseStudies}
            </div>
          </div>

          {/* Indian Tech Companies Case Studies */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <p className="text-sm font-medium text-gray-600 mb-4">Real case studies from:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {curriculum.companies.map((company, index) => (
                <div key={index} className="text-center p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-100">
                  <h4 className="font-semibold text-orange-700">{company.name}</h4>
                  <p className="text-xs text-gray-600">{company.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Curriculum Phases */}
        <div className="space-y-8 mb-16">
          {curriculum.phases.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{phase.title}</h3>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {phase.duration}
                  </span>
                </div>
                <p className="text-orange-100">{phase.description}</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-orange-600" />
                      Topics Covered
                    </h4>
                    <ul className="space-y-2">
                      {phase.topics.map((topic, topicIndex) => (
                        <li key={topicIndex} className="flex items-start">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <Layers className="w-4 h-4 mr-2 text-orange-600" />
                      Projects & Skills
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Projects:</p>
                        <ul className="space-y-1">
                          {phase.projects.map((project, projectIndex) => (
                            <li key={projectIndex} className="text-gray-700 text-sm flex items-center">
                              <ArrowRight className="w-3 h-3 mr-2 text-orange-500" />
                              {project}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Key Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Tools & Technologies</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {curriculum.tools.map((tool, index) => {
              const IconComponent = tool.icon
              return (
                <div key={index} className="flex flex-col items-center p-4 rounded-lg border border-gray-100 hover:border-orange-200 hover:bg-orange-50 transition-colors">
                  <IconComponent className="w-8 h-8 text-orange-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">{tool.name}</span>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Learning Outcomes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">What You'll Master</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {curriculum.outcomes.map((outcome, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-5 h-5 mr-3 text-red-300 mt-0.5 flex-shrink-0" />
                <span className="text-orange-100">{outcome}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SystemDesignCurriculum