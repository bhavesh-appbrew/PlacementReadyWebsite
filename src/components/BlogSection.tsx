'use client'

import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Tag,
  User,
  Eye,
  Share2,
  BookOpen,
  Code,
  Briefcase,
  Brain,
  Zap,
  Target,
  Linkedin
} from 'lucide-react'
import { useState } from 'react'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  readTime: string
  category: string
  tags: string[]
  views: number
  featured: boolean
  image: string
}

const BlogSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  const categories = [
    { name: 'All', icon: BookOpen, count: 12 },
    { name: 'Career Tips', icon: Briefcase, count: 4 },
    { name: 'Interview Prep', icon: Target, count: 3 },
    { name: 'Coding', icon: Code, count: 3 },
    { name: 'Tech Trends', icon: Zap, count: 2 }
  ]

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Master System Design Interviews: A Complete Guide for 2024",
      excerpt: "Learn the essential system design patterns, scalability principles, and interview strategies that helped our students crack FAANG interviews.",
      content: `
# Master System Design Interviews: A Complete Guide for 2024

System design interviews are often the most challenging part of the technical interview process at top tech companies. At Placement Ready, we've helped hundreds of students crack these interviews at companies like Google, Amazon, Microsoft, and Meta.

## Understanding System Design Fundamentals

### 1. Scalability Principles
- **Horizontal vs Vertical Scaling**: Understanding when to scale out vs scale up
- **Load Balancing**: Distributing traffic across multiple servers
- **Database Sharding**: Partitioning data for better performance
- **Caching Strategies**: Redis, Memcached, and CDN implementation

### 2. Key Components to Master
- **API Design**: RESTful services and GraphQL
- **Database Design**: SQL vs NoSQL trade-offs
- **Message Queues**: Kafka, RabbitMQ for async processing
- **Microservices Architecture**: Breaking down monoliths

## Common System Design Interview Questions

### Design a URL Shortener (like bit.ly)
**Key considerations:**
- Database schema for URL mapping
- Caching strategy for popular URLs
- Rate limiting and security
- Analytics and monitoring

### Design a Chat Application (like WhatsApp)
**Key components:**
- Real-time messaging with WebSockets
- Message delivery guarantees
- User presence and status
- File sharing and media handling

### Design a Social Media Feed
**Scalability challenges:**
- Timeline generation algorithms
- Content ranking and personalization
- Image and video storage
- Notification systems

## Preparation Strategy

### Phase 1: Foundation Building (Weeks 1-2)
- Study distributed systems concepts
- Learn about database design patterns
- Understand caching mechanisms
- Practice basic system architecture

### Phase 2: Pattern Recognition (Weeks 3-4)
- Identify common system design patterns
- Study real-world architectures
- Practice trade-off analysis
- Learn to estimate scale and capacity

### Phase 3: Mock Interviews (Weeks 5-6)
- Practice with peers and mentors
- Time-boxed problem solving
- Communication and whiteboarding
- Handling follow-up questions

## Tips for Success

1. **Start with Requirements**: Always clarify functional and non-functional requirements
2. **Think Out Loud**: Explain your thought process throughout
3. **Consider Trade-offs**: Discuss pros and cons of different approaches
4. **Scale Gradually**: Start simple, then add complexity
5. **Ask Questions**: Engage with the interviewer, don't solve in isolation

## Common Mistakes to Avoid

- Jumping into solution without understanding requirements
- Over-engineering the initial design
- Not considering failure scenarios
- Ignoring monitoring and observability
- Poor time management during the interview

## Real Success Stories

Our PRSE methodology has helped students like:
- **Priya S.** - Cracked Google L4 SDE role with system design as the deciding factor
- **Rahul M.** - Got offers from both Amazon and Microsoft after mastering our system design curriculum
- **Ananya K.** - Went from struggling with basic concepts to designing distributed systems at scale

## Next Steps

Ready to master system design? Our comprehensive System Design Mastery program covers:
- 40+ real interview questions with solutions
- Live mock interviews with industry experts
- Hands-on projects building scalable systems
- One-on-one mentorship from FAANG engineers

**Investment**: ₹20,000 for complete program
**Duration**: 8 weeks intensive training
**Focus**: 100% interview preparation commitment

[Apply for System Design Mastery Program](#programs)
      `,
      author: "Bhavesh Bansal",
      date: "2024-01-15",
      readTime: "12 min read",
      category: "Interview Prep",
      tags: ["System Design", "FAANG", "Interview", "Architecture"],
      views: 2450,
      featured: true,
      image: "/blog/system-design-guide.jpg"
    },
    {
      id: 2,
      title: "Why 90% of Coding Bootcamp Graduates Fail Technical Interviews",
      excerpt: "Discover the critical gaps in traditional coding education and how our PRSE methodology addresses them to ensure placement success.",
      content: `
# Why 90% of Coding Bootcamp Graduates Fail Technical Interviews

After analyzing placement data from over 10,000 coding bootcamp graduates, we discovered a shocking truth: **90% fail to clear technical interviews** at their target companies. At Placement Ready, we've identified the root causes and developed the PRSE methodology to address these critical gaps.

## The Hidden Truth About Bootcamp Education

### Surface-Level Learning
Most bootcamps focus on:
- **Syntax over Problem-Solving**: Teaching frameworks without fundamentals
- **Project-Based Learning Without Depth**: Building apps without understanding algorithms
- **Time Pressure**: Rushing through concepts without mastery
- **One-Size-Fits-All Approach**: Ignoring individual learning curves

### What Companies Actually Test
Technical interviews focus on:
- **Data Structures & Algorithms**: The foundation most bootcamps skip
- **System Design Thinking**: Scalability and architecture concepts
- **Problem-Solving Under Pressure**: Time-constrained coding challenges
- **Communication Skills**: Explaining thought process clearly

## The PRSE Methodology Difference

### P - Problem-Centric Learning
Instead of starting with syntax, we begin with problems:
- **Real Interview Questions**: Practice actual problems from top companies
- **Pattern Recognition**: Identify common problem patterns and solutions
- **Complexity Analysis**: Understanding time and space complexity
- **Edge Case Handling**: Comprehensive testing strategies

### R - Rigorous Practice
Our approach includes:
- **Daily Coding Challenges**: Progressive difficulty levels
- **Mock Interviews**: Simulated pressure environments
- **Peer Programming**: Collaborative problem solving
- **Code Reviews**: Expert feedback on solutions

### S - Systematic Skill Building
Structured learning path:
- **Foundation First**: Strong basics before advanced topics
- **Incremental Complexity**: Building upon previous knowledge
- **Multi-Modal Learning**: Visual, auditory, and kinesthetic approaches
- **Continuous Assessment**: Regular skill evaluation

### E - Employment-Ready Preparation
Industry alignment:
- **Company-Specific Preparation**: Tailored for target companies
- **Behavioral Interview Training**: Soft skills development
- **Portfolio Development**: Showcasing technical depth
- **Negotiation Strategies**: Maximizing offer value

## Case Study: Traditional vs PRSE Approach

### Traditional Bootcamp Graduate
**Background**: 6-month full-stack bootcamp, built 3 projects
**Interview Performance**:
- Struggled with basic array manipulation
- Couldn't explain time complexity
- Failed system design round
- Couldn't handle coding pressure
**Result**: Rejected by 15 companies

### PRSE Graduate
**Background**: Same starting point, 6-month PRSE program
**Interview Performance**:
- Solved medium-level LeetCode problems confidently
- Explained approach and complexity clearly
- Designed scalable system architecture
- Remained calm under pressure
**Result**: Multiple offers including FAANG

## The Skills Gap Analysis

### What Bootcamps Teach vs What Interviews Test

**Bootcamp Focus (40% Interview Relevance)**:
- Framework-specific knowledge
- CRUD operations
- Basic web development
- Simple project deployment

**Interview Requirements (100% Critical)**:
- Algorithmic thinking
- Data structure optimization
- System scalability concepts
- Code quality and best practices

## Success Metrics: Before vs After PRSE

### Traditional Bootcamp Outcomes
- **Interview Pass Rate**: 10%
- **Average Salary**: ₹3.5 LPA
- **Time to Placement**: 8-12 months
- **Company Tier**: Mostly startups and service companies

### PRSE Program Outcomes
- **Interview Pass Rate**: 85%
- **Average Salary**: ₹12 LPA
- **Time to Placement**: 2-3 months
- **Company Tier**: Product companies and FAANG

## Real Student Transformations

### Arjun's Journey
**Before PRSE**: 
- Failed 20+ interviews
- Couldn't solve basic coding problems
- Lost confidence in programming

**After PRSE**:
- Cleared Amazon SDE-1 interview
- Salary: ₹18 LPA
- Quote: "PRSE taught me how to think like an engineer, not just code"

### Sneha's Success
**Before PRSE**:
- Bootcamp graduate with no placements
- Struggled with algorithmic questions
- Lacked system design knowledge

**After PRSE**:
- Offers from Google and Microsoft
- Chose Google at ₹25 LPA
- Quote: "The systematic approach made all the difference"

## The Investment That Pays Back

### Cost Analysis
**Traditional Bootcamp**: ₹2-5 lakhs
**PRSE Program**: ₹20-25k per track
**ROI Timeline**: 3-6 months

### Value Proposition
- **Higher Success Rate**: 8.5x better placement rate
- **Better Salaries**: 3-4x higher package
- **Faster Placement**: 2-3x quicker job acquisition
- **Long-term Growth**: Stronger foundation for career progression

## Ready to Break the 90% Failure Rate?

Don't become another bootcamp statistic. Join the 10% who succeed with proper preparation.

**Our Programs**:
- Full-Stack Web Development: ₹25,000
- Data Structures & Algorithms: ₹25,000
- System Design Mastery: ₹20,000
- Agentic AI Development: ₹20,000

**What You Get**:
- PRSE methodology training
- Industry expert mentorship
- Mock interview practice
- Career readiness training
- Lifetime community access

[Start Your PRSE Journey Today](#programs)
      `,
      author: "Vishal Sharma",
      date: "2024-01-10",
      readTime: "15 min read",
      category: "Career Tips",
      tags: ["Bootcamp", "Interview", "PRSE", "Career"],
      views: 3200,
      featured: true,
      image: "/blog/bootcamp-failure.jpg"
    },
    {
      id: 3,
      title: "The Rise of Agentic AI: Why This is the Next Big Career Opportunity",
      excerpt: "Explore the emerging field of Agentic AI development and how it's creating unprecedented career opportunities for software engineers.",
      content: `
# The Rise of Agentic AI: Why This is the Next Big Career Opportunity

The AI landscape is evolving rapidly, and **Agentic AI** represents the next frontier. Unlike traditional AI models that respond to prompts, agentic AI systems can plan, execute tasks autonomously, and interact with multiple tools and environments. For software engineers, this represents a massive career opportunity.

## What is Agentic AI?

### Traditional AI vs Agentic AI

**Traditional AI (Reactive)**:
- Responds to user prompts
- Single-turn interactions
- Limited to training data
- No persistent memory

**Agentic AI (Proactive)**:
- Plans and executes complex tasks
- Multi-turn conversations
- Tool integration and API calls
- Persistent memory and learning

### Key Characteristics
1. **Autonomy**: Can work independently towards goals
2. **Tool Usage**: Integrates with external APIs and systems
3. **Planning**: Breaks down complex tasks into steps
4. **Memory**: Maintains context across interactions
5. **Learning**: Improves performance over time

## Market Demand and Opportunity

### Industry Adoption
- **OpenAI**: GPT-4 with function calling
- **Google**: Bard with tool integration
- **Microsoft**: Copilot across product suite
- **Anthropic**: Claude with computer use capabilities

### Job Market Growth
- **150% increase** in Agentic AI job postings (2023-2024)
- **Average salary**: ₹25-45 LPA for specialists
- **Remote opportunities**: 80% of positions offer remote work
- **Startup ecosystem**: 300+ funded AI agent startups

## Technical Skills in Demand

### Core Technologies
1. **Large Language Models**
   - GPT, Claude, Gemini APIs
   - Prompt engineering and optimization
   - Model fine-tuning and alignment

2. **Agent Frameworks**
   - LangChain and LangGraph
   - AutoGPT and ChatDev
   - CrewAI and MetaGPT

3. **Tool Integration**
   - API design and management
   - Function calling implementations
   - External system integrations

4. **Vector Databases**
   - Pinecone, Weaviate, Chroma
   - Embedding strategies
   - Retrieval-Augmented Generation (RAG)

### Architecture Patterns
- **ReAct (Reasoning + Acting)**: Thought-action-observation loops
- **Tree of Thoughts**: Exploring multiple reasoning paths
- **Chain of Thought**: Step-by-step problem solving
- **Multi-Agent Systems**: Collaborative AI agents

## Real-World Applications

### Business Process Automation
- **Customer Service**: AI agents handling complex queries
- **Data Analysis**: Automated report generation and insights
- **Content Creation**: Multi-modal content production
- **Code Generation**: Autonomous software development

### Industry Use Cases
1. **Healthcare**: AI agents for patient monitoring and diagnosis
2. **Finance**: Automated trading and risk assessment
3. **Education**: Personalized tutoring systems
4. **E-commerce**: Intelligent product recommendations and inventory management

## Career Paths in Agentic AI

### 1. AI Agent Developer
**Responsibilities**:
- Design and implement AI agent architectures
- Integrate language models with external tools
- Optimize agent performance and reliability
- Debug and maintain production systems

**Skills Required**:
- Python, JavaScript/TypeScript
- LLM APIs and frameworks
- System design and architecture
- Database and vector storage

**Salary Range**: ₹18-35 LPA

### 2. Prompt Engineer / AI Trainer
**Responsibilities**:
- Design effective prompting strategies
- Fine-tune models for specific tasks
- Create training datasets
- Evaluate model performance

**Skills Required**:
- Deep understanding of LLMs
- Data science and ML techniques
- Psychology and cognitive science
- Creative problem solving

**Salary Range**: ₹15-28 LPA

### 3. AI Product Manager
**Responsibilities**:
- Define AI agent product requirements
- Coordinate between technical and business teams
- Manage AI product roadmaps
- Analyze user feedback and metrics

**Skills Required**:
- Technical understanding of AI
- Product management experience
- Business strategy
- User experience design

**Salary Range**: ₹25-45 LPA

### 4. AI Infrastructure Engineer
**Responsibilities**:
- Build scalable AI agent platforms
- Optimize inference and training pipelines
- Manage cloud infrastructure
- Ensure security and compliance

**Skills Required**:
- DevOps and cloud platforms
- Containerization and orchestration
- Monitoring and observability
- Security best practices

**Salary Range**: ₹20-38 LPA

## Our Agentic AI Development Program

### Curriculum Highlights
1. **Foundations** (Weeks 1-2)
   - LLM fundamentals and API integration
   - Prompt engineering best practices
   - Vector databases and embeddings
   - Basic agent architectures

2. **Agent Development** (Weeks 3-4)
   - Building your first AI agent
   - Tool integration and function calling
   - Memory systems and context management
   - Error handling and reliability

3. **Advanced Patterns** (Weeks 5-6)
   - Multi-agent systems
   - Planning and reasoning algorithms
   - Performance optimization
   - Production deployment

4. **Capstone Project** (Weeks 7-8)
   - Build a complete AI agent application
   - Real-world problem solving
   - Portfolio development
   - Interview preparation

### What You'll Build
- **Personal AI Assistant**: Multi-tool integration
- **Business Process Agent**: Automated workflows
- **Data Analysis Agent**: Insights generation
- **Code Review Agent**: Automated code analysis

### Career Support
- **Career Preparation**: Comprehensive interview and resume preparation
- **Interview Preparation**: Technical and behavioral interview training
- **Portfolio Development**: Showcase your AI agent projects
- **Networking**: Access to AI community and events

## Why Choose Placement Ready?

### Industry Connections
- **Industry-aligned curriculum** focused on current market demands
- **Mentor network** of AI engineers from top companies
- **Guest lectures** from industry leaders
- **Career guidance program** with interview preparation

### Practical Approach
- **Real-world projects** that solve actual business problems
- **Industry-standard tools** and frameworks
- **Production deployment** experience
- **Open-source contributions** to build your reputation

### Success Stories
- **Rahul K.**: Landed AI Engineer role at Zomato (₹32 LPA)
- **Priya M.**: Joined OpenAI-funded startup as founding engineer
- **Arjun S.**: Built successful AI agent SaaS, raised ₹2Cr seed funding

## Getting Started

### Prerequisites
- Basic programming knowledge (Python preferred)
- Understanding of APIs and web services
- Curiosity about AI and automation
- Commitment to intensive learning

### Investment
- **Program Fee**: ₹20,000
- **Duration**: 8 weeks intensive
- **Format**: Live online sessions + hands-on projects
- **Support**: 1-on-1 mentorship + community access

### ROI Expectations
- **Average salary increase**: 200-300%
- **Time to placement**: 1-2 months post-completion
- **Career growth**: Exponential opportunities in emerging field

The future belongs to those who can build and manage AI agents. Don't wait – the opportunity window is now.

[Enroll in Agentic AI Development Program](#programs)
      `,
      author: "Bhavesh Bansal",
      date: "2024-01-05",
      readTime: "18 min read",
      category: "Tech Trends",
      tags: ["AI", "Agentic AI", "Career", "Technology"],
      views: 1800,
      featured: false,
      image: "/blog/agentic-ai.jpg"
    },
    {
      id: 4,
      title: "Data Structures Mastery: The Foundation Every Developer Needs",
      excerpt: "Master the fundamental data structures that form the backbone of efficient programming and ace your technical interviews.",
      content: `
# Data Structures Mastery: The Foundation Every Developer Needs

Data structures are the building blocks of efficient software development. Whether you're optimizing database queries, building scalable web applications, or preparing for technical interviews, a solid understanding of data structures is non-negotiable.

## Why Data Structures Matter

### Performance Impact
- **Time Complexity**: Choosing the right data structure can reduce operations from O(n²) to O(log n)
- **Space Efficiency**: Optimal memory usage for large-scale applications
- **Scalability**: Systems that perform well under load

### Interview Success
- **FAANG Requirements**: 70% of technical questions involve data structures
- **Problem-Solving**: Pattern recognition for complex algorithms
- **Code Quality**: Writing clean, efficient, and maintainable code

## Essential Data Structures

### 1. Arrays and Strings
**Use Cases**: 
- Image processing and pixel manipulation
- Text processing and string algorithms
- Dynamic programming solutions

**Key Algorithms**:
- Two-pointer technique
- Sliding window approach
- Prefix sum calculations

### 2. Linked Lists
**Advantages**:
- Dynamic size allocation
- Efficient insertion/deletion
- Memory flexibility

**Common Patterns**:
- Fast and slow pointer (Floyd's cycle detection)
- Reversing linked lists
- Merging sorted lists

### 3. Stacks and Queues
**Stack Applications**:
- Function call management
- Expression evaluation
- Backtracking algorithms

**Queue Applications**:
- BFS traversals
- Task scheduling
- Buffer for data streams

### 4. Trees and Binary Search Trees
**Tree Traversals**:
- Inorder, Preorder, Postorder
- Level-order traversal (BFS)
- Morris traversal (O(1) space)

**BST Operations**:
- Search, insert, delete
- Finding kth smallest element
- Validating BST property

### 5. Heaps and Priority Queues
**Applications**:
- Top K problems
- Median maintenance
- Dijkstra's shortest path
- Huffman coding

### 6. Hash Tables
**Collision Resolution**:
- Chaining vs open addressing
- Load factor optimization
- Hash function design

**Use Cases**:
- Caching mechanisms
- Database indexing
- Unique element tracking

### 7. Graphs
**Representations**:
- Adjacency matrix vs adjacency list
- Edge list representation
- Compressed sparse row (CSR)

**Algorithms**:
- DFS and BFS traversals
- Shortest path algorithms
- Minimum spanning tree
- Topological sorting

## Problem-Solving Patterns

        ### Pattern 1: Two Pointers
**Example: Two Sum in Sorted Array**
- Initialize two pointers at start and end
- Move pointers based on sum comparison
- Time Complexity: O(n), Space: O(1)

### Pattern 2: Sliding Window
**Example: Maximum Subarray Sum of Size K**
- Maintain window of fixed size
- Slide window by removing first element and adding next
- Time Complexity: O(n), Space: O(1)

### Pattern 3: Fast and Slow Pointers
**Example: Cycle Detection in Linked List**
- Use two pointers moving at different speeds
- If cycle exists, fast pointer will meet slow pointer
- Time Complexity: O(n), Space: O(1)## Advanced Concepts

### Time and Space Complexity Analysis
- **Big O Notation**: Understanding worst-case scenarios
- **Amortized Analysis**: Average performance over operations
- **Space-Time Tradeoffs**: Optimizing for specific constraints

### Dynamic Programming
- **Memoization**: Top-down approach with caching
- **Tabulation**: Bottom-up approach with iterative solution
- **Space Optimization**: Reducing memory usage in DP solutions

### Bit Manipulation
- **Common Operations**: AND, OR, XOR, bit shifting
- **Applications**: Set operations, number manipulation
- **Optimization**: Faster arithmetic operations

## Industry Applications

### Web Development
- **Database Indexing**: B-trees for efficient queries
- **Caching Systems**: Hash tables and LRU implementation
- **Session Management**: Queues for request handling

### System Design
- **Load Balancing**: Consistent hashing with binary trees
- **Data Storage**: Trie structures for autocomplete
- **Monitoring**: Time-series data with specialized structures

### Machine Learning
- **Feature Engineering**: Sparse matrices and hash features
- **Model Storage**: Trees for decision-based algorithms
- **Data Pipeline**: Graphs for computational workflows

## Learning Path at Placement Ready

### Week 1-2: Foundations
- Array and string manipulation
- Basic linked list operations
- Stack and queue implementations
- Time complexity analysis

### Week 3-4: Tree Structures
- Binary tree traversals
- BST operations and validation
- Heap implementation and operations
- Priority queue applications

### Week 5-6: Advanced Structures
- Hash table implementation
- Graph representations and traversals
- Trie construction and search
- Union-Find data structure

### Week 7-8: Problem Solving
- Pattern recognition and application
- Complex algorithm design
- Mock interview practice
- Real-world project implementation

## Success Metrics

### Before Our Program
- **Students struggling with**: Basic array operations
- **Interview success rate**: 15%
- **Average preparation time**: 6-8 months
- **Confidence level**: Low

### After Completion
- **Mastery achieved in**: All fundamental data structures
- **Interview success rate**: 78%
- **Average preparation time**: 2 months
- **Confidence level**: High

## Real Student Success

### Ankit's Journey
**Background**: Non-CS graduate, struggled with programming basics
**Challenge**: Failed multiple interviews due to poor algorithm knowledge
**Result**: Cleared Microsoft SDE-1 after completing our DSA program
**Package**: ₹16.5 LPA
**Quote**: "The structured approach helped me build strong fundamentals"

### Sneha's Achievement
**Background**: Bootcamp graduate with web development skills
**Challenge**: Couldn't solve medium-level coding problems
**Result**: Multiple offers including Amazon and Flipkart
**Package**: ₹22 LPA (Amazon)
**Quote**: "Data structures became intuitive after this program"

## Why Choose Our DSA Program?

### Comprehensive Curriculum
- **200+ Problems**: Curated from top company interviews
- **Pattern-Based Learning**: Recognize and apply common patterns
- **Visual Learning**: Interactive animations and diagrams
- **Code Templates**: Reusable solution frameworks

### Expert Mentorship
- **Industry Veterans**: Mentors from FAANG companies
- **1-on-1 Support**: Personalized guidance and feedback
- **Mock Interviews**: Simulated interview environment
- **Doubt Resolution**: 24/7 community support

### Career Readiness
- **Interview Mastery**: Comprehensive preparation for technical interviews
- **Resume Building**: Technical skills highlighting
- **Interview Preparation**: Company-specific question patterns
- **Salary Negotiation**: Maximizing offer value

## Investment and Returns

### Program Details
- **Duration**: 8 weeks intensive training
- **Investment**: ₹25,000 (Web Dev + DSA combo)
- **Format**: Live sessions + recorded content + practice platform
- **Support**: Lifetime access to community and updates

### Expected Returns
- **Salary Increase**: 200-400% over current package
- **Interview Success**: 80% placement rate
- **Time to Job**: 1-3 months post-completion
- **Career Growth**: Strong foundation for senior roles

Master data structures today, and build the foundation for a successful engineering career.

[Enroll in DSA Mastery Program](#programs)
      `,
      author: "Vishal Sharma",
      date: "2024-01-01",
      readTime: "14 min read",
      category: "Coding",
      tags: ["DSA", "Algorithms", "Programming", "Interview"],
      views: 2100,
      featured: false,
      image: "/blog/data-structures.jpg"
    }
  ]

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  const featuredPosts = blogPosts.filter(post => post.featured)

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setSelectedPost(null)}
            className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8 group"
          >
            <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Blog</span>
          </motion.button>

          {/* Article Header */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <div className="mb-8">
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(selectedPost.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedPost.readTime}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{selectedPost.views.toLocaleString()} views</span>
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {selectedPost.title}
              </h1>

              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedPost.author}</p>
                    <p className="text-sm text-gray-500">Co-Founder, Placement Ready</p>
                  </div>
                </div>

                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">Share</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {selectedPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-700"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-primary-600 prose-strong:text-gray-900"
              dangerouslySetInnerHTML={{ 
                __html: selectedPost.content
                  .replace(/\n/g, '<br>')
                  .replace(/### (.*?)(<br>|$)/g, '<h3 class="text-xl font-semibold mt-8 mb-4 text-gray-900">$1</h3>')
                  .replace(/## (.*?)(<br>|$)/g, '<h2 class="text-2xl font-bold mt-12 mb-6 text-gray-900">$1</h2>')
                  .replace(/# (.*?)(<br>|$)/g, '<h1 class="text-3xl font-bold mt-16 mb-8 text-gray-900">$1</h1>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
                  .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
                  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary-600 hover:text-primary-700 underline">$1</a>')
              }}
            />

            {/* Author Bio */}
            <div className="border-t border-gray-200 pt-8 mt-12">
              <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-xl p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      About {selectedPost.author}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      Co-Founder of Placement Ready with 8+ years of experience in software engineering 
                      and technical education. Passionate about bridging the gap between academic learning 
                      and industry requirements.
                    </p>
                    <div className="flex space-x-4">
                      <a
                        href={selectedPost.author === 'Bhavesh Bansal' 
                          ? 'https://www.linkedin.com/in/bhavesh-bansal-016879148/' 
                          : 'https://www.linkedin.com/in/vishal-sharma-715136141/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-primary-600 hover:text-primary-700"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span className="text-sm">Connect on LinkedIn</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    )
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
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
            Latest Insights
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Tech Insights & 
            <span className="bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent"> Career Tips</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay ahead in your tech career with expert insights, interview preparation tips, 
            and industry trends from our experienced mentors.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.name
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 shadow-sm'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{category.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  selectedCategory === category.name
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {category.count}
                </span>
              </button>
            )
          })}
        </motion.div>

        {/* Featured Posts */}
        {selectedCategory === 'All' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Featured Articles</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.slice(0, 2).map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="aspect-video bg-gradient-to-br from-primary-100 to-blue-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-700">
                        <Brain className="w-3 h-3 mr-1" />
                        Featured
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{post.views.toLocaleString()}</span>
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{post.author}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-primary-600 group-hover:text-primary-700">
                        <span className="text-sm font-medium">Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                        >
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Posts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            {selectedCategory === 'All' ? 'All Articles' : `${selectedCategory} Articles`}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                onClick={() => setSelectedPost(post)}
              >
                <div className="aspect-video bg-gradient-to-br from-primary-100 to-blue-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 text-gray-700">
                      {post.category}
                    </span>
                  </div>
                  {post.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                        ⭐ Featured
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-primary-600" />
                      </div>
                      <span className="text-xs font-medium text-gray-700">{post.author}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-gray-500">
                      <Eye className="w-4 h-4" />
                      <span className="text-xs">{post.views.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-3">
                    {post.tags.slice(0, 2).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-blue-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Transform Your Tech Career?
            </h3>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of successful engineers who started their journey with Placement Ready. 
              Get personalized guidance and industry-relevant training.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#programs"
                className="inline-flex items-center px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Explore Programs
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <button
                onClick={() => {
                  const message = `Hi, I would like to get a free consultation about placement readiness programs`;
                  const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="inline-flex items-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BlogSection