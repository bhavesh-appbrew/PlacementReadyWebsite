'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, CheckCircle, BookOpen, Code, Users, Target, Award } from 'lucide-react'
import { useState } from 'react'

const Curriculum = () => {
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null)

  const weeks = [
    {
      week: 1,
      title: 'Programming Fundamentals & HTML/CSS Basics',
      focus: 'Foundation Building',
      webDev: [
        'HTML5 Structure & Semantics',
        'CSS3 Styling & Layout',
        'Responsive Design Principles',
        'CSS Grid & Flexbox',
        'Web Accessibility Basics'
      ],
      dsa: [
        'Programming Logic & Problem Solving',
        'Variables, Data Types & Operators',
        'Control Flow & Decision Making',
        'Functions & Modular Programming',
        'Input/Output Operations'
      ],
      projects: ['Personal Portfolio Website', 'Calculator App'],
      assessment: 'Foundation Skills Test - HTML/CSS + Programming Logic'
    },
    {
      week: 2,
      title: 'JavaScript Fundamentals & Arrays/Strings',
      focus: 'Core Programming Skills',
      webDev: [
        'JavaScript Syntax & Variables',
        'DOM Manipulation Basics',
        'Event Handling',
        'JavaScript Functions & Scope',
        'ES6+ Features Introduction'
      ],
      dsa: [
        'Array Declaration & Initialization',
        'Array Traversal & Manipulation',
        'String Operations & Methods',
        'Two Pointer Technique',
        'Common Array/String Algorithms'
      ],
      projects: ['Interactive Web Calculator', 'Array Visualizer'],
      assessment: 'JavaScript Basics + Array/String Problem Solving'
    },
    {
      week: 3,
      title: 'React Fundamentals & Linked Lists',
      focus: 'Component Architecture & Linear Data Structures',
      webDev: [
        'React Components & JSX',
        'Props & State Management',
        'Event Handling in React',
        'Component Lifecycle',
        'React Hooks Introduction (useState, useEffect)'
      ],
      dsa: [
        'Linked List Fundamentals',
        'Singly & Doubly Linked Lists',
        'Linked List Operations (Insert, Delete, Search)',
        'Fast & Slow Pointer Technique',
        'Linked List Pattern Problems'
      ],
      projects: ['Todo App with React', 'Linked List Visualizer'],
      assessment: 'React Components + Linked List Implementation'
    },
    {
      week: 4,
      title: 'Advanced React & Stacks/Queues',
      focus: 'State Management & LIFO/FIFO Structures',
      webDev: [
        'Context API & Global State',
        'React Router for Navigation',
        'Form Handling & Validation',
        'Custom Hooks Creation',
        'React Performance Optimization'
      ],
      dsa: [
        'Stack Implementation & Operations',
        'Queue Implementation & Variations',
        'Stack Applications (Expression Evaluation)',
        'Queue Applications (BFS, Level Order)',
        'Monotonic Stack/Queue Problems'
      ],
      projects: ['E-commerce Product Catalog', 'Expression Evaluator'],
      assessment: 'Advanced React Features + Stack/Queue Problems'
    },
    {
      week: 5,
      title: 'Backend with Node.js & Trees Introduction',
      focus: 'Server-Side Development & Hierarchical Structures',
      webDev: [
        'Node.js & Express.js Setup',
        'RESTful API Design',
        'Middleware & Error Handling',
        'Database Integration (MongoDB)',
        'Authentication Basics'
      ],
      dsa: [
        'Binary Tree Fundamentals',
        'Tree Traversals (Inorder, Preorder, Postorder)',
        'Binary Search Tree (BST) Operations',
        'Tree Height & Depth Calculations',
        'Common Tree Problems'
      ],
      projects: ['REST API Server', 'Binary Tree Visualizer'],
      assessment: 'Backend API Development + Tree Traversal Problems'
    },
    {
      week: 6,
      title: 'Database Design & Advanced Trees',
      focus: 'Data Persistence & Complex Tree Structures',
      webDev: [
        'MongoDB Schema Design',
        'SQL vs NoSQL Trade-offs',
        'Database Relationships',
        'Query Optimization',
        'Data Validation & Sanitization'
      ],
      dsa: [
        'Balanced Trees (AVL, Red-Black basics)',
        'Tree Construction from Traversals',
        'Lowest Common Ancestor Problems',
        'Tree Diameter & Path Problems',
        'Binary Tree to BST Conversion'
      ],
      projects: ['Database-Driven Blog System', 'Tree Algorithm Simulator'],
      assessment: 'Database Design + Advanced Tree Problems'
    },
    {
      week: 7,
      title: 'Full-Stack Integration & Heaps',
      focus: 'Frontend-Backend Connection & Priority Structures',
      webDev: [
        'Frontend-Backend Integration',
        'API Error Handling',
        'State Synchronization',
        'Real-time Features (WebSockets)',
        'File Upload & Management'
      ],
      dsa: [
        'Heap Data Structure & Properties',
        'Min-Heap & Max-Heap Operations',
        'Priority Queue Implementation',
        'Heap Sort Algorithm',
        'Top K Problems & Median Finding'
      ],
      projects: ['Real-time Chat Application', 'Priority Task Manager'],
      assessment: 'Full-Stack Integration + Heap Implementation'
    },
    {
      week: 8,
      title: 'Testing & Hash Maps',
      focus: 'Code Quality & Fast Lookup Structures',
      webDev: [
        'Unit Testing with Jest',
        'Integration Testing',
        'Test-Driven Development (TDD)',
        'Debugging Techniques',
        'Code Coverage & Quality Metrics'
      ],
      dsa: [
        'Hash Table Implementation',
        'Hash Functions & Collision Handling',
        'HashMap vs HashSet Usage',
        'Two Sum & N-Sum Problems',
        'Frequency Counter Patterns'
      ],
      projects: ['Fully Tested E-commerce API', 'Hash Table Implementation'],
      assessment: 'Testing Proficiency + Hashing Problems'
    },
    {
      week: 9,
      title: 'Deployment & Graphs Introduction',
      focus: 'Production Deployment & Network Structures',
      webDev: [
        'Docker Containerization',
        'Cloud Deployment (AWS/Heroku)',
        'CI/CD Pipeline Setup',
        'Environment Management',
        'Performance Monitoring'
      ],
      dsa: [
        'Graph Representation (Adjacency List/Matrix)',
        'Depth-First Search (DFS)',
        'Breadth-First Search (BFS)',
        'Connected Components',
        'Graph Traversal Applications'
      ],
      projects: ['Deployed Full-Stack Application', 'Graph Traversal Visualizer'],
      assessment: 'Deployment Process + Graph Traversal'
    },
    {
      week: 10,
      title: 'Advanced Patterns & Graph Algorithms',
      focus: 'Design Patterns & Complex Graph Problems',
      webDev: [
        'Design Patterns (MVC, Observer, Factory)',
        'Clean Code Principles',
        'Code Refactoring Techniques',
        'Documentation & API Design',
        'Security Best Practices'
      ],
      dsa: [
        'Topological Sorting',
        'Shortest Path Algorithms (Dijkstra, Bellman-Ford)',
        'Minimum Spanning Tree (Kruskal, Prim)',
        'Graph Cycle Detection',
        'Union-Find Data Structure'
      ],
      projects: ['Design Pattern Implementation', 'Shortest Path Finder'],
      assessment: 'Design Patterns + Advanced Graph Algorithms'
    },
    {
      week: 11,
      title: 'Microservices & Dynamic Programming',
      focus: 'Scalable Architecture & Optimization',
      webDev: [
        'Microservices Architecture',
        'Service Communication',
        'Load Balancing',
        'API Gateway Pattern',
        'Service Discovery'
      ],
      dsa: [
        'Dynamic Programming Fundamentals',
        'Memoization vs Tabulation',
        'Classic DP Problems (Fibonacci, Knapsack)',
        'String DP (LCS, Edit Distance)',
        'Grid-based DP Problems'
      ],
      projects: ['Microservices E-commerce System', 'DP Problem Solver'],
      assessment: 'Microservices Design + DP Problem Solving'
    },
    {
      week: 12,
      title: 'Caching & Advanced DP',
      focus: 'Performance Optimization & Complex DP',
      webDev: [
        'Redis Cache Implementation',
        'Cache Strategies & Patterns',
        'Database Query Optimization',
        'CDN Integration',
        'Performance Profiling'
      ],
      dsa: [
        'Multi-dimensional DP',
        'Tree DP Problems',
        'Bitmask DP',
        'Probability DP',
        'DP Optimization Techniques'
      ],
      projects: ['High-Performance Cached API', 'Advanced DP Visualizer'],
      assessment: 'Caching Implementation + Advanced DP'
    },
    {
      week: 13,
      title: 'System Design Basics & Greedy Algorithms',
      focus: 'Scalable Systems & Optimization Strategies',
      webDev: [
        'System Design Principles',
        'Scalability Patterns',
        'Database Sharding',
        'Message Queues',
        'Monitoring & Logging'
      ],
      dsa: [
        'Greedy Algorithm Strategy',
        'Activity Selection Problems',
        'Huffman Coding',
        'Fractional Knapsack',
        'Interval Scheduling'
      ],
      projects: ['Scalable Chat System Design', 'Greedy Algorithm Simulator'],
      assessment: 'System Design Basics + Greedy Problems'
    },
    {
      week: 14,
      title: 'Advanced System Design & Backtracking',
      focus: 'Complex Systems & Exhaustive Search',
      webDev: [
        'Distributed Systems Concepts',
        'CAP Theorem Applications',
        'Eventual Consistency',
        'Fault Tolerance Design',
        'High Availability Patterns'
      ],
      dsa: [
        'Backtracking Algorithm Pattern',
        'N-Queens & Sudoku Solver',
        'Permutations & Combinations',
        'Graph Coloring',
        'Constraint Satisfaction Problems'
      ],
      projects: ['Distributed System Architecture', 'Sudoku Solver with Backtracking'],
      assessment: 'Advanced System Design + Backtracking'
    },
    {
      week: 15,
      title: 'Security & Advanced Algorithms',
      focus: 'Application Security & Complex Algorithms',
      webDev: [
        'OAuth & JWT Implementation',
        'Data Encryption & Hashing',
        'SQL Injection Prevention',
        'CORS & Security Headers',
        'Rate Limiting & DDoS Protection'
      ],
      dsa: [
        'Trie Data Structure',
        'String Matching Algorithms (KMP, Rabin-Karp)',
        'Segment Trees Basics',
        'Binary Indexed Trees',
        'Advanced String Problems'
      ],
      projects: ['Secure Authentication System', 'Advanced String Processor'],
      assessment: 'Security Implementation + Advanced Algorithms'
    },
    {
      week: 16,
      title: 'DevOps & Mathematical Algorithms',
      focus: 'Operations & Mathematical Programming',
      webDev: [
        'Kubernetes Basics',
        'Infrastructure as Code',
        'Monitoring & Alerting',
        'Log Management',
        'Disaster Recovery Planning'
      ],
      dsa: [
        'Number Theory in Programming',
        'Prime Number Algorithms',
        'Mathematical Patterns',
        'Bit Manipulation Advanced',
        'Combinatorics Problems'
      ],
      projects: ['Containerized Application with K8s', 'Mathematical Algorithm Library'],
      assessment: 'DevOps Implementation + Mathematical Algorithms'
    },
    {
      week: 17,
      title: 'Advanced Frontend & Competitive Programming',
      focus: 'Modern Frontend & Problem Solving Speed',
      webDev: [
        'Advanced React Patterns',
        'State Management (Redux/Zustand)',
        'SSR with Next.js',
        'GraphQL Integration',
        'Progressive Web Apps'
      ],
      dsa: [
        'Competitive Programming Techniques',
        'Fast I/O & Template Usage',
        'Problem-Solving Strategies',
        'Contest Math Applications',
        'Time & Space Optimization'
      ],
      projects: ['Advanced React Application', 'Competitive Programming Dashboard'],
      assessment: 'Advanced Frontend + CP Problem Solving'
    },
    {
      week: 18,
      title: 'Mobile Development & Advanced Data Structures',
      focus: 'Cross-Platform Development & Specialized Structures',
      webDev: [
        'React Native Fundamentals',
        'Mobile App Architecture',
        'Native Module Integration',
        'App Store Deployment',
        'Mobile Performance Optimization'
      ],
      dsa: [
        'Advanced Tree Structures (B-Trees, Tries)',
        'Disjoint Set Union (DSU)',
        'Fenwick Trees Applications',
        'Heavy-Light Decomposition Basics',
        'Advanced Graph Algorithms'
      ],
      projects: ['Cross-Platform Mobile App', 'Advanced Data Structure Library'],
      assessment: 'Mobile Development + Advanced Data Structures'
    },
    {
      week: 19,
      title: 'Machine Learning Integration & Algorithmic Paradigms',
      focus: 'AI/ML Integration & Algorithm Design',
      webDev: [
        'ML Model Integration',
        'TensorFlow.js Basics',
        'Data Preprocessing for Web',
        'Real-time ML Predictions',
        'ML Model Deployment'
      ],
      dsa: [
        'Divide & Conquer Advanced',
        'Meet in the Middle Technique',
        'Sliding Window Advanced',
        'Two Pointers Advanced',
        'Binary Search Applications'
      ],
      projects: ['ML-Powered Web Application', 'Algorithm Paradigm Demonstrator'],
      assessment: 'ML Integration + Algorithmic Paradigms'
    },
    {
      week: 20,
      title: 'Real-Time Systems & System-Level Programming',
      focus: 'Real-Time Features & Low-Level Programming',
      webDev: [
        'WebRTC for Video/Audio',
        'Real-time Collaboration Features',
        'WebSocket Advanced Patterns',
        'Server-Sent Events',
        'Push Notification Systems'
      ],
      dsa: [
        'Memory Management Concepts',
        'Cache-Friendly Algorithms',
        'Parallel Algorithm Basics',
        'Lock-Free Data Structures',
        'System Programming Applications'
      ],
      projects: ['Real-time Collaboration Platform', 'System-Level Algorithm Implementation'],
      assessment: 'Real-time Systems + System Programming'
    },
    {
      week: 21,
      title: 'Interview Preparation - System Design',
      focus: 'Technical Interview Mastery',
      webDev: [
        'System Design Interview Patterns',
        'Scalability Case Studies',
        'Trade-off Analysis',
        'Architecture Decision Making',
        'Design Documentation'
      ],
      dsa: [
        'Mock Interview Practice',
        'Problem Pattern Recognition',
        'Optimal Solution Techniques',
        'Complexity Analysis Mastery',
        'Interview Communication Skills'
      ],
      projects: ['System Design Case Study', 'Interview Problem Solutions'],
      assessment: 'System Design Interview + Coding Interview Simulation'
    },
    {
      week: 22,
      title: 'Interview Preparation - Coding Rounds',
      focus: 'Coding Interview Excellence',
      webDev: [
        'Live Coding Best Practices',
        'Code Review Techniques',
        'Technical Presentation Skills',
        'Portfolio Optimization',
        'GitHub Profile Enhancement'
      ],
      dsa: [
        'Timed Problem Solving',
        'Edge Case Identification',
        'Code Optimization Techniques',
        'Debugging Under Pressure',
        'Alternative Solution Approaches'
      ],
      projects: ['Professional Portfolio Website', 'Coding Interview Simulator'],
      assessment: 'Live Coding Performance + Technical Communication'
    },
    {
      week: 23,
      title: 'Company-Specific Preparation',
      focus: 'Targeted Interview Preparation',
      webDev: [
        'FAANG-level System Design',
        'Company-specific Technologies',
        'Culture Fit Preparation',
        'Salary Negotiation Strategies',
        'Offer Evaluation Criteria'
      ],
      dsa: [
        'Company-specific Problem Patterns',
        'Advanced Problem Solving',
        'Optimization Challenge Problems',
        'Mock Interview Rounds',
        'Interview Strategy Planning'
      ],
      projects: ['FAANG-Style Project', 'Company Research & Strategy'],
      assessment: 'Company-Specific Mock Interviews'
    },
    {
      week: 24,
      title: 'Placement & Career Launch',
      focus: 'Job Acquisition & Career Start',
      webDev: [
        'Job Application Optimization',
        'Technical Resume Enhancement',
        'Interview Performance Analysis',
        'Offer Negotiation Practice',
        'Career Growth Planning'
      ],
      dsa: [
        'Final Assessment & Review',
        'Weak Area Reinforcement',
        'Continuous Learning Plan',
        'Problem-Solving Confidence',
        'Technical Skill Validation'
      ],
      projects: ['Final Capstone Project', 'Career Launch Portfolio'],
      assessment: 'Comprehensive Final Evaluation & Placement Readiness'
    }
  ]

  const phases = [
    {
      title: 'Foundation Phase',
      weeks: '1-8',
      description: 'Master programming fundamentals alongside web development basics',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Development Phase', 
      weeks: '9-16',
      description: 'Build full-stack applications while mastering advanced algorithms',
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Specialization Phase',
      weeks: '17-20', 
      description: 'Advanced topics in both web development and competitive programming',
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Placement Phase',
      weeks: '21-24',
      description: 'Interview preparation and career readiness training',
      color: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <section id="curriculum" className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-gray-100 bg-[size:50px_50px] opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full text-primary-700 text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4 mr-2" />
            PRSE Curriculum
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            24-Week Comprehensive
            <span className="bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent"> Learning Journey</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master both <strong>Web Development</strong> and <strong>Data Structures & Algorithms</strong> in parallel. 
            Our proven PRSE methodology ensures you're ready for any technical challenge.
          </p>
        </motion.div>

        {/* Phases Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`relative p-6 rounded-2xl bg-gradient-to-br ${phase.color} text-white shadow-lg`}
            >
              <div className="absolute top-4 right-4 text-white/20 text-2xl font-bold">
                {index + 1}
              </div>
              <h3 className="text-lg font-bold mb-2">{phase.title}</h3>
              <p className="text-sm text-white/90 mb-3">Weeks {phase.weeks}</p>
              <p className="text-sm text-white/80">{phase.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Weekly Curriculum */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl p-8 lg:p-12"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Week-by-Week Breakdown</h3>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Web Development</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>DSA & Algorithms</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {weeks.map((week, index) => (
              <motion.div
                key={week.week}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
                className={`border rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                  selectedWeek === week.week
                    ? 'border-primary-300 bg-primary-50 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
                onClick={() => setSelectedWeek(selectedWeek === week.week ? null : week.week)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                      {week.week}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{week.title}</h4>
                      <p className="text-sm text-gray-600">{week.focus}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Week {week.week}</span>
                  </div>
                </div>

                {selectedWeek === week.week && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 pt-6 border-t border-gray-200"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Web Development Track */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <Code className="w-5 h-5 text-blue-500" />
                          <h5 className="font-semibold text-blue-700">Web Development Track</h5>
                        </div>
                        <ul className="space-y-2">
                          {week.webDev.map((topic, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* DSA Track */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 mb-3">
                          <Target className="w-5 h-5 text-green-500" />
                          <h5 className="font-semibold text-green-700">DSA & Algorithms Track</h5>
                        </div>
                        <ul className="space-y-2">
                          {week.dsa.map((topic, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Projects and Assessment */}
                    <div className="mt-6 pt-6 border-t border-gray-100">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <h6 className="font-semibold text-gray-900 mb-2 flex items-center">
                            <Users className="w-4 h-4 mr-2 text-purple-500" />
                            Projects
                          </h6>
                          <div className="space-y-1">
                            {week.projects.map((project, idx) => (
                              <span key={idx} className="inline-block bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full mr-2 mb-1">
                                {project}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h6 className="font-semibold text-gray-900 mb-2 flex items-center">
                            <Award className="w-4 h-4 mr-2 text-orange-500" />
                            Assessment
                          </h6>
                          <p className="text-sm text-gray-700 bg-orange-50 p-3 rounded-lg">
                            {week.assessment}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Code className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Parallel Learning</h4>
            <p className="text-gray-600 text-sm">
              Master web development and algorithms simultaneously for comprehensive skill development
            </p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Industry Aligned</h4>
            <p className="text-gray-600 text-sm">
              Curriculum designed based on actual job requirements and interview patterns
            </p>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-pink-100 rounded-2xl">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Proven Results</h4>
            <p className="text-gray-600 text-sm">
              85% placement success rate with average 3x salary increase
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Curriculum