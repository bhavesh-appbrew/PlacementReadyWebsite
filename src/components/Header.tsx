'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, BookOpen, Users, Award, Phone } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [currentPath, setCurrentPath] = useState('/')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    
    // Set current path
    setCurrentPath(window.location.pathname)
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Determine if we should use dark text (for light backgrounds)
  const shouldUseDarkText = currentPath !== '/' || scrolled

  const navigation = [
    { name: 'Home', href: '#home' },
    {
      name: 'Programs',
      href: '#programs',
      dropdown: [
        { name: 'Individual Courses', href: '#individual-courses' },
        { name: 'College Partnership', href: '#college-programs' },
        { name: 'PRSE Curriculum', href: '#curriculum' },
      ]
    },
    { name: 'About', href: '/about' },
    { name: 'Team', href: '#team' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <motion.a
            href="/"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold transition-colors ${
                shouldUseDarkText ? 'text-gray-900' : 'text-white'
              }`}>Placement</span>
              <span className={`text-sm font-semibold -mt-1 transition-colors ${
                shouldUseDarkText ? 'text-primary-600' : 'text-primary-200'
              }`}>Ready</span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.a
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  href={item.href}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    shouldUseDarkText 
                      ? 'text-gray-700 hover:text-primary-600' 
                      : 'text-white hover:text-primary-200'
                  }`}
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
                  {item.dropdown && (
                    <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                  )}
                </motion.a>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {item.dropdown && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2"
                    >
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                          onClick={(e) => {
                            if (subItem.href === '#individual-courses' || subItem.href === '#college-programs') {
                              e.preventDefault();
                              // Check if we're not on the homepage
                              if (window.location.pathname !== '/') {
                                // Store the target section and special handling for program tabs
                                if (subItem.href.includes('#college-programs')) {
                                  sessionStorage.setItem('scrollToSection', 'college-programs');
                                  sessionStorage.setItem('triggerCollegeTab', 'true');
                                } else {
                                  sessionStorage.setItem('scrollToSection', 'individual-courses');
                                  sessionStorage.setItem('triggerIndividualTab', 'true');
                                }
                                // Navigate to homepage
                                window.location.href = '/';
                              } else {
                                // Update URL hash for program tabs
                                window.history.pushState(null, '', subItem.href);
                                // Trigger hash change event for Programs component
                                window.dispatchEvent(new HashChangeEvent('hashchange'));
                                // Smooth scroll to programs section
                                setTimeout(() => {
                                  document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                                }, 100);
                              }
                              setActiveDropdown(null);
                            } else if (subItem.href.startsWith('#')) {
                              e.preventDefault();
                              // Check if we're not on the homepage
                              if (window.location.pathname !== '/') {
                                // Store the target section in sessionStorage
                                const sectionId = subItem.href.split('#')[1];
                                sessionStorage.setItem('scrollToSection', sectionId);
                                // Navigate to homepage
                                window.location.href = '/';
                              } else {
                                // Extract the section ID from the href
                                const sectionId = subItem.href.split('#')[1];
                                // Scroll to the section
                                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                              }
                              setActiveDropdown(null);
                            }
                          }}
                        >
                          {subItem.name}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:flex items-center space-x-4"
          >
            <button
              onClick={() => {
                // Track consultation click from header
                trackEvent.consultationClick('header');
                trackEvent.whatsappClick('consultation', 'header');
                
                const message = `Hi, I want to schedule a consultation for placement readiness programs`;
                const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Get Started</span>
            </button>
          </motion.div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                scrolled 
                  ? 'text-gray-700 hover:text-primary-600' 
                  : 'text-white hover:text-primary-200'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 mt-2 rounded-b-xl shadow-lg"
            >
              <div className="px-4 py-4 space-y-2">
                {navigation.map((item, index) => (
                  <div key={item.name}>
                    <motion.a
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      href={item.href}
                      className="block px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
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
                        setIsOpen(false);
                      }}
                    >
                      {item.name}
                    </motion.a>
                    {item.dropdown && (
                      <div className="ml-4 mt-2 space-y-2">
                        {item.dropdown.map((subItem) => (
                          <a
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                            onClick={(e) => {
                              if (subItem.href === '#individual-courses' || subItem.href === '#college-programs') {
                                e.preventDefault();
                                // Check if we're not on the homepage
                                if (window.location.pathname !== '/') {
                                  // Store the target section and special handling for program tabs
                                  if (subItem.href.includes('#college-programs')) {
                                    sessionStorage.setItem('scrollToSection', 'college-programs');
                                    sessionStorage.setItem('triggerCollegeTab', 'true');
                                  } else {
                                    sessionStorage.setItem('scrollToSection', 'individual-courses');
                                    sessionStorage.setItem('triggerIndividualTab', 'true');
                                  }
                                  // Navigate to homepage
                                  window.location.href = '/';
                                } else {
                                  // Update URL hash for program tabs
                                  window.history.pushState(null, '', subItem.href);
                                  // Trigger hash change event for Programs component
                                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                                  // Smooth scroll to programs section
                                  setTimeout(() => {
                                    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                                  }, 100);
                                }
                                setIsOpen(false);
                              } else if (subItem.href.startsWith('#')) {
                                e.preventDefault();
                                // Check if we're not on the homepage
                                if (window.location.pathname !== '/') {
                                  // Store the target section in sessionStorage
                                  const sectionId = subItem.href.split('#')[1];
                                  sessionStorage.setItem('scrollToSection', sectionId);
                                  // Navigate to homepage
                                  window.location.href = '/';
                                } else {
                                  // Extract the section ID from the href
                                  const sectionId = subItem.href.split('#')[1];
                                  // Scroll to the section
                                  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
                                }
                                setIsOpen(false);
                              } else {
                                setIsOpen(false);
                              }
                            }}
                          >
                            {subItem.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-4 border-t border-gray-100">
                  <button
                    onClick={() => {
                      // Track consultation click from mobile menu
                      trackEvent.consultationClick('mobile_menu');
                      trackEvent.whatsappClick('consultation', 'mobile_menu');
                      
                      const message = `Hi, I want to schedule a consultation for placement readiness programs`;
                      const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                      window.open(whatsappUrl, '_blank');
                      setIsOpen(false);
                    }}
                    className="block w-full bg-primary-600 hover:bg-primary-700 text-white text-center px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

export default Header