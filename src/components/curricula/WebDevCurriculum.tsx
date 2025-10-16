'use client'

import { motion } from 'framer-motion'
import { 
  Code2, 
  Clock, 
  CheckCircle, 
  Users, 
  BookOpen,
  ArrowRight,
  Layers,
  Database,
  Server,
  Globe,
  Terminal,
  Smartphone
} from 'lucide-react'

const WebDevCurriculum = () => {
  const curriculum = {
    title: 'Full-Stack Web Development',
    subtitle: 'Complete Frontend to Backend Mastery',
    duration: '16 Weeks',
    totalHours: '120+ Hours',
    projects: '5 Real-world Projects',
    level: 'Beginner to Advanced',
    
    phases: [
      {
        title: 'Phase 1: Frontend Fundamentals (Weeks 1-4)',
        duration: '4 weeks',
        description: 'Master essential frontend technologies',
        topics: [
          'HTML5 & CSS3 Fundamentals',
          'JavaScript ES6+ Essentials',
          'DOM Manipulation & Events',
          'Responsive Design with Flexbox/Grid',
          'Git Version Control',
          'Browser Developer Tools'
        ],
        projects: ['Personal Portfolio Website'],
        skills: ['HTML5', 'CSS3', 'JavaScript', 'Git']
      },
      {
        title: 'Phase 2: React Development (Weeks 5-8)',
        duration: '4 weeks', 
        description: 'Build modern React applications',
        topics: [
          'React Components & JSX',
          'Props & State Management',
          'React Hooks (useState, useEffect)',
          'Event Handling in React',
          'React Router for Navigation',
          'API Integration with Axios'
        ],
        projects: ['Todo App with React', 'Weather Dashboard'],
        skills: ['React.js', 'Hooks', 'API Integration', 'React Router']
      },
      {
        title: 'Phase 3: Backend with Node.js (Weeks 9-12)',
        duration: '4 weeks',
        description: 'Server-side development fundamentals',
        topics: [
          'Node.js & NPM Basics',
          'Express.js Framework',
          'RESTful API Creation',
          'MongoDB & Mongoose',
          'Basic Authentication with JWT',
          'Error Handling & Validation'
        ],
        projects: ['REST API for Blog', 'User Auth System'],
        skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs']
      },
      {
        title: 'Phase 4: Full-Stack Integration (Weeks 13-15)',
        duration: '3 weeks',
        description: 'Connect frontend and backend',
        topics: [
          'Frontend-Backend Communication',
          'CORS & Middleware',
          'File Upload Handling',
          'Environment Variables',
          'Basic Testing with Jest',
          'Code Structure & Best Practices'
        ],
        projects: ['Full-Stack Blog Platform'],
        skills: ['Full-Stack Development', 'Testing', 'Best Practices']
      },
      {
        title: 'Phase 5: Deployment & Portfolio (Week 16)',
        duration: '1 week',
        description: 'Deploy projects and build portfolio',
        topics: [
          'Deployment on Vercel/Netlify',
          'MongoDB Atlas Setup',
          'Environment Configuration',
          'Portfolio Website Creation',
          'Resume & GitHub Optimization'
        ],
        projects: ['Deploy All Projects', 'Professional Portfolio'],
        skills: ['Deployment', 'Portfolio Building']
      }
    ],
    
    tools: [
      { name: 'VS Code', icon: Code2 },
      { name: 'React.js', icon: Code2 },
      { name: 'Node.js', icon: Server },
      { name: 'MongoDB', icon: Database },
      { name: 'Git/GitHub', icon: Terminal },
      { name: 'Vercel', icon: Globe }
    ],
    
    outcomes: [
      'Build complete web applications with React and Node.js',
      'Create RESTful APIs and integrate with databases',
      'Deploy projects to production environments',
      'Demonstrate full-stack development skills in interviews',
      'Build a professional portfolio with 3-4 projects'
    ]
  }

  return (
    <section id="web-dev-curriculum" className="py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-4">
            <Code2 className="w-4 h-4 mr-2" />
            Detailed Curriculum
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {curriculum.title}
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {curriculum.subtitle}
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              {curriculum.duration}
            </div>
            <div className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
              {curriculum.totalHours}
            </div>
            <div className="flex items-center">
              <Layers className="w-5 h-5 mr-2 text-blue-600" />
              {curriculum.projects}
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
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{phase.title}</h3>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {phase.duration}
                  </span>
                </div>
                <p className="text-blue-100">{phase.description}</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-blue-600" />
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
                      <Layers className="w-4 h-4 mr-2 text-blue-600" />
                      Projects & Skills
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Projects:</p>
                        <ul className="space-y-1">
                          {phase.projects.map((project, projectIndex) => (
                            <li key={projectIndex} className="text-gray-700 text-sm flex items-center">
                              <ArrowRight className="w-3 h-3 mr-2 text-blue-500" />
                              {project}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Key Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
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
                <div key={index} className="flex flex-col items-center p-4 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-colors">
                  <IconComponent className="w-8 h-8 text-blue-600 mb-2" />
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
          className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">What You'll Achieve</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {curriculum.outcomes.map((outcome, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-5 h-5 mr-3 text-cyan-300 mt-0.5 flex-shrink-0" />
                <span className="text-blue-100">{outcome}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default WebDevCurriculum