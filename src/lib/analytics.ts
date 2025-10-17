declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event' | 'js' | 'set',
      targetId: string | Date,
      config?: Record<string, any>
    ) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

// Track page views
export const pageview = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }
};

// Track custom events
export const event = (
  action: string,
  {
    event_category,
    event_label,
    value,
  }: {
    event_category?: string;
    event_label?: string;
    value?: number;
  }
) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category,
      event_label,
      value,
    });
  }
};

// Predefined events for common actions
export const trackEvent = {
  // Enrollment events
  enrollmentClick: (courseName: string) => {
    event('enrollment_click', {
      event_category: 'engagement',
      event_label: courseName,
    });
  },

  // Consultation events
  consultationClick: (source: string) => {
    event('consultation_click', {
      event_category: 'engagement',
      event_label: source,
    });
  },

  // WhatsApp events
  whatsappClick: (action: string, course?: string) => {
    event('whatsapp_click', {
      event_category: 'contact',
      event_label: course ? `${action} - ${course}` : action,
    });
  },

  // Navigation events
  programTabClick: (programType: string) => {
    event('program_tab_click', {
      event_category: 'navigation',
      event_label: programType,
    });
  },

  // Download events
  curriculumDownload: (courseName: string) => {
    event('curriculum_download', {
      event_category: 'engagement',
      event_label: courseName,
    });
  },

  // FAQ interactions
  faqExpand: (question: string) => {
    event('faq_expand', {
      event_category: 'engagement',
      event_label: question,
    });
  },

  // Newsletter/Email events
  emailClick: () => {
    event('email_click', {
      event_category: 'contact',
      event_label: 'footer_email',
    });
  },

  // Blog interactions
  blogPostClick: (postTitle: string) => {
    event('blog_post_click', {
      event_category: 'content',
      event_label: postTitle,
    });
  },
};