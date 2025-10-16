'use client';

import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Target, 
  Award, 
  Users, 
  TrendingUp, 
  CheckCircle, 
  Star,
  Lightbulb,
  BookOpen,
  Code,
  Briefcase
} from 'lucide-react';

export default function About() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const stats = [
    { number: "500+", label: "Students Trained", icon: Users },
    { number: "95%", label: "Success Rate", icon: TrendingUp },
    { number: "200+", label: "Practice Projects", icon: Briefcase },
    { number: "4.9/5", label: "Student Rating", icon: Star }
  ];

  const values = [
    {
      icon: Target,
      title: "Industry-First Approach",
      description: "Our curriculum is designed by industry experts who understand what companies are actually looking for in candidates."
    },
    {
      icon: Lightbulb,
      title: "Practical Learning",
      description: "Learn by building real projects that solve actual problems, not just theoretical concepts."
    },
    {
      icon: BookOpen,
      title: "Comprehensive Coverage",
      description: "From data structures to system design, we cover everything you need to ace technical interviews."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Our track record speaks for itself - 95% of students complete the program successfully and become placement-ready."
    }
  ];

  const methodology = [
    {
      step: "01",
      title: "Assessment & Planning",
      description: "We start by evaluating your current skill level and creating a personalized learning roadmap tailored to your career goals."
    },
    {
      step: "02", 
      title: "Structured Learning",
      description: "Follow our carefully crafted curriculum that builds knowledge progressively, ensuring strong fundamentals before advancing."
    },
    {
      step: "03",
      title: "Hands-on Practice",
      description: "Apply your knowledge through real-world projects, coding challenges, and mock interview sessions with industry professionals."
    },
    {
      step: "04",
      title: "Interview Preparation", 
      description: "Intensive preparation for technical interviews including system design, coding rounds, and behavioral interviews."
    },
    {
      step: "05",
      title: "Career Readiness",
      description: "Complete comprehensive interview preparation including resume optimization, portfolio development, and mock interviews to become fully placement-ready."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
                About Placement Ready
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We're on a mission to bridge the gap between academic learning and industry requirements, 
                creating placement-ready software engineers who excel in today's competitive tech landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group"
                >
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    <stat.icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  The traditional education system often falls short of preparing students for the real-world 
                  challenges they'll face in their careers. We identified this gap and created a comprehensive 
                  solution that transforms computer science graduates into industry-ready professionals.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Through our Placement-Ready Software Engineer (PRSE) program, we provide the practical skills, 
                  industry knowledge, and interview preparation that students need to succeed in today's 
                  competitive job market.
                </p>
              </motion.div>
              
              <motion.div
                className="relative"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                      <span>Industry-designed curriculum</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                      <span>Real-world project experience</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                      <span>Comprehensive interview prep</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 mr-3 text-green-300" />
                      <span>Career guidance support</span>
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These principles guide everything we do and shape the learning experience we provide
              </p>
            </motion.div>

            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="text-center group h-full"
                >
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group-hover:scale-105 h-full flex flex-col">
                    <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-600 transition-colors duration-300">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed flex-1">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* PRSE Methodology */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                The PRSE Methodology
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our proven 5-step process that transforms students into placement-ready software engineers
              </p>
            </motion.div>

            <motion.div
              className="space-y-8"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {methodology.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="relative"
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
                    <div className="flex-shrink-0 relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold relative z-10">
                        {item.step}
                      </div>
                      {index < methodology.length - 1 && (
                        <div className="hidden lg:block absolute left-1/2 top-16 w-0.5 h-32 bg-gradient-to-b from-blue-600 to-purple-600 transform -translate-x-1/2 z-0"></div>
                      )}
                    </div>
                    <div className="flex-1 bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Transform Your Career?
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Join thousands of successful students who have launched their tech careers with our proven methodology
              </p>
              <motion.button
                className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Store the target section in sessionStorage and navigate to homepage
                  sessionStorage.setItem('scrollToSection', 'programs');
                  window.location.href = '/';
                }}
              >
                Start Your Journey Today
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}