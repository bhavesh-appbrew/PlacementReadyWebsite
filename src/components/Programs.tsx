'use client'

import { motion } from 'framer-motion'
import { trackEvent } from '@/lib/analytics'
import { 
  Code2, 
  Brain, 
  Cpu, 
  Layers, 
  CheckCircle, 
  Clock, 
  Users, 
  Star,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Building2,
  BookOpen
} from 'lucide-react'
import { useState, useEffect } from 'react'

const Programs = () => {
  const [activeTab, setActiveTab] = useState('individual')

  const curriculumLinks: Record<string, string> = {
    'web-dev': '#web-dev-curriculum',
    'dsa': '#dsa-curriculum', 
    'system-design': '#system-design-curriculum',
    'agentic-ai': '#agentic-ai-curriculum'
  }

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#college-programs' || hash === '#college-partnership') {
        setActiveTab('college')
      } else if (hash === '#individual-courses') {
        setActiveTab('individual')
      }
    }

    // Check initial hash
    handleHashChange()

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange)

    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])

  const individualCourses = [
    {
      id: 'web-dev',
      title: 'Full-Stack Web Development',
      price: '₹25,000',
      originalPrice: '₹35,000',
      duration: '16 Weeks',
      level: 'Beginner to Advanced',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
      popular: true,
      features: [
        'HTML5, CSS3, JavaScript (ES6+)',
        'React.js with Hooks & Context',
        'Node.js & Express.js Backend',
        'MongoDB Database Design',
        'RESTful API Development',
        'Authentication & Authorization',
        'Deployment & DevOps Basics',
        '5 Real-world Projects'
      ],
      curriculum: [
        'Frontend Fundamentals (4 weeks)',
        'React Ecosystem (4 weeks)',
        'Backend Development (4 weeks)',
        'Full-Stack Integration (3 weeks)',
        'Capstone Project (1 week)'
      ]
    },
    {
      id: 'dsa',
      title: 'Data Structures & Algorithms',
      price: '₹25,000',
      originalPrice: '₹35,000',
      duration: '12 Weeks',
      level: 'Intermediate',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      popular: true,
      features: [
        '15 Core Problem-Solving Patterns',
        'Time & Space Complexity Analysis',
        'Advanced Data Structures',
        'Dynamic Programming Mastery',
        'Graph Algorithms & Trees',
        'System Design Basics',
        '200+ Curated Problems',
        'Mock Interview Practice'
      ],
      curriculum: [
        'Pattern Recognition (3 weeks)',
        'Advanced Data Structures (3 weeks)',
        'Algorithm Design (3 weeks)',
        'Interview Preparation (2 weeks)',
        'Mock Assessments (1 week)'
      ]
    },
    {
      id: 'system-design',
      title: 'System Design Mastery',
      price: '₹20,000',
      originalPrice: '₹30,000',
      duration: '10 Weeks',
      level: 'Advanced',
      icon: Layers,
      color: 'from-orange-500 to-red-500',
      features: [
        'Scalability Principles',
        'Database Design & Sharding',
        'Caching Strategies',
        'Load Balancing & CDNs',
        'Microservices Architecture',
        'Real Case Studies (Zerodha, PhonePe)',
        'Trade-off Analysis',
        'System Design Interviews'
      ],
      curriculum: [
        'System Design Fundamentals (3 weeks)',
        'Scalability Patterns (3 weeks)',
        'Case Study Deep-dives (2 weeks)',
        'Design Interviews (2 weeks)'
      ]
    },
    {
      id: 'agentic-ai',
      title: 'Agentic AI Development',
      price: '₹20,000',
      originalPrice: '₹30,000',
      duration: '8 Weeks',
      level: 'Intermediate',
      icon: Cpu,
      color: 'from-green-500 to-emerald-500',
      features: [
        'LLM Integration & APIs',
        'Prompt Engineering',
        'AI Agent Architecture',
        'RAG Implementation',
        'Vector Databases',
        'Multi-Agent Systems',
        'AI-Powered Applications',
        'Industry Use Cases'
      ],
      curriculum: [
        'AI Fundamentals (2 weeks)',
        'Agent Development (3 weeks)',
        'Advanced Techniques (2 weeks)',
        'Project Implementation (1 week)'
      ]
    }
  ]

  const collegeProgram = {
    title: 'PRSE College Partnership Program',
    subtitle: 'Placement-Ready Software Engineer Curriculum',
    duration: '24 Weeks',
    students: '2000+ Students Trained',
    placement: '95% Success Rate',
    features: [
      'Complete Industry-Ready Curriculum',
      'Pattern-Based DSA Learning',
      'Build Your Own React Framework',
      'Real-world System Design Cases',
      'Agentic AI Integration',
      'Rigorous ACP Assessment',
      'Career Preparation & Mock Interviews',
      'Industry Mentor Network',
      'Career Readiness Training',
      'Certificate of Completion'
    ],
    phases: [
      {
        title: 'Phase 1: Foundation (Weeks 1-6)',
        topics: ['Programming Fundamentals', 'DSA Basics', 'Problem-Solving Patterns', 'Code Quality & Testing']
      },
      {
        title: 'Phase 2: Development (Weeks 7-14)',
        topics: ['Full-Stack Development', 'Build Your Own React', 'Database Design', 'API Development']
      },
      {
        title: 'Phase 3: Advanced (Weeks 15-20)',
        topics: ['System Design', 'Scalability', 'Agentic AI', 'Advanced Algorithms']
      },
      {
        title: 'Phase 4: Preparation (Weeks 21-24)',
        topics: ['Interview Preparation', 'Portfolio Building', 'Mock Interviews', 'Placement Drive']
      }
    ]
  }

  return (
    <section id="programs" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-purple-50/30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4 mr-2" />
            Choose Your Path
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Programs Designed for
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Career Success
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Whether you're an individual looking to upskill or a college seeking to transform your curriculum, 
            we have the perfect program for you.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-16"
        >
          <div className="inline-flex items-center p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => {
                setActiveTab('individual')
                window.history.pushState(null, '', '#individual-courses')
              }}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'individual'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Users className="w-4 h-4 mr-2" />
              Individual Courses
            </button>
            <button
              onClick={() => {
                setActiveTab('college')
                window.history.pushState(null, '', '#college-programs')
              }}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'college'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Building2 className="w-4 h-4 mr-2" />
              College Partnership
            </button>
          </div>
        </motion.div>

        {/* Individual Courses */}
        {activeTab === 'individual' && (
          <motion.div
            id="individual-courses"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {individualCourses.map((course, index) => {
              const IconComponent = course.icon
              return (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="relative h-full bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                    {/* Popular Badge */}
                    {course.popular && (
                      <div className="absolute top-4 right-4 z-10">
                        <div className="flex items-center px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xs font-medium">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </div>
                      </div>
                    )}

                    {/* Header */}
                    <div className={`p-6 bg-gradient-to-r ${course.color} text-white`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-white/20 rounded-lg">
                            <IconComponent className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{course.title}</h3>
                            <p className="text-white/80 text-sm">{course.level}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-baseline space-x-2 mb-4">
                        <span className="text-3xl font-bold">{course.price}</span>
                        <span className="text-white/60 line-through">{course.originalPrice}</span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-white/80">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {course.duration}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="space-y-6">
                        {/* Features */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">What You'll Learn</h4>
                          <div className="space-y-2">
                            {course.features.slice(0, 4).map((feature, idx) => (
                              <div key={idx} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-600">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                          <button 
                            onClick={() => {
                              // Track enrollment click
                              trackEvent.enrollmentClick(course.title);
                              trackEvent.whatsappClick('enrollment', course.title);
                              
                              const message = `I want to enroll in ${course.title}`;
                              const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                              window.open(whatsappUrl, '_blank');
                            }}
                            className={`w-full bg-gradient-to-r ${course.color} text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 group`}
                          >
                            <span>Enroll Now</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </button>
                          
                          <a
                            href={curriculumLinks[course.id]}
                            className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 flex items-center justify-center space-x-2 group"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>View Detailed Curriculum</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* College Partnership Program */}
        {activeTab === 'college' && (
          <motion.div
            id="college-programs"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-primary-600 to-purple-700 rounded-3xl text-white overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="p-8 lg:p-12">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold">{collegeProgram.title}</h3>
                    <p className="text-primary-100">{collegeProgram.subtitle}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{collegeProgram.duration}</div>
                    <div className="text-primary-200 text-sm">Complete Program</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{collegeProgram.students}</div>
                    <div className="text-primary-200 text-sm">Successfully Trained</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">{collegeProgram.placement}</div>
                    <div className="text-primary-200 text-sm">Placement Success</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="bg-white text-gray-900 p-8 lg:p-12">
                {/* Program Phases */}
                <div className="mb-12">
                  <h4 className="text-xl font-bold mb-6">Program Structure</h4>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {collegeProgram.phases.map((phase, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="p-4 bg-gray-50 rounded-xl border border-gray-100"
                      >
                        <h5 className="font-semibold text-primary-600 mb-2">{phase.title}</h5>
                        <ul className="space-y-1">
                          {phase.topics.map((topic, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-start">
                              <span className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 mr-2 flex-shrink-0" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold mb-6">Program Highlights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {collegeProgram.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      // Track college program click
                      trackEvent.enrollmentClick('PRSE College Partnership Program');
                      trackEvent.whatsappClick('college_demo', 'PRSE College Partnership Program');
                      
                      const message = `I want to enroll in PRSE College Partnership Program`;
                      const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                      window.open(whatsappUrl, '_blank');
                    }}
                    className="flex-1 bg-gradient-to-r from-primary-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <span>Schedule College Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a 
                    href="/prse.pdf" 
                    download="PRSE_Curriculum.pdf"
                    onClick={() => {
                      trackEvent.curriculumDownload('PRSE College Partnership Program');
                    }}
                    className="flex-1 border border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-medium hover:bg-primary-50 transition-colors text-center inline-block"
                  >
                    Download Curriculum
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

export default Programs