'use client'

import { motion } from 'framer-motion'
import { Star, Quote, Linkedin, Building2, MapPin, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      company: 'Amazon',
      location: 'Bangalore',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
      testimonial: 'The PRSE program transformed my understanding of software development. The pattern-based DSA approach helped me crack interviews at top companies. I went from struggling with basic algorithms to confidently solving complex problems.',
      beforeAfter: {
        before: 'Struggling with DSA concepts',
        after: 'Software Engineer at Amazon'
      },
      program: 'Full PRSE Program'
    },
    {
      name: 'Rohit Kumar',
      role: 'Full Stack Developer',
      company: 'Flipkart',
      location: 'Bangalore',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      testimonial: 'Building React from scratch was a game-changer. I finally understood how frameworks work internally. The system design case studies on Zerodha and PhonePe gave me real-world insights that impressed my interviewers.',
      beforeAfter: {
        before: 'Frontend developer with limited backend knowledge',
        after: 'Full Stack Developer at Flipkart'
      },
      program: 'Individual Courses'
    },
    {
      name: 'Sneha Patel',
      role: 'AI Engineer',
      company: 'Microsoft',
      location: 'Hyderabad',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&h=100&fit=crop&crop=face',
      testimonial: 'The Agentic AI module was ahead of its time. While others were learning basic ML, I was building AI agents. This knowledge helped me land an AI Engineer role at Microsoft. The curriculum is truly future-focused.',
      beforeAfter: {
        before: 'Traditional CS student',
        after: 'AI Engineer at Microsoft'
      },
      program: 'Agentic AI Specialization'
    },
    {
      name: 'Arjun Reddy',
      role: 'Backend Engineer',
      company: 'Paytm',
      location: 'Noida',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      testimonial: 'The ACP assessment framework ensured I truly understood concepts, not just memorized them. The rigorous evaluation prepared me for the toughest technical interviews. I felt confident discussing system design in my Paytm interview.',
      beforeAfter: {
        before: 'Junior developer with basic skills',
        after: 'Backend Engineer at Paytm'
      },
      program: 'System Design Mastery'
    },
    {
      name: 'Kavya Nair',
      role: 'Software Developer',
      company: 'Google',
      location: 'Gurgaon',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      testimonial: 'Coming from a non-CS background, I was intimidated by coding interviews. The mentors at Placement Ready made complex concepts simple. The mock interviews were exactly like real ones. Now I work at Google!',
      beforeAfter: {
        before: 'Non-CS background, career switch',
        after: 'Software Developer at Google'
      },
      program: 'Full Stack Development'
    },
    {
      name: 'Vikash Singh',
      role: 'Senior SDE',
      company: 'Adobe',
      location: 'Bangalore',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      testimonial: 'The quality over quantity approach really works. Instead of solving 500+ random problems, I mastered 15 patterns. This strategic learning helped me solve any coding problem in interviews. Highly recommend!',
      beforeAfter: {
        before: '2 years experience, struggling with interviews',
        after: 'Senior SDE at Adobe'
      },
      program: 'DSA Patterns Mastery'
    }
  ]

  const companies = [
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg' },
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Flipkart', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Logo.png' },
    { name: 'Paytm', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Paytm-Logo.png' },
    { name: 'Zomato', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Zomato-Logo.png' },
    { name: 'Swiggy', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Swiggy-Logo.png' },
    { name: 'Razorpay', logo: 'https://razorpay.com/assets/razorpay-logo.svg' }
  ]

  const currentTestimonial = testimonials[activeTestimonial]

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-gray-100/50 bg-[size:30px_30px] [mask-image:radial-gradient(white,transparent_70%)]" />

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
            <Star className="w-4 h-4 mr-2" />
            Student Success Stories
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Career Transformations
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              That Speak Volumes
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From struggling beginners to successful engineers at top companies. 
            Here's how our students transformed their careers with the PRSE methodology.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          key={activeTestimonial}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-center mb-6">
                  <Quote className="w-8 h-8 text-primary-600 mr-3" />
                  <div className="flex space-x-1">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg lg:text-xl text-gray-900 leading-relaxed mb-8">
                  "{currentTestimonial.testimonial}"
                </blockquote>

                <div className="space-y-4">
                  {/* Profile */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={currentTestimonial.image}
                      alt={currentTestimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-gray-900">{currentTestimonial.name}</h4>
                      <p className="text-primary-600 font-medium">{currentTestimonial.role}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <Building2 className="w-4 h-4 mr-1" />
                        {currentTestimonial.company}
                        <MapPin className="w-4 h-4 ml-3 mr-1" />
                        {currentTestimonial.location}
                      </div>
                    </div>
                  </div>

                  {/* Program */}
                  <div className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                    {currentTestimonial.program}
                  </div>
                </div>
              </div>

              {/* Before/After */}
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 text-white p-8 lg:p-12 flex flex-col justify-center">
                <h4 className="text-xl font-bold mb-8">Career Transformation</h4>
                
                <div className="space-y-6">
                  <div>
                    <div className="text-primary-200 text-sm font-medium mb-2">BEFORE</div>
                    <div className="text-lg">{currentTestimonial.beforeAfter.before}</div>
                  </div>
                  
                  <div className="flex justify-center">
                    <div className="w-12 h-0.5 bg-white/30 rounded-full" />
                  </div>
                  
                  <div>
                    <div className="text-primary-200 text-sm font-medium mb-2">AFTER</div>
                    <div className="text-lg font-semibold">{currentTestimonial.beforeAfter.after}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center space-x-8 mb-16"
        >
          {/* Previous Button */}
          <button
            onClick={prevTestimonial}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-gray-200 text-gray-600 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Dot Indicators */}
          <div className="flex space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === activeTestimonial
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextTestimonial}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-gray-200 text-gray-600 hover:border-primary-600 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Company Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-8">
            Our Students Work At Top Companies
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center opacity-60">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center justify-center p-4"
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="max-h-8 w-auto grayscale hover:grayscale-0 transition-all duration-200"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl text-white p-8 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">95%</div>
                <div className="text-primary-200">Program Success Rate</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">4.9/5</div>
                <div className="text-primary-200">Student Rating</div>
              </div>
              <div>
                <div className="text-3xl lg:text-4xl font-bold mb-2">500+</div>
                <div className="text-primary-200">Students Trained</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials