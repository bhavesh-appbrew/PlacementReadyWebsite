'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, HelpCircle } from 'lucide-react'
import { useState } from 'react'
import { trackEvent } from '@/lib/analytics'

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: "What makes the PRSE program different from other coding bootcamps?",
      answer: "Our PRSE program focuses on pattern-based learning instead of rote memorization. While others make you solve 500+ random problems, we teach 15 core patterns that solve 90% of coding interviews. We also emphasize first-principles understanding - like building your own React framework - and real-world system design with actual case studies from Zerodha and PhonePe."
    },
    {
      question: "What is the ACP Assessment Framework?",
      answer: "ACP stands for Application, Comprehension, and Problem-solving. It's our rigorous 3-tier evaluation system that ensures genuine skill development. Application (40%) tests practical implementation, Comprehension (35%) evaluates theoretical understanding, and Problem-solving (25%) assesses critical thinking abilities. This ensures you truly master concepts, not just pass exams."
    },
    {
      question: "How is the curriculum structured for the 24-week program?",
      answer: "The program is divided into 4 phases: Foundation (Weeks 1-6) covers programming fundamentals and DSA patterns, Development (Weeks 7-14) includes full-stack development and building React from scratch, Advanced (Weeks 15-20) covers system design and Agentic AI, and Preparation (Weeks 21-24) focuses on comprehensive interview preparation and becoming placement-ready."
    },
    {
      question: "What are the prerequisites for joining?",
      answer: "For individual courses, basic programming knowledge is recommended but not mandatory. We welcome beginners and provide foundation support. For college partnerships, we work with institutions to customize prerequisites based on student levels. Our adaptive curriculum accommodates different starting points."
    },
    {
      question: "How do you prepare students for job interviews?",
      answer: "We provide comprehensive interview preparation including resume optimization, portfolio development, mock interviews with industry veterans, coding practice sessions, and system design workshops. Our focus is on making you completely placement-ready with strong technical and communication skills."
    },
    {
      question: "How does the individual course pricing work?",
      answer: "Web Development and DSA courses are priced at ₹25,000 each, while System Design and Agentic AI courses are ₹20,000 each. We offer bundle discounts for multiple courses and EMI options. All courses include lifetime access to materials and community support."
    },
    {
      question: "What makes your System Design curriculum unique?",
      answer: "Instead of theoretical concepts, we use real case studies from successful Indian companies like Zerodha (trading systems) and PhonePe (payment systems). Students learn actual architecture decisions, trade-offs, and scaling challenges faced by these companies, making the learning immediately applicable."
    },
    {
      question: "What is Agentic AI and why should I learn it?",
      answer: "Agentic AI involves building autonomous AI agents that can perform tasks, make decisions, and interact with various systems. It's the future of AI development, going beyond simple chatbots to create intelligent assistants. Our curriculum covers LLM integration, prompt engineering, RAG implementation, and multi-agent systems."
    },
    {
      question: "How do college partnerships work?",
      answer: "We partner with colleges to integrate our PRSE curriculum into their computer science programs. This includes faculty training, curriculum design, assessment framework implementation, and comprehensive skill development programs. We've successfully partnered with colleges to make their students industry-ready and placement-ready."
    },
    {
      question: "What kind of projects will I build?",
      answer: "Projects range from building your own React framework, creating AI-powered applications, designing scalable systems, and developing full-stack applications. Each project is designed to simulate real-world scenarios and can be showcased in your portfolio to impress potential employers."
    },
    {
      question: "Is there ongoing support after course completion?",
      answer: "Yes! We provide lifetime access to course materials, community support, career guidance, and periodic curriculum updates. Our alumni network is active and supportive, and we continue to provide mentorship and career guidance even after program completion."
    },
    {
      question: "How do I know if this program is right for me?",
      answer: "If you're serious about building a career in software engineering, want to understand concepts from first principles rather than just memorize solutions, and are committed to intensive learning, this program is perfect for you. We offer counseling sessions to help you make an informed decision."
    }
  ]

  const toggleFAQ = (index: number) => {
    // Track FAQ interaction
    if (openFAQ !== index) {
      trackEvent.faqExpand(faqs[index].question);
    }
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50/30 to-purple-50/30" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4 mr-2" />
            Frequently Asked Questions
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need
            <br />
            <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
              To Know
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 leading-relaxed">
            Get answers to the most common questions about our programs, 
            methodology, and what makes Placement Ready unique.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 rounded-xl"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openFAQ === index ? (
                      <Minus className="w-5 h-5 text-primary-600" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </button>
              
              <AnimatePresence>
                {openFAQ === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <div className="border-t border-gray-100 pt-4">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl text-white p-8">
            <h3 className="text-xl font-bold mb-2">Still Have Questions?</h3>
            <p className="text-primary-100 mb-6">
              Our team is here to help you make the right decision for your career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  // Track consultation click from FAQ
                  trackEvent.consultationClick('faq');
                  trackEvent.whatsappClick('consultation', 'faq');
                  
                  const message = `Hi, I have some questions about the placement readiness programs. Can we schedule a consultation?`;
                  const whatsappUrl = `https://wa.me/919915378881?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
              >
                Schedule a Call
              </button>
                              <a
                  href="mailto:hello@placementready.tech"
                  className="inline-flex items-center justify-center px-6 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors duration-200"
                >
                  Send an Email
                </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ