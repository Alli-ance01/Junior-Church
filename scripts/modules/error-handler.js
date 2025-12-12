/**
 * RCCG Junior Church - Global Error Handler
 * 
 * ARCHITECTURE: Centralized error handling for graceful degradation
 * WHY: User-facing sites WILL break - plan for it
 * PHILOSOPHY: Log errors, show friendly messages, continue functioning
 * 
 * INTEGRATION: Loaded in index.html (loads before other scripts)
 */

(function() {
  'use strict';

  // ===============================================
  // ERROR TRACKING CONFIGURATION
  // ===============================================
  
  const ERROR_CONFIG = {
    // Show console errors in development only
    logToConsole: true, // Set to false in production
    
    // Show user-friendly toast messages
    showToasts: true,
    
    // Maximum number of toasts to show at once
    maxToasts: 3,
    
    // Auto-dismiss toasts after (ms)
    toastDuration: 5000,
    
    // Enable sending errors to analytics/monitoring service
    sendToAnalytics: false,  // Enable when ready
  };

  // ===============================================
  // TOAST NOTIFICATION SYSTEM
  // WHY: Non-intrusive error feedback to users
  // ===============================================
  
  const toastContainer = createToastContainer();
  let toastCount = 0;

  function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.setAttribute('role', 'region');
    container.setAttribute('aria-label', 'Notifications');
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      max-width: 400px;
    `;
    
    // Add container when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(container);
      });
    } else {
      document.body.appendChild(container);
    }
    
    return container;
  }

  function showToast(message, type = 'error') {
    if (!ERROR_CONFIG.showToasts || toastCount >= ERROR_CONFIG.maxToasts) {
      return;
    }

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'alert');
    toast.style.cssText = `
      background-color: ${type === 'error' ? '#EF4444' : '#3B82F6'};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      margin-bottom: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      animation: slideIn 0.3s ease-out;
      font-family: 'Open Sans', sans-serif;
      font-size: 14px;
      line-height: 1.5;
    `;

    toast.innerHTML = `
      <div style="display: flex; align-items: start; gap: 12px;">
        <span style="font-size: 20px;">${type === 'error' ? '⚠️' : 'ℹ️'}</span>
        <div style="flex: 1;">
          <p style="margin: 0; font-weight: 600;">
            ${type === 'error' ? 'Something went wrong' : 'Notice'}
          </p>
          <p style="margin: 4px 0 0 0; opacity: 0.95;">
            ${message}
          </p>
        </div>
        <button 
          onclick="this.parentElement.parentElement.remove(); toastCount--;" 
          style="background: rgba(255,255,255,0.2); border: none; color: white; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-size: 18px; line-height: 1;"
          aria-label="Close notification">
          ×
        </button>
      </div>
    `;

    toastContainer.appendChild(toast);
    toastCount++;

    // Auto-dismiss
    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
          toast.remove();
          toastCount--;
        }, 300);
      }
    }, ERROR_CONFIG.toastDuration);
  }

  // Add keyframe animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // ===============================================
  // GLOBAL ERROR HANDLER
  // Catches all unhandled JavaScript errors
  // ===============================================
  
  window.addEventListener('error', function(event) {
    const error = {
      message: event.message,
      source: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      error: event.error,
      timestamp: new Date().toISOString(),
    };

    // Log to console in development
    if (ERROR_CONFIG.logToConsole) {
      console.error('Global error caught:', error);
      if (event.error && event.error.stack) {
        console.error('Stack trace:', event.error.stack);
      }
    }

    // Show user-friendly message
    showToast('We encountered an issue. Please refresh the page if problems persist.');

    // Send to analytics service (when implemented)
    if (ERROR_CONFIG.sendToAnalytics) {
      logToAnalytics('javascript_error', error);
    }

    // Prevent default error handling (no ugly browser alerts)
    // Comment out in development to see errors in console
    // event.preventDefault();
  });

  // ===============================================
  // PROMISE REJECTION HANDLER
  // Catches unhandled promise rejections
  // ===============================================
  
  window.addEventListener('unhandledrejection', function(event) {
    const error = {
      reason: event.reason,
      promise: event.promise,
      timestamp: new Date().toISOString(),
    };

    if (ERROR_CONFIG.logToConsole) {
      console.error('Unhandled promise rejection:', error);
    }

    showToast('A background operation failed. Some features may not work correctly.');

    if (ERROR_CONFIG.sendToAnalytics) {
      logToAnalytics('promise_rejection', error);
    }

    event.preventDefault();
  });

  // ===============================================
  // NETWORK ERROR HANDLER
  // Detects online/offline status
  // ===============================================
  
  window.addEventListener('offline', function() {
    showToast('You are offline. Please check your internet connection.', 'info');
  });

  window.addEventListener('online', function() {
    showToast('You are back online!', 'info');
  });

  // ===============================================
  // CUSTOM ERROR LOGGER
  // Use this function to log application-specific errors
  // ===============================================
  
  window.logError = function(error, context = {}) {
    const errorData = {
      message: error.message || String(error),
      stack: error.stack,
      context: context,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
    };

    if (ERROR_CONFIG.logToConsole) {
      console.error('Application error:', errorData);
    }

    if (ERROR_CONFIG.sendToAnalytics) {
      logToAnalytics('application_error', errorData);
    }

    return errorData;
  };

  // ===============================================
  // SAFE FUNCTION WRAPPER
  // Wraps functions to catch errors gracefully
  // USAGE: const safeFunc = safeExecute(myFunction);
  // ===============================================
  
  window.safeExecute = function(fn, fallback = () => {}) {
    return function(...args) {
      try {
        return fn.apply(this, args);
      } catch (error) {
        window.logError(error, {
          function: fn.name || 'anonymous',
          arguments: args,
        });
        return fallback.apply(this, args);
      }
    };
  };

  // ===============================================
  // ANALYTICS INTEGRATION (placeholder)
  // TODO: Implement when analytics service is set up
  // ===============================================
  
  function logToAnalytics(eventType, data) {
    // Google Analytics 4 example:
    if (window.gtag) {
      window.gtag('event', 'exception', {
        description: JSON.stringify(data),
        fatal: false,
      });
    }

    // Sentry example (when implemented):
    // if (window.Sentry) {
    //   window.Sentry.captureException(new Error(data.message), {
    //     extra: data,
    //   });
    // }

    console.log('Analytics event:', eventType, data);
  }

  // ===============================================
  // EXPOSE TOAST FUNCTION GLOBALLY
  // Other modules can show user-friendly messages
  // ===============================================
  
  window.showErrorToast = function(message) {
    showToast(message, 'error');
  };

  window.showInfoToast = function(message) {
    showToast(message, 'info');
  };

  // ===============================================
  // INITIALIZATION LOG
  // ===============================================
  
  if (ERROR_CONFIG.logToConsole) {
    console.log('✅ Error handler initialized');
  }

})();
