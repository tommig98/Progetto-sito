/* MODIFIED BY Perplexity: Performance optimization utilities */

// Lazy loading implementation
class LazyLoader {
  constructor() {
    this.imageObserver = null;
    this.init();
  }

  init() {
    // Use Intersection Observer for lazy loading
    if ('IntersectionObserver' in window) {
      this.imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            this.loadImage(img);
            observer.unobserve(img);
          }
        });
      });

      this.observeImages();
    } else {
      // Fallback for older browsers
      this.loadAllImages();
    }
  }

  observeImages() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => this.imageObserver.observe(img));
  }

  loadImage(img) {
    const src = img.dataset.src;
    if (src) {
      img.src = src;
      img.classList.add('loaded');
      img.removeAttribute('data-src');
    }
  }

  loadAllImages() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => this.loadImage(img));
  }
}

// Performance monitoring
class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.init();
  }

  init() {
    if ('performance' in window) {
      this.measurePageLoad();
      this.measureLCP();
      this.measureFID();
      this.measureCLS();
    }
  }

  measurePageLoad() {
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0];
      this.metrics.pageLoadTime = navigation.loadEventEnd - navigation.fetchStart;
      this.metrics.DOMContentLoaded = navigation.domContentLoadedEventEnd - navigation.fetchStart;

      console.log('Performance Metrics:', {
        'Page Load Time': `${this.metrics.pageLoadTime}ms`,
        'DOM Content Loaded': `${this.metrics.DOMContentLoaded}ms`
      });
    });
  }

  measureLCP() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.metrics.LCP = lastEntry.startTime;
        console.log('Largest Contentful Paint:', `${this.metrics.LCP}ms`);
      });

      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    }
  }

  measureFID() {
    if ('PerformanceObserver' in window) {
      const observer = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach(entry => {
          this.metrics.FID = entry.processingStart - entry.startTime;
          console.log('First Input Delay:', `${this.metrics.FID}ms`);
        });
      });

      observer.observe({ entryTypes: ['first-input'] });
    }
  }

  measureCLS() {
    if ('PerformanceObserver' in window) {
      let clsValue = 0;
      const observer = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        }
        this.metrics.CLS = clsValue;
        console.log('Cumulative Layout Shift:', this.metrics.CLS);
      });

      observer.observe({ entryTypes: ['layout-shift'] });
    }
  }

  getMetrics() {
    return this.metrics;
  }
}

// Resource preloading
class ResourcePreloader {
  constructor() {
    this.preloadCriticalResources();
  }

  preloadCriticalResources() {
    // Preload critical CSS
    this.preloadCSS('/css/styles.css');

    // Preload critical fonts
    this.preloadFont('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

    // Preload hero image
    this.preloadImage('/assets/hero-image.jpg');
  }

  preloadCSS(href) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    link.onload = () => {
      link.rel = 'stylesheet';
    };
    document.head.appendChild(link);
  }

  preloadFont(href) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'style';
    link.href = href;
    document.head.appendChild(link);
  }

  preloadImage(src) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  }
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', () => {
  const lazyLoader = new LazyLoader();
  const performanceMonitor = new PerformanceMonitor();
  const resourcePreloader = new ResourcePreloader();

  console.log('🚀 Performance optimizations loaded');
});

// Service Worker registration (for PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    LazyLoader,
    PerformanceMonitor,
    ResourcePreloader
  };
}
