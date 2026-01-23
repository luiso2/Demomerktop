/**
 * Merktop Demo Tour Script
 *
 * Add this script to any demo to enable guided tours via postMessage
 *
 * Usage:
 * 1. Add driver.js CSS: <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/driver.js@1.3.1/dist/driver.css">
 * 2. Add this script: <script src="https://your-cdn.com/merktop-tour.js"></script>
 *
 * Or include directly in your app:
 * - For Next.js: Add to _document.tsx or layout.tsx
 * - For React: Add to index.html
 */

(function() {
  'use strict';

  // Only run in iframe context
  if (window === window.parent) {
    console.log('[Merktop Tour] Not in iframe, skipping initialization');
    return;
  }

  // Load driver.js dynamically
  function loadDriverJS() {
    return new Promise((resolve, reject) => {
      // Check if already loaded
      if (window.driver) {
        resolve(window.driver);
        return;
      }

      // Load CSS
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'https://cdn.jsdelivr.net/npm/driver.js@1.3.1/dist/driver.css';
      document.head.appendChild(cssLink);

      // Load JS
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/driver.js@1.3.1/dist/driver.js.iife.js';
      script.onload = () => {
        console.log('[Merktop Tour] driver.js loaded successfully');
        resolve(window.driver);
      };
      script.onerror = () => reject(new Error('Failed to load driver.js'));
      document.body.appendChild(script);
    });
  }

  // Custom styles for Merktop brand
  const customStyles = `
    .merktop-tour-popover {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 16px !important;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
    }

    .merktop-tour-popover .driver-popover-title {
      font-size: 1.25rem !important;
      font-weight: 700 !important;
      color: white !important;
      margin-bottom: 0.5rem !important;
    }

    .merktop-tour-popover .driver-popover-description {
      color: rgba(255, 255, 255, 0.8) !important;
      font-size: 0.95rem !important;
      line-height: 1.6 !important;
    }

    .merktop-tour-popover .driver-popover-progress-text {
      color: rgba(255, 255, 255, 0.5) !important;
      font-size: 0.75rem !important;
    }

    .merktop-tour-popover .driver-popover-navigation-btns {
      gap: 0.5rem !important;
    }

    .merktop-tour-popover .driver-popover-next-btn,
    .merktop-tour-popover .driver-popover-prev-btn {
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%) !important;
      border: none !important;
      border-radius: 10px !important;
      padding: 0.6rem 1.2rem !important;
      font-weight: 600 !important;
      color: white !important;
      transition: all 0.2s !important;
    }

    .merktop-tour-popover .driver-popover-prev-btn {
      background: rgba(255, 255, 255, 0.1) !important;
    }

    .merktop-tour-popover .driver-popover-next-btn:hover,
    .merktop-tour-popover .driver-popover-prev-btn:hover {
      transform: scale(1.02) !important;
      box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4) !important;
    }

    .merktop-tour-popover .driver-popover-close-btn {
      color: rgba(255, 255, 255, 0.6) !important;
    }

    .merktop-tour-popover .driver-popover-close-btn:hover {
      color: white !important;
    }
  `;

  // Inject custom styles
  function injectStyles() {
    const styleEl = document.createElement('style');
    styleEl.textContent = customStyles;
    document.head.appendChild(styleEl);
  }

  // Tour driver instance
  let tourDriver = null;

  // Start tour with given steps
  function startTour(steps) {
    loadDriverJS().then((driverModule) => {
      if (tourDriver) {
        tourDriver.destroy();
      }

      const { driver } = driverModule;

      tourDriver = driver({
        showProgress: true,
        animate: true,
        allowClose: true,
        overlayOpacity: 0.75,
        stagePadding: 10,
        stageRadius: 10,
        popoverClass: 'merktop-tour-popover',
        progressText: '{{current}} of {{total}}',
        nextBtnText: 'Next →',
        prevBtnText: '← Back',
        doneBtnText: 'Done!',
        onDestroyed: () => {
          // Notify parent that tour is complete
          window.parent.postMessage({
            type: 'merktop-tour-complete',
            demoId: window.MERKTOP_DEMO_ID || 'unknown'
          }, '*');
        },
        steps: steps.map(step => ({
          element: step.element,
          popover: {
            title: step.title,
            description: step.description,
            side: step.side || 'bottom',
            align: step.align || 'center'
          }
        }))
      });

      tourDriver.drive();
    }).catch(err => {
      console.error('[Merktop Tour] Error:', err);
    });
  }

  // Handle messages from parent
  window.addEventListener('message', (event) => {
    // Validate message
    if (!event.data || typeof event.data !== 'object') return;

    const { type, steps, demoId } = event.data;

    if (type === 'merktop-start-tour' && Array.isArray(steps)) {
      console.log('[Merktop Tour] Starting tour with', steps.length, 'steps');
      window.MERKTOP_DEMO_ID = demoId;
      startTour(steps);
    }

    if (type === 'merktop-stop-tour') {
      if (tourDriver) {
        tourDriver.destroy();
        tourDriver = null;
      }
    }
  });

  // Initialize
  injectStyles();

  // Notify parent that tour script is ready
  window.parent.postMessage({
    type: 'merktop-tour-ready',
    url: window.location.href
  }, '*');

  console.log('[Merktop Tour] Initialized and ready');
})();
