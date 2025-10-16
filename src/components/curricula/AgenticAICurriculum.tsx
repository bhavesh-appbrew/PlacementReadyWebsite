'use client'

import { motion } from 'framer-motion'
import { 
  Cpu, 
  Clock, 
  CheckCircle, 
  Users, 
  BookOpen,
  ArrowRight,
  Brain,
  Zap,
  Bot,
  Sparkles,
  Database,
  Globe
} from 'lucide-react'

const AgenticAICurriculum = () => {
  const curriculum = {
    title: 'Agentic AI Development',
    subtitle: 'Next-Generation Intelligent Systems',
    duration: '8 Weeks',
    totalHours: '64+ Hours',
    projects: '6 AI Applications',
    level: 'Intermediate to Advanced',
    
    phases: [
      {
        title: 'Phase 1: AI Fundamentals (Weeks 1-2)',
        duration: '2 weeks',
        description: 'Introduction to AI and LLMs',
        topics: [
          'Introduction to Large Language Models',
          'OpenAI API Integration',
          'Basic Prompt Engineering',
          'API Cost Management',
          'Simple Chatbot Development',
          'AI Ethics & Safety Basics'
        ],
        projects: ['Basic AI Chatbot'],
        skills: ['LLM Integration', 'Prompt Engineering', 'API Usage']
      },
      {
        title: 'Phase 2: Building AI Applications (Weeks 3-5)',
        duration: '3 weeks', 
        description: 'Create practical AI applications',
        topics: [
          'Advanced Prompt Techniques',
          'Function Calling in AI',
          'Building AI Agents',
          'Memory in AI Systems',
          'Tool Integration',
          'Error Handling in AI Apps',
          'User Interface for AI',
          'Basic RAG Implementation'
        ],
        projects: ['AI Assistant App', 'Document Q&A Tool', 'AI Code Helper'],
        skills: ['AI Application Development', 'User Experience', 'RAG Basics']
      },
      {
        title: 'Phase 3: Advanced Features (Weeks 6-7)',
        duration: '2 weeks',
        description: 'Advanced AI application features',
        topics: [
          'Vector Embeddings Basics',
          'Simple Vector Database Setup',
          'Knowledge Base Integration',
          'Multi-step AI Workflows',
          'AI Application Security',
          'Performance Optimization',
          'Real-time AI Features',
          'AI Application Testing'
        ],
        projects: ['Knowledge Base AI', 'AI Workflow System'],
        skills: ['Vector Databases', 'AI Workflows', 'Security']
      },
      {
        title: 'Phase 4: Deployment & Portfolio (Week 8)',
        duration: '1 week',
        description: 'Deploy AI applications',
        topics: [
          'AI Application Deployment',
          'Environment Configuration',
          'Monitoring AI Applications',
          'Cost Optimization',
          'Building AI Portfolio',
          'AI Career Preparation',
          'Industry Best Practices',
          'Future Learning Path'
        ],
        projects: ['Deploy AI Applications', 'AI Portfolio Website'],
        skills: ['Deployment', 'Portfolio Building', 'Career Preparation']
      }
    ],
    
    tools: [
      { name: 'OpenAI API', icon: Brain },
      { name: 'LangChain', icon: Bot },
      { name: 'Pinecone', icon: Database },
      { name: 'Hugging Face', icon: Sparkles },
      { name: 'Streamlit', icon: Globe },
      { name: 'FastAPI', icon: Zap }
    ],
    
    outcomes: [
      'Build practical AI applications using modern APIs',
      'Integrate AI features into web applications',
      'Understand prompt engineering for better results',
      'Create AI-powered user experiences',
      'Deploy AI applications to production',
      'Build a portfolio of AI projects'
    ],
    
    useCases: [
      { name: 'Customer Support AI', description: 'Automated help desk systems' },
      { name: 'Content Generation', description: 'AI-powered writing assistants' },
      { name: 'Research Assistant', description: 'Intelligent research and analysis' },
      { name: 'Code Assistant', description: 'AI-powered development tools' },
      { name: 'Sales Assistant', description: 'Intelligent sales automation' },
      { name: 'Personal Tutor', description: 'Adaptive learning systems' }
    ]
  }

  return (
    <section id="agentic-ai-curriculum" className="py-20 lg:py-32 bg-gradient-to-br from-green-50 to-emerald-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-green-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-emerald-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-4">
            <Cpu className="w-4 h-4 mr-2" />
            Detailed Curriculum
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {curriculum.title}
            <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {curriculum.subtitle}
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-green-600" />
              {curriculum.duration}
            </div>
            <div className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-green-600" />
              {curriculum.totalHours}
            </div>
            <div className="flex items-center">
              <Bot className="w-5 h-5 mr-2 text-green-600" />
              {curriculum.projects}
            </div>
          </div>

          {/* AI Use Cases */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <p className="text-sm font-medium text-gray-600 mb-4">Build AI solutions for:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {curriculum.useCases.map((useCase, index) => (
                <div key={index} className="text-center p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                  <h4 className="font-semibold text-green-700 text-sm">{useCase.name}</h4>
                  <p className="text-xs text-gray-600">{useCase.description}</p>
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
              <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{phase.title}</h3>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {phase.duration}
                  </span>
                </div>
                <p className="text-green-100">{phase.description}</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-green-600" />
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
                      <Bot className="w-4 h-4 mr-2 text-green-600" />
                      Projects & Skills
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Projects:</p>
                        <ul className="space-y-1">
                          {phase.projects.map((project, projectIndex) => (
                            <li key={projectIndex} className="text-gray-700 text-sm flex items-center">
                              <ArrowRight className="w-3 h-3 mr-2 text-green-500" />
                              {project}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Key Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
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

        {/* Tools & Frameworks */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">AI Tools & Frameworks</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {curriculum.tools.map((tool, index) => {
              const IconComponent = tool.icon
              return (
                <div key={index} className="flex flex-col items-center p-4 rounded-lg border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors">
                  <IconComponent className="w-8 h-8 text-green-600 mb-2" />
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
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">What You'll Build</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {curriculum.outcomes.map((outcome, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-5 h-5 mr-3 text-emerald-300 mt-0.5 flex-shrink-0" />
                <span className="text-green-100">{outcome}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AgenticAICurriculum