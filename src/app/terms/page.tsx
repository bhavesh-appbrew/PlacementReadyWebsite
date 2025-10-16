'use client'

import { motion } from 'framer-motion'
import { FileText, Users, CreditCard, BookOpen, AlertTriangle, Scale } from 'lucide-react'

interface ContentItem {
  subtitle?: string
  text: string
}

interface Section {
  icon: any
  title: string
  content: ContentItem[]
}

const TermsOfService = () => {
  const lastUpdated = "January 2024"

  const sections: Section[] = [
    {
      icon: FileText,
      title: "Acceptance of Terms",
      content: [
        {
          text: "By accessing and using Placement Ready's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
        },
        {
          text: "These Terms of Service constitute a legally binding agreement between you and Placement Ready. We reserve the right to update these terms at any time, and your continued use of our services constitutes acceptance of any changes."
        }
      ]
    },
    {
      icon: BookOpen,
      title: "Educational Services",
      content: [
        {
          subtitle: "Program Description",
          text: "Placement Ready provides comprehensive skill development programs in software engineering, including Full-Stack Web Development, Data Structures & Algorithms, System Design, and Agentic AI. Our programs are designed to enhance your technical skills and prepare you for software engineering roles."
        },
        {
          subtitle: "Learning Commitment",
          text: "Our programs require dedication and consistent effort. Students are expected to actively participate in classes, complete assignments, and engage with the learning materials. Success in our programs depends significantly on your commitment and effort."
        },
        {
          subtitle: "Program Completion",
          text: "Completion certificates are awarded based on attendance, assignment completion, and overall engagement with the curriculum. We do not guarantee job placement, but we provide comprehensive skill development to enhance your employability."
        }
      ]
    },
    {
      icon: CreditCard,
      title: "Payment Terms",
      content: [
        {
          subtitle: "Program Fees",
          text: "All program fees must be paid in full before accessing course materials and live sessions. We offer various payment options including one-time payment and installment plans where available."
        },
        {
          subtitle: "Payment Processing",
          text: "Payments are processed through secure third-party payment processors. By providing payment information, you authorize us to charge the applicable fees for your selected program."
        },
        {
          subtitle: "Late Payments",
          text: "Late payments may result in suspension of access to program materials and live sessions until payment is received. Additional late fees may apply as specified in your enrollment agreement."
        }
      ]
    },
    {
      icon: Users,
      title: "User Responsibilities",
      content: [
        {
          subtitle: "Account Security",
          text: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. Notify us immediately of any unauthorized use of your account."
        },
        {
          subtitle: "Appropriate Use", 
          text: "You agree to use our services only for lawful purposes and in accordance with these terms. You may not use our services to violate any applicable laws or regulations, or to infringe upon the rights of others."
        },
        {
          subtitle: "Academic Integrity",
          text: "You agree to maintain academic integrity throughout your participation in our programs. This includes not sharing course materials with unauthorized persons and not engaging in plagiarism or cheating."
        }
      ]
    },
    {
      icon: AlertTriangle,
      title: "Disclaimers and Limitations",
      content: [
        {
          subtitle: "No Employment Guarantee",
          text: "Placement Ready does not guarantee job placement, employment, or specific salary outcomes. Our programs are designed to enhance your skills and knowledge, but career success depends on multiple factors including market conditions, individual effort, and external circumstances."
        },
        {
          subtitle: "Service Availability",
          text: "While we strive to provide uninterrupted access to our services, we do not guarantee that our services will be available at all times. We may temporarily suspend access for maintenance, updates, or due to circumstances beyond our control."
        },
        {
          subtitle: "Content Accuracy",
          text: "We make every effort to ensure the accuracy and currency of our educational content, but technology and industry practices evolve rapidly. We reserve the right to update course content and curriculum as needed."
        }
      ]
    },
    {
      icon: Scale,
      title: "Intellectual Property",
      content: [
        {
          subtitle: "Course Materials",
          text: "All course materials, including but not limited to videos, documents, code samples, and assignments, are the intellectual property of Placement Ready and are protected by copyright laws. Students may use these materials solely for their personal learning."
        },
        {
          subtitle: "Usage Restrictions", 
          text: "You may not reproduce, distribute, modify, or create derivative works of our course materials without explicit written permission. Sharing course materials with non-enrolled individuals is strictly prohibited."
        },
        {
          subtitle: "Student Work",
          text: "While you retain ownership of your original work and projects created during the program, you grant us permission to use anonymized versions of your work for educational and promotional purposes."
        }
      ]
    }
  ]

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
              <Scale className="w-12 h-12 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These terms govern your use of Placement Ready's educational services and platform. Please read them carefully before enrolling in our programs.
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
              <FileText className="w-4 h-4 mr-2" />
              Last updated: {lastUpdated}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                  <section.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              
              <div className="space-y-6">
                {section.content.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    {item.subtitle && (
                      <h3 className="text-lg font-semibold text-gray-800 mb-3">{item.subtitle}</h3>
                    )}
                    <p className="text-gray-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Important Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8 mt-12"
        >
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-amber-600 mt-1 mr-4 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Important Notice</h3>
              <p className="text-amber-800 leading-relaxed">
                By enrolling in any Placement Ready program, you acknowledge that you have read, understood, and agree to these Terms of Service. 
                If you have any questions about these terms, please contact us before enrolling.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white mt-8"
        >
          <h2 className="text-2xl font-bold mb-4">Questions About These Terms?</h2>
          <p className="text-primary-100 mb-6">
            If you have any questions about these Terms of Service, please contact us for clarification.
          </p>
          <div className="space-y-2">
            <p className="text-primary-100">
              <strong>Email:</strong> <a href="mailto:hello@placementready.tech" className="text-white hover:underline">hello@placementready.tech</a>
            </p>
            <p className="text-primary-100">
              <strong>Phone:</strong> <a href="tel:+919915378881" className="text-white hover:underline">+91 9915378881</a>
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

export default TermsOfService