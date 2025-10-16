'use client'

import { motion } from 'framer-motion'
import { XCircle, AlertTriangle, Clock, DollarSign, BookOpen, HelpCircle } from 'lucide-react'

const RefundPolicy = () => {
  const lastUpdated = "January 2024"

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-4">
              <DollarSign className="w-12 h-12 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Refund Policy</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding our refund policy helps you make informed decisions about your educational investment with Placement Ready.
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
              <Clock className="w-4 h-4 mr-2" />
              Last updated: {lastUpdated}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* No Refund Policy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-2xl p-8 mb-12"
        >
          <div className="flex items-start">
            <XCircle className="w-8 h-8 text-red-600 mt-1 mr-4 flex-shrink-0" />
            <div>
              <h2 className="text-2xl font-bold text-red-900 mb-4">No Refund Policy</h2>
              <p className="text-red-800 text-lg leading-relaxed mb-4">
                <strong>All payments made to Placement Ready are final and non-refundable.</strong> We do not offer refunds, 
                partial refunds, credits, or exchanges for any of our educational programs, regardless of the reason for discontinuation.
              </p>
              <p className="text-red-700 leading-relaxed">
                This policy applies to all our programs including Full-Stack Web Development, Data Structures & Algorithms, 
                System Design Mastery, and Agentic AI Development courses.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Why We Have This Policy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
              <HelpCircle className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Why We Have This Policy</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Immediate Access to Premium Content</h3>
              <p className="text-gray-600 leading-relaxed">
                Upon enrollment, you gain immediate access to our comprehensive curriculum, recorded sessions, live classes, 
                assignments, and exclusive learning materials. This represents significant value that is delivered upfront.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Resource Allocation</h3>
              <p className="text-gray-600 leading-relaxed">
                We allocate dedicated instructors, mentors, and resources for each enrolled student. Our small batch sizes 
                ensure personalized attention, and we reserve these resources specifically for enrolled students.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Commitment to Success</h3>
              <p className="text-gray-600 leading-relaxed">
                Our no-refund policy encourages serious commitment from students, which is essential for success in 
                intensive skill development programs. We've found that committed students achieve better outcomes.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Before You Enroll */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Before You Enroll</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <p className="text-gray-600">
                <strong>Review the curriculum thoroughly:</strong> Ensure the program content aligns with your learning goals and career objectives.
              </p>
            </div>
            
            <div className="flex items-start">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <p className="text-gray-600">
                <strong>Assess your time commitment:</strong> Our programs require dedicated time and effort. Ensure you can commit to the program duration.
              </p>
            </div>
            
            <div className="flex items-start">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <p className="text-gray-600">
                <strong>Contact us with questions:</strong> Reach out to our team if you have any doubts or need clarification about the program.
              </p>
            </div>
            
            <div className="flex items-start">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
              <p className="text-gray-600">
                <strong>Check technical requirements:</strong> Ensure you have the necessary equipment and internet connection for online learning.
              </p>
            </div>
          </div>
        </motion.div>

        {/* What We Provide Instead */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-12"
        >
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">What We Provide Instead</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Comprehensive Support System</h3>
              <p className="text-gray-600 leading-relaxed">
                We provide extensive support through dedicated mentors, regular doubt-clearing sessions, and a responsive 
                support team to ensure your success throughout the program.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Flexible Learning Pace</h3>
              <p className="text-gray-600 leading-relaxed">
                While we maintain program schedules, we understand life happens. We offer reasonable flexibility and 
                support to help you complete the program successfully.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Quality Assurance</h3>
              <p className="text-gray-600 leading-relaxed">
                We continuously improve our curriculum and teaching methods based on student feedback and industry trends 
                to ensure you receive the highest quality education.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Exceptional Circumstances */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Exceptional Circumstances</h2>
          <p className="text-blue-800 leading-relaxed mb-4">
            In extremely rare cases involving technical issues on our end that prevent access to the program for 
            extended periods, we may consider alternative arrangements on a case-by-case basis.
          </p>
          <p className="text-blue-700 text-sm">
            Such cases will be evaluated individually and any decisions remain at the sole discretion of Placement Ready management.
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-4">Questions About This Policy?</h2>
          <p className="text-primary-100 mb-6">
            If you have any questions about our refund policy or need clarification before enrolling, please contact us.
          </p>
          <div className="space-y-2">
            <p className="text-primary-100">
              <strong>Email:</strong> <a href="mailto:hello@placementready.tech" className="text-white hover:underline">hello@placementready.tech</a>
            </p>
            <p className="text-primary-100">
              <strong>Phone:</strong> <a href="tel:+919915378881" className="text-white hover:underline">+91 9915378881</a>
            </p>
            <p className="text-primary-100">
              <strong>Phone:</strong> <a href="tel:+919416271468" className="text-white hover:underline">+91 9416271468</a>
            </p>
            <p className="text-primary-100">
              <strong>Address:</strong> Chandigarh, India
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default RefundPolicy