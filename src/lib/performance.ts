import { onCLS, onFCP, onLCP, onTTFB, onINP, Metric } from 'web-vitals';
import { analytics } from './analytics';

interface PerformanceMetrics {
  cls: number | null;
  fcp: number | null;
  lcp: number | null;
  ttfb: number | null;
  inp: number | null;
}

const metrics: PerformanceMetrics = {
  cls: null,
  fcp: null,
  lcp: null,
  ttfb: null,
  inp: null,
};

const sendToAnalytics = (metric: Metric) => {
  const { name, value, rating } = metric;

  analytics.event('web_vitals', {
    metric_name: name,
    metric_value: Math.round(name === 'CLS' ? value * 1000 : value),
    metric_rating: rating,
  });

  switch (name) {
    case 'CLS':
      metrics.cls = value;
      break;
    case 'FCP':
      metrics.fcp = value;
      break;
    case 'LCP':
      metrics.lcp = value;
      break;
    case 'TTFB':
      metrics.ttfb = value;
      break;
    case 'INP':
      metrics.inp = value;
      break;
  }
};

export const initPerformanceMonitoring = () => {
  if (typeof window === 'undefined') return;

  onCLS(sendToAnalytics);
  onFCP(sendToAnalytics);
  onLCP(sendToAnalytics);
  onTTFB(sendToAnalytics);
  onINP(sendToAnalytics);

  if ('PerformanceObserver' in window) {
    try {
      const navigationObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming;

            analytics.event('navigation_timing', {
              dns_time: Math.round(navEntry.domainLookupEnd - navEntry.domainLookupStart),
              connection_time: Math.round(navEntry.connectEnd - navEntry.connectStart),
              response_time: Math.round(navEntry.responseEnd - navEntry.requestStart),
              dom_interactive: Math.round(navEntry.domInteractive),
              dom_complete: Math.round(navEntry.domComplete),
            });
          }
        }
      });

      navigationObserver.observe({ type: 'navigation', buffered: true });

      const resourceObserver = new PerformanceObserver((list) => {
        const resources = list.getEntries();
        const slowResources = resources.filter((resource) => resource.duration > 1000);

        if (slowResources.length > 0) {
          slowResources.forEach((resource) => {
            analytics.event('slow_resource', {
              resource_name: resource.name,
              duration: Math.round(resource.duration),
            });
          });
        }
      });

      resourceObserver.observe({ type: 'resource', buffered: true });

      const longTaskObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          analytics.event('long_task', {
            duration: Math.round(entry.duration),
            start_time: Math.round(entry.startTime),
          });
        }
      });

      longTaskObserver.observe({ type: 'longtask', buffered: true });
    } catch (error) {
      console.error('Error setting up performance observers:', error);
    }
  }

  window.addEventListener('load', () => {
    setTimeout(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;

      if (navigation) {
        const pageLoadTime = navigation.loadEventEnd - navigation.fetchStart;
        analytics.trackTiming('Page Load', 'load', Math.round(pageLoadTime));
      }
    }, 0);
  });
};

export const getMetrics = (): PerformanceMetrics => metrics;

export const logPerformanceMetrics = () => {
  if (process.env.NODE_ENV === 'development') {
    console.table(metrics);
  }
};
