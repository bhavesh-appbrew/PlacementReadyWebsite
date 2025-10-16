'use client'

import { motion } from 'framer-motion'
import { 
  ArrowRight, 
  Phone, 
  Calendar, 
  Download, 
  Star,
  CheckCircle,
  Clock,
  Users
} from 'lucide-react'

const CTA = () => {
  const benefits = [
    'Limited batch size for personalized attention',
    '95% program success rate',
    'Industry-vetted curriculum',
    'Lifetime community access'
  ]

  const urgencyFactors = [
    { icon: Clock, text: 'Next batch starts in 15 days' },
    { icon: Users, text: 'Only 20 seats remaining' },
    { icon: Star, text: 'Early bird discount ends soon' }
  ]

  return (
    <section id="cta" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-pink-600" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full mix-blend-overlay filter blur-xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full mix-blend-overlay filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay filter blur-2xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30">
                <Star className="w-4 h-4 mr-2 text-yellow-300" />
                <span className="text-sm font-medium">Transform Your Career Today</span>
              </div>

              {/* Heading */}
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                  Ready to Become a
                  <br />
                  <span className="text-yellow-300">
                    Placement-Ready
                  </span>
                  <br />
                  Software Engineer?
                </h2>
                
                <p className="text-xl text-white/90 leading-relaxed">
                  Join thousands of successful students who've transformed their careers 
                  with our revolutionary PRSE methodology. Don't let another opportunity pass by.
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-300 flex-shrink-0" />
                    <span className="text-white/90">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* Urgency Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {urgencyFactors.map((factor, index) => {
                  const IconComponent = factor.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                      className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
                    >
                      <IconComponent className="w-4 h-4 text-yellow-300 flex-shrink-0" />
                      <span className="text-sm text-white/90">{factor.text}</span>
                    </motion.div>
                  )
                })}
              </div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={() => {
                    const message = `Hi, I would like to book a free consultation for placement readiness programs`;
                    const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="group inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-gray-50 transform hover:scale-105 transition-all duration-200 shadow-xl"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Book Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <a
                  href="#programs"
                  className="group inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 text-white rounded-xl font-semibold hover:bg-white/20 transition-all duration-200"
                >
                  <Calendar className="mr-2 w-5 h-5" />
                  View Programs
                </a>
              </motion.div>

              {/* Trust Indicators */}
              <div className="pt-8 border-t border-white/20">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white">2000+</div>
                    <div className="text-sm text-white/70">Students Placed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">95%</div>
                    <div className="text-sm text-white/70">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">₹12L</div>
                    <div className="text-sm text-white/70">Avg Package</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Interactive Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                
                {/* Quick Actions */}
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">Get Started Today</h3>
                    <p className="text-white/80">Choose your preferred way to begin</p>
                  </div>

                  {/* Action Cards */}
                  <div className="space-y-4">
                    <motion.button
                      onClick={() => {
                        const message = `Hi, I would like to schedule a 1-on-1 consultation to discuss placement readiness programs`;
                        const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                        window.open(whatsappUrl, '_blank');
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="block w-full p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-200 group text-left"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <Phone className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Free Consultation Call</h4>
                          <p className="text-sm text-white/70">Speak with our career counselor</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.button>

                    <motion.a
                      href="#programs"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="block p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-200 group"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Browse Programs</h4>
                          <p className="text-sm text-white/70">Find the perfect course for you</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.a>

                    <motion.a
                      href="/prse.pdf"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="block p-6 bg-white/20 backdrop-blur-sm rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-200 group"
                      download="PRSE_Curriculum.pdf"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <Download className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Download Curriculum</h4>
                          <p className="text-sm text-white/70">Detailed course breakdown</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.a>
                  </div>

                  {/* Quality Assurance Badge */}
                  <div className="text-center p-4 bg-white/10 rounded-xl border border-white/20">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <Star className="w-5 h-5 text-yellow-300" />
                      <span className="font-semibold text-white">Quality Assured</span>
                    </div>
                    <p className="text-sm text-white/70">
                      Industry-vetted curriculum designed by experts
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-yellow-400/30"
            >
              <Star className="w-8 h-8 text-yellow-300" />
            </motion.div>

            <motion.div
              animate={{ 
                y: [0, 10, 0],
                x: [0, -5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-400/30"
            >
              <CheckCircle className="w-8 h-8 text-blue-300" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CTA