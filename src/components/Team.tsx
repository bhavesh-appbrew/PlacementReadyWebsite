'use client'

import { motion } from 'framer-motion'
import { 
  Linkedin, 
  ExternalLink, 
  Award, 
  Users, 
  BookOpen,
  Code2,
  Star,
  MapPin,
  Building2
} from 'lucide-react'
import Image from 'next/image'

const Team = () => {
  const founders = [
    {
      name: 'Bhavesh Bansal',
      role: 'Co-Founder & Lead Instructor',
      bio: 'Passionate educator and software engineer with extensive experience in building scalable systems and mentoring aspiring developers.',
      image: '/bhavesh.avif',
      linkedin: 'https://www.linkedin.com/in/bhavesh-bansal-016879148/',
      expertise: ['Full-Stack Development', 'System Design', 'Team Leadership', 'Technical Mentoring'],
      experience: '5+ Years Industry Experience',
      achievements: [
        'Mentored 500+ Students',
        'Built Scalable Web Applications',
        'Expert in React & Node.js',
        'System Design Specialist'
      ],
      quote: "Education is not about filling a pail but lighting a fire. Our mission is to ignite the passion for learning in every student."
    },
    {
      name: 'Vishal Sharma',
      role: 'Co-Founder & Technical Lead',
      bio: 'Experienced software architect and algorithm expert dedicated to revolutionizing tech education through innovative curriculum design.',
      image: '/vishal.avif',
      linkedin: 'https://www.linkedin.com/in/vishal-sharma-715136141/',
      expertise: ['Data Structures & Algorithms', 'Software Architecture', 'AI/ML Integration', 'Curriculum Design'],
      experience: '6+ Years Industry Experience',
      achievements: [
        'Algorithm Optimization Expert',
        'AI-Powered Solutions Developer',
        'Technical Curriculum Architect',
        'Open Source Contributor'
      ],
      quote: "The best way to learn is by doing. We believe in hands-on learning that prepares students for real-world challenges."
    }
  ]

  const stats = [
    { number: '2000+', label: 'Students Mentored', icon: Users },
    { number: '95%', label: 'Success Rate', icon: Award },
    { number: '200+', label: 'Practice Projects', icon: Building2 },
    { number: '24', label: 'Week Intensive Program', icon: BookOpen },
  ]

  const values = [
    {
      title: 'Excellence in Education',
      description: 'We are committed to delivering world-class education that transforms careers and lives.',
      icon: Star
    },
    {
      title: 'Innovation First',
      description: 'We continuously innovate our curriculum to stay ahead of industry trends and demands.',
      icon: Code2
    },
    {
      title: 'Student Success',
      description: 'Our success is measured by the success of our students in their career journeys.',
      icon: Award
    },
    {
      title: 'Industry Relevance',
      description: 'Every aspect of our program is designed to meet real-world industry requirements.',
      icon: Building2
    }
  ]

  return (
    <section id="team" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-purple-50/30" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <Users className="w-4 h-4 mr-2" />
            Meet Our Team
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Passionate Educators &
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              Industry Veterans
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our founders bring years of industry experience and a passion for education to create 
            programs that truly prepare students for successful tech careers.
          </p>
        </motion.div>

        {/* Founders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {founders.map((founder, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative">
                  {/* Profile Section */}
                  <div className="flex items-start space-x-6 mb-6">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                        <Image
                          src={founder.image}
                          alt={founder.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{founder.name}</h3>
                      <p className="text-primary-600 font-medium mb-2">{founder.role}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{founder.bio}</p>
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="mb-6">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <MapPin className="w-4 h-4 mr-1" />
                      {founder.experience}
                    </div>
                  </div>

                  {/* Expertise */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Core Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {founder.expertise.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Achievements</h4>
                    <div className="space-y-2">
                      {founder.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-start space-x-2">
                          <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="mb-6">
                    <blockquote className="italic text-gray-700 border-l-4 border-primary-500 pl-4 py-2 bg-primary-50/50 rounded-r-lg">
                      "{founder.quote}"
                    </blockquote>
                  </div>

                  {/* LinkedIn */}
                  <div className="flex items-center justify-between">
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
                    >
                      <Linkedin className="w-4 h-4 mr-2" />
                      Connect on LinkedIn
                      <ExternalLink className="w-3 h-3 ml-2" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-4">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Company Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">Our Values</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Placement Ready
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 hover:border-primary-200"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-4">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{value.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl text-white p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Our Mission</h3>
            <p className="text-lg lg:text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              To revolutionize software engineering education by providing industry-relevant, 
              hands-on training that transforms aspiring developers into placement-ready professionals. 
              We bridge the gap between academic learning and industry requirements through our 
              innovative PRSE methodology.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Team