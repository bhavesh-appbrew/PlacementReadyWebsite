'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Database, Lock, Users, AlertCircle } from 'lucide-react'

const PrivacyPolicy = () => {
  const lastUpdated = "January 2024"

  const sections = [
    {
      icon: Database, 
      title: "Information We Collect",
      content: [
        {
          subtitle: "Personal Information",
          text: "We collect information you provide directly to us, such as when you create an account, enroll in our programs, contact us, or subscribe to our newsletter. This may include your name, email address, phone number, educational background, and payment information."
        },
        {
          subtitle: "Usage Information", 
          text: "We automatically collect certain information about your use of our services, including your IP address, browser type, operating system, access times, pages viewed, and the page you visited before navigating to our services."
        },
        {
          subtitle: "Educational Progress Data",
          text: "When you participate in our programs, we collect information about your progress, assignments completed, quiz scores, and interaction with course materials to provide personalized learning experiences."
        }
      ]
    },
    {
      icon: Eye,
      title: "How We Use Your Information", 
      content: [
        {
          subtitle: "Service Delivery", 
          text: "We use your information to provide, maintain, and improve our educational services, process payments, communicate with you about your account and programs, and provide customer support."
        },
        {
          subtitle: "Personalization",
          text: "We analyze your learning patterns and progress to customize your educational experience, recommend relevant content, and provide targeted feedback to enhance your learning outcomes."
        },
        {
          subtitle: "Communication",
          text: "We may use your contact information to send you important updates about our services, new programs, educational content, and promotional materials (which you can opt out of at any time)."
        }
      ]
    },
    {
      icon: Users,
      title: "Information Sharing",
      content: [
        {
          subtitle: "Service Providers",
          text: "We may share your information with third-party service providers who perform services on our behalf, such as payment processing, data analysis, email delivery, and customer service. These providers are contractually obligated to protect your information."
        },
        {
          subtitle: "Educational Partners", 
          text: "If you participate in our college partnership programs, we may share relevant academic progress information with partnered educational institutions, with your explicit consent."
        },
        {
          subtitle: "Legal Requirements",
          text: "We may disclose your information if required to do so by law or in response to valid requests by public authorities, or to protect our rights, privacy, safety, or property."
        }
      ]
    },
    {
      icon: Lock,
      title: "Data Security",
      content: [
        {
          subtitle: "Security Measures",
          text: "We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption, secure servers, and regular security assessments."
        },
        {
          subtitle: "Data Retention",
          text: "We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Educational progress data may be retained longer to provide ongoing career support."
        }
      ]
    },
    {
      icon: Shield,
      title: "Your Rights",
      content: [
        {
          subtitle: "Access and Control",
          text: "You have the right to access, update, or delete your personal information. You can modify most information through your account settings or by contacting us directly."
        },
        {
          subtitle: "Communication Preferences", 
          text: "You can opt out of promotional communications at any time by following the unsubscribe instructions in our emails or updating your account preferences."
        },
        {
          subtitle: "Data Portability",
          text: "Upon request, we can provide you with a copy of your personal information in a structured, commonly used format."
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
              <Shield className="w-12 h-12 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              At Placement Ready, we are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data.
            </p>
            <div className="mt-6 inline-flex items-center px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
              <AlertCircle className="w-4 h-4 mr-2" />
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

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white mt-12"
        >
          <h2 className="text-2xl font-bold mb-4">Questions About Your Privacy?</h2>
          <p className="text-primary-100 mb-6">
            If you have any questions about this Privacy Policy or our data practices, please don't hesitate to contact us.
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

export default PrivacyPolicy