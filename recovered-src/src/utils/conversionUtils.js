// conversionUtils.js
export const trackConversion = (url) => {
    // Access gtag from the window object
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      const callback = function () {
        if (typeof(url) !== 'undefined') {
          window.location = url;
        }
      };
      
      window.gtag('event', 'conversion', {
        'send_to': 'AW-989468600/xvqMCIT2rqUaELiv6NcD',
        'event_callback': callback
      });
    } else {
      console.log('Google gtag not available for conversion tracking');
    }
    
    return false;
  };