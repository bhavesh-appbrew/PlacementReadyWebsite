'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Code2, 
  Zap, 
  Target, 
  Lightbulb, 
  Rocket,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: 'Pattern-Based DSA Mastery',
      description: 'Stop grinding 500+ random problems. Master 15 core patterns that solve 90% of coding interviews.',
      highlight: 'Smart Learning Approach',
      stats: '15 Patterns > 500 Problems',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Code2,
      title: 'Build Your Own React',
      description: 'Understand React from first principles by building your own version. No black-box learning.',
      highlight: 'First-Principles Approach',
      stats: '100% Conceptual Clarity',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Industry-Grade System Design',
      description: 'Learn with real case studies from Zerodha, PhonePe, and other Indian unicorns.',
      highlight: 'Real-World Learning',
      stats: 'Live Case Studies',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Target,
      title: 'Cutting-Edge Agentic AI',
      description: 'Stay ahead with AI agent development, prompt engineering, and LLM integration.',
      highlight: 'Future-Ready Skills',
      stats: 'AI-First Curriculum',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Lightbulb,
      title: 'ACP Assessment Framework',
      description: 'Rigorous evaluation system that ensures genuine skill development, not just completion.',
      highlight: 'Quality Assurance',
      stats: '3-Tier Assessment',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      icon: Rocket,
      title: 'Elite Career Preparation',
      description: 'Limited but high-quality mock interviews with industry veterans. Quality over quantity.',
      highlight: 'Premium Preparation',
      stats: '95% Success Rate',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-gray-100/50 bg-[size:20px_20px] [mask-image:radial-gradient(white,transparent_70%)]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            What Makes Us Different
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Revolutionary Learning
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              That Actually Works
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We've reimagined software engineering education from the ground up. 
            No more outdated bootcamps or theoretical courses. Welcome to the future of tech education.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
              >
                {/* Card */}
                <div className="relative h-full bg-white rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                  {/* Gradient Border Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl p-0.5`}>
                    <div className="w-full h-full bg-white rounded-2xl" />
                  </div>
                  
                  <div className="relative p-8">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-7 h-7" />
                    </div>

                    {/* Content */}
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-medium text-gray-500 mb-1">
                          {feature.highlight}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors">
                          {feature.title}
                        </h3>
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>

                      {/* Stats Badge */}
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium">
                        {feature.stats}
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowUpRight className="w-5 h-5 text-primary-600" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center mt-16 lg:mt-20"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl border border-primary-100">
            <div className="text-left sm:text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Ready to Experience the Difference?
              </h3>
              <p className="text-gray-600">
                Join thousands of engineers who've transformed their careers with our proven methodology.
              </p>
            </div>
            <a
              href="#programs"
              className="flex-shrink-0 inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium transition-colors duration-200"
            >
              Explore Programs
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features