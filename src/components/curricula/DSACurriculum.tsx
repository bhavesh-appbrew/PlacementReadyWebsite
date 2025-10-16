'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  Users, 
  BookOpen,
  ArrowRight,
  Target,
  TrendingUp,
  Zap,
  Code,
  Timer,
  Award
} from 'lucide-react'

const DSACurriculum = () => {
  const curriculum = {
    title: 'Data Structures & Algorithms',
    subtitle: 'Pattern-Based Problem Solving Mastery',
    duration: '12 Weeks',
    totalHours: '96+ Hours',
    problems: '200+ Curated Problems',
    level: 'Intermediate to Advanced',
    
    phases: [
      {
        title: 'Phase 1: Core Problem-Solving Patterns (Weeks 1-3)',
        duration: '3 weeks',
        description: 'Master the most important coding patterns',
        topics: [
          'Two Pointers Technique',
          'Sliding Window Pattern',
          'Fast & Slow Pointers',
          'Merge Intervals',
          'Tree Traversal (BFS/DFS)',
          'Binary Search Variations',
          'Top K Elements with Heaps',
          'Subsets & Permutations'
        ],
        projects: ['Pattern Practice Dashboard'],
        skills: ['Pattern Recognition', 'Problem-Solving', 'Algorithm Thinking']
      },
      {
        title: 'Phase 2: Data Structures Mastery (Weeks 4-6)',
        duration: '3 weeks', 
        description: 'Essential data structures for interviews',
        topics: [
          'Arrays & Strings Manipulation',
          'LinkedList Operations',
          'Stacks & Queues Applications',
          'Binary Trees & BST',
          'Hash Tables & Maps',
          'Graphs & Basic Algorithms',
          'Heaps & Priority Queues',
          'Trie for String Problems'
        ],
        projects: ['Data Structure Visualizer'],
        skills: ['Data Structure Implementation', 'Memory Management', 'Optimization']
      },
      {
        title: 'Phase 3: Dynamic Programming & Advanced (Weeks 7-9)',
        duration: '3 weeks',
        description: 'Advanced problem-solving techniques',
        topics: [
          'Dynamic Programming Fundamentals',
          'Common DP Patterns (Knapsack, LIS)',
          'Greedy Algorithm Approach',
          'Backtracking Problems',
          'Graph Algorithms (DFS, BFS)',
          'String Matching Algorithms',
          'Bit Manipulation Tricks',
          'Mathematical Problem Solving'
        ],
        projects: ['Algorithm Complexity Analyzer'],
        skills: ['Advanced Algorithms', 'Optimization', 'Complex Problem Solving']
      },
      {
        title: 'Phase 4: Interview Preparation (Weeks 10-11)',
        duration: '2 weeks',
        description: 'Master coding interviews',
        topics: [
          'Coding Interview Framework',
          'Problem-Solving Communication',
          'Time/Space Complexity Analysis',
          'Common Interview Questions',
          'Mock Interview Practice',
          'Code Optimization Techniques',
          'Handling Edge Cases',
          'Interview Best Practices'
        ],
        projects: ['Mock Interview Platform'],
        skills: ['Interview Communication', 'Problem Presentation', 'Confidence Building']
      },
      {
        title: 'Phase 5: Final Assessment (Week 12)',
        duration: '1 week',
        description: 'Comprehensive skill validation',
        topics: [
          'Timed Coding Challenges',
          'Company-Specific Practice',
          'Portfolio Code Review',
          'Interview Simulation',
          'Performance Assessment',
          'Improvement Planning'
        ],
        projects: ['Final Assessment Portfolio'],
        skills: ['Self-Assessment', 'Interview Readiness', 'Continuous Learning']
      }
    ],
    
    tools: [
      { name: 'LeetCode', icon: Code },
      { name: 'HackerRank', icon: Target },
      { name: 'CodeForces', icon: Award },
      { name: 'Visual Studio Code', icon: Code },
      { name: 'Algorithm Visualizer', icon: TrendingUp },
      { name: 'Big O Calculator', icon: Timer }
    ],
    
    outcomes: [
      'Solve 150+ algorithmic problems across key patterns',
      'Master time and space complexity analysis',
      'Confidently approach coding interviews at top companies',
      'Implement common data structures from scratch',
      'Apply pattern-based problem-solving approach',
      'Communicate solutions clearly during interviews'
    ],
    
    companies: ['Google', 'Meta', 'Amazon', 'Microsoft', 'Apple', 'Netflix']
  }

  return (
    <section id="dsa-curriculum" className="py-20 lg:py-32 bg-gradient-to-br from-purple-50 to-pink-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-pink-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium mb-4">
            <Brain className="w-4 h-4 mr-2" />
            Detailed Curriculum
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {curriculum.title}
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {curriculum.subtitle}
            </span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-purple-600" />
              {curriculum.duration}
            </div>
            <div className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-purple-600" />
              {curriculum.totalHours}
            </div>
            <div className="flex items-center">
              <Target className="w-5 h-5 mr-2 text-purple-600" />
              {curriculum.problems}
            </div>
          </div>

          {/* Success Companies */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-8">
            <p className="text-sm font-medium text-gray-600 mb-4">Alumni placed at:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {curriculum.companies.map((company, index) => (
                <span key={index} className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-lg font-medium text-sm">
                  {company}
                </span>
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
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold">{phase.title}</h3>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {phase.duration}
                  </span>
                </div>
                <p className="text-purple-100">{phase.description}</p>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="w-4 h-4 mr-2 text-purple-600" />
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
                      <Target className="w-4 h-4 mr-2 text-purple-600" />
                      Projects & Skills
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Projects:</p>
                        <ul className="space-y-1">
                          {phase.projects.map((project, projectIndex) => (
                            <li key={projectIndex} className="text-gray-700 text-sm flex items-center">
                              <ArrowRight className="w-3 h-3 mr-2 text-purple-500" />
                              {project}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">Key Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {phase.skills.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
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

        {/* Tools & Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Practice Platforms & Tools</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {curriculum.tools.map((tool, index) => {
              const IconComponent = tool.icon
              return (
                <div key={index} className="flex flex-col items-center p-4 rounded-lg border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition-colors">
                  <IconComponent className="w-8 h-8 text-purple-600 mb-2" />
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
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">What You'll Master</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {curriculum.outcomes.map((outcome, index) => (
              <div key={index} className="flex items-start">
                <CheckCircle className="w-5 h-5 mr-3 text-pink-300 mt-0.5 flex-shrink-0" />
                <span className="text-purple-100">{outcome}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default DSACurriculum