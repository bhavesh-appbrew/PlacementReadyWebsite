'use client';

import { useEffect } from 'react';
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Programs from '@/components/Programs'
import Curriculum from '@/components/Curriculum'
import WebDevCurriculum from '@/components/curricula/WebDevCurriculum'
import DSACurriculum from '@/components/curricula/DSACurriculum'
import SystemDesignCurriculum from '@/components/curricula/SystemDesignCurriculum'
import AgenticAICurriculum from '@/components/curricula/AgenticAICurriculum'
import Team from '@/components/Team'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    // Check if there's a section to scroll to from sessionStorage
    const sectionToScrollTo = sessionStorage.getItem('scrollToSection');
    const triggerCollegeTab = sessionStorage.getItem('triggerCollegeTab');
    const triggerIndividualTab = sessionStorage.getItem('triggerIndividualTab');
    
    if (sectionToScrollTo) {
      // Clear the stored section
      sessionStorage.removeItem('scrollToSection');
      sessionStorage.removeItem('triggerCollegeTab');
      sessionStorage.removeItem('triggerIndividualTab');
      
      // Wait for the page to fully load, then scroll
      setTimeout(() => {
        if (sectionToScrollTo === 'college-programs' && triggerCollegeTab) {
          // Special handling for college partnership
          // Update URL hash for college tab
          window.history.pushState(null, '', '#college-programs');
          // Trigger hash change event for Programs component
          window.dispatchEvent(new HashChangeEvent('hashchange'));
          // Smooth scroll to programs section
          setTimeout(() => {
            document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        } else if (sectionToScrollTo === 'individual-courses' && triggerIndividualTab) {
          // Special handling for individual courses
          // Update URL hash for individual courses tab
          window.history.pushState(null, '', '#individual-courses');
          // Trigger hash change event for Programs component
          window.dispatchEvent(new HashChangeEvent('hashchange'));
          // Smooth scroll to programs section
          setTimeout(() => {
            document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        } else {
          // Regular section scrolling
          const element = document.getElementById(sectionToScrollTo);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 500);
    }
  }, []);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Programs />
      <Curriculum />
      <WebDevCurriculum />
      <DSACurriculum />
      <SystemDesignCurriculum />
      <AgenticAICurriculum />
      <Team />
      {/* <Testimonials /> */}
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}