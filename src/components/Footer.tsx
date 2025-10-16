'use client'

import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  ArrowRight,
  ExternalLink
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const navigation = {
    programs: [
      { name: 'Full-Stack Web Development', href: '/#web-dev-curriculum' },
      { name: 'Data Structures & Algorithms', href: '/#dsa-curriculum' },
      { name: 'System Design Mastery', href: '/#system-design-curriculum' },
      { name: 'Agentic AI Development', href: '/#agentic-ai-curriculum' },
      { name: 'College Partnership', href: '/#college-programs' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Our Team', href: '#team' },
      { name: 'Blog', href: '/blog' }
    ],
    resources: [
      { name: 'Curriculum', href: '#curriculum' },
      { name: 'Free Resources', href: '/blog' },
      { name: 'FAQ', href: '#faq' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Refund Policy', href: '/refund' }
    ]
  }

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/placement-ready' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/placementready' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/placementready' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/placementready' }
  ]

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@placementready.tech', href: 'mailto:hello@placementready.tech' },
    { icon: Phone, label: 'Phone', value: '+91 9915378881', href: 'tel:+919915378881' },
    { icon: Phone, label: 'Phone', value: '+91 9416271468', href: 'tel:+919416271468' },
    { icon: MapPin, label: 'Address', value: 'Chandigarh, India', href: '#' }
  ]

  const founderProfiles = [
    { 
      name: 'Bhavesh Bansal', 
      role: 'Co-Founder', 
      linkedin: 'https://www.linkedin.com/in/bhavesh-bansal-016879148/' 
    },
    { 
      name: 'Vishal Sharma', 
      role: 'Co-Founder', 
      linkedin: 'https://www.linkedin.com/in/vishal-sharma-715136141/' 
    }
  ]

  return (
    <footer id="contact" className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      
      <div className="relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >
              {/* Logo */}
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold">Placement</span>
                  <span className="text-sm font-semibold text-primary-400 -mt-1">Ready</span>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed mb-6">
                Revolutionizing software engineering education through our innovative PRSE methodology. 
                Transform your career with industry-relevant, hands-on training.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((contact, index) => {
                  const IconComponent = contact.icon
                  return (
                    <motion.a
                      key={index}
                      href={contact.href}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors group"
                    >
                      <IconComponent className="w-4 h-4 text-primary-400 group-hover:text-primary-300 transition-colors" />
                      <span className="text-sm">{contact.value}</span>
                    </motion.a>
                  )
                })}
              </div>


            </motion.div>

            {/* Navigation Columns */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              
              {/* Programs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-lg font-semibold mb-6">Programs</h3>
                <ul className="space-y-3">
                  {navigation.programs.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm flex items-center group"
                        onClick={(e) => {
                          // Check if we're not on the homepage
                          if (window.location.pathname !== '/') {
                            e.preventDefault();
                            if (item.href.includes('#college-programs')) {
                              // Special handling for college partnership
                              sessionStorage.setItem('scrollToSection', 'college-programs');
                              sessionStorage.setItem('triggerCollegeTab', 'true');
                            } else {
                              // Store the target section in sessionStorage
                              const sectionId = item.href.split('#')[1];
                              sessionStorage.setItem('scrollToSection', sectionId);
                            }
                            // Navigate to homepage
                            window.location.href = '/';
                          } else if (item.href.includes('#college-programs')) {
                            e.preventDefault();
                            // Update URL hash for college tab
                            window.history.pushState(null, '', '#college-programs');
                            // Trigger hash change event for Programs component
                            window.dispatchEvent(new HashChangeEvent('hashchange'));
                            // Smooth scroll to programs section
                            setTimeout(() => {
                              document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                            }, 100);
                          } else if (item.href.includes('#')) {
                            e.preventDefault();
                            // Extract the section ID from the href
                            const sectionId = item.href.split('#')[1];
                            // Scroll to the section
                            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Company */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold mb-6">Company</h3>
                <ul className="space-y-3">
                  {navigation.company.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm flex items-center group"
                        onClick={(e) => {
                          // Check if we're not on the homepage and the link is a hash link
                          if (window.location.pathname !== '/' && item.href.includes('#')) {
                            e.preventDefault();
                            // Store the target section in sessionStorage
                            const sectionId = item.href.split('#')[1];
                            sessionStorage.setItem('scrollToSection', sectionId);
                            // Navigate to homepage
                            window.location.href = '/';
                          } else if (item.href.includes('#')) {
                            e.preventDefault();
                            // Extract the section ID from the href
                            const sectionId = item.href.split('#')[1];
                            // Scroll to the section
                            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Founder Profiles */}
                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Connect with Founders</h4>
                  <div className="space-y-2">
                    {founderProfiles.map((founder, index) => (
                      <a
                        key={index}
                        href={founder.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors text-sm group"
                      >
                        <Linkedin className="w-4 h-4 text-blue-400" />
                        <span>{founder.name}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Resources & Legal */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h3 className="text-lg font-semibold mb-6">Resources</h3>
                <ul className="space-y-3 mb-8">
                  {navigation.resources.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm flex items-center group"
                        onClick={(e) => {
                          // Check if we're not on the homepage and the link is a hash link
                          if (window.location.pathname !== '/' && item.href.includes('#')) {
                            e.preventDefault();
                            // Store the target section in sessionStorage
                            const sectionId = item.href.split('#')[1];
                            sessionStorage.setItem('scrollToSection', sectionId);
                            // Navigate to homepage
                            window.location.href = '/';
                          } else if (item.href.includes('#')) {
                            e.preventDefault();
                            // Extract the section ID from the href
                            const sectionId = item.href.split('#')[1];
                            // Scroll to the section
                            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>

                <h3 className="text-lg font-semibold mb-6">Legal</h3>
                <ul className="space-y-3">
                  {navigation.legal.map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        className="text-gray-300 hover:text-white transition-colors text-sm flex items-center group"
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>



        {/* Bottom Section */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © {currentYear} Placement Ready. All rights reserved.
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>Made with ❤️ in India</span>
                <span>•</span>
                <span>Transforming Careers Since 2022</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer