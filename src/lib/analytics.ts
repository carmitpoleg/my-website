declare global {
  interface Window {
    gtag?: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

interface EventParams {
  category?: string;
  label?: string;
  value?: number;
  [key: string]: unknown;
}

export const analytics = {
  pageView: (path: string) => {
    if (typeof window.gtag === 'function') {
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: path,
      });
    }
  },

  event: (action: string, params?: EventParams) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', action, params);
    }
  },

  trackButtonClick: (buttonName: string, location?: string) => {
    analytics.event('button_click', {
      button_name: buttonName,
      location: location || window.location.pathname,
    });
  },

  trackFormSubmit: (formName: string, success: boolean) => {
    analytics.event('form_submit', {
      form_name: formName,
      success: success,
    });
  },

  trackError: (error: Error, errorInfo?: string) => {
    analytics.event('exception', {
      description: error.message,
      error_info: errorInfo,
      fatal: false,
    });
  },

  trackTiming: (category: string, variable: string, time: number) => {
    analytics.event('timing_complete', {
      name: variable,
      value: time,
      event_category: category,
    });
  },
};
