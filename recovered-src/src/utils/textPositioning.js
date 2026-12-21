/**
 * Text positioning utilities for certificate generation
 */

/**
 * Default certificate dimensions and positioning
 */
export const CERTIFICATE_CONFIG = {
  // Base image dimensions (adjust based on your actual image)
  baseWidth: 1200,
  baseHeight: 849, // Calculated from typical certificate aspect ratio
  
  // Text positioning (as percentages of image dimensions)
  namePosition: {
    top: 36, // Higher up to avoid overlap with course text
    left: 9, // Much more to the left like Image 2
  },
  
  // Font configurations for different screen sizes
  fonts: {
    mobile: {
      nameSize: 20,
      fontFamily: 'Figtree, sans-serif',
      fontWeight: '600',
      lineHeight: 1.2,
    },
    tablet: {
      nameSize: 20,
      fontFamily: 'Figtree, sans-serif',
      fontWeight: '600',
      lineHeight: 1.2,
    },
    desktop: {
      nameSize: 24,
      fontFamily: 'Figtree, sans-serif',
      fontWeight: '600',
      lineHeight: 1.2,
    },
    print: {
      nameSize: 72, // Larger for PDF generation
      fontFamily: 'Figtree, sans-serif',
      fontWeight: '600',
      lineHeight: 1.2,
    }
  }
};

/**
 * Calculate responsive text position based on container size
 * @param {number} containerWidth - Current container width
 * @param {number} containerHeight - Current container height
 * @param {Object} position - Position configuration (top, left as percentages)
 * @returns {Object} Calculated position in pixels
 */
export const calculateTextPosition = (containerWidth, containerHeight, position = CERTIFICATE_CONFIG.namePosition) => {
  return {
    top: (position.top / 100) * containerHeight,
    left: position.left, // Keep as percentage for CSS
  };
};

/**
 * Get appropriate font size based on container width
 * @param {number} containerWidth - Current container width
 * @returns {Object} Font configuration
 */
export const getResponsiveFontConfig = (containerWidth) => {
  if (containerWidth <= 480) {
    return CERTIFICATE_CONFIG.fonts.mobile;
  } else if (containerWidth <= 768) {
    return CERTIFICATE_CONFIG.fonts.tablet;
  } else if (containerWidth <= 1200) {
    return CERTIFICATE_CONFIG.fonts.desktop;
  } else {
    return CERTIFICATE_CONFIG.fonts.print;
  }
};

/**
 * Calculate font size based on container width and text length
 * @param {number} containerWidth - Container width
 * @param {string} text - Text to be displayed
 * @param {number} maxWidth - Maximum width percentage for text (default 80%)
 * @returns {number} Calculated font size
 */
export const calculateOptimalFontSize = (containerWidth, text, maxWidth = 0.6) => {
  const baseConfig = getResponsiveFontConfig(containerWidth);
  const availableWidth = containerWidth * maxWidth;
  
  // Estimate character width (rough approximation)
  const avgCharWidth = baseConfig.nameSize * 0.6; // Approximate ratio for Figtree
  const textWidth = text.length * avgCharWidth;
  
  if (textWidth > availableWidth) {
    // Scale down font size to fit
    const scaleFactor = availableWidth / textWidth;
    return Math.max(baseConfig.nameSize * scaleFactor, 16); // Minimum 16px
  }
  
  return baseConfig.nameSize;
};

/**
 * Generate CSS styles for text overlay
 * @param {number} containerWidth - Container width
 * @param {number} containerHeight - Container height
 * @param {string} text - Text to display
 * @param {Object} customConfig - Custom positioning/styling config
 * @returns {Object} CSS style object
 */
export const generateTextStyles = (
  containerWidth, 
  containerHeight, 
  text, 
  customConfig = {}
) => {
  const position = calculateTextPosition(containerWidth, containerHeight, customConfig.position);
  const fontSize = customConfig.fontSize || calculateOptimalFontSize(containerWidth, text);
  const fontConfig = getResponsiveFontConfig(containerWidth);
  
  return {
    position: 'absolute',
    top: `${position.top}px`,
    left: `${position.left}%`, // Use percentage for left positioning
    transform: 'none', // No centering transform for left alignment
    fontSize: `${fontSize}px`,
    fontFamily: customConfig.fontFamily || fontConfig.fontFamily,
    fontWeight: customConfig.fontWeight || fontConfig.fontWeight,
    lineHeight: customConfig.lineHeight || fontConfig.lineHeight,
    color: customConfig.color || '#ffffff', // WHITE TEXT by default
    textAlign: 'left', // Left align like Image 2
    width: `${customConfig.maxWidth || 60}%`, // Reduced width for left positioning
    zIndex: 10,
    // Ensure text is crisp
    textRendering: 'geometricPrecision',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  };
};

/**
 * Calculate container dimensions while maintaining aspect ratio
 * @param {number} maxWidth - Maximum allowed width
 * @param {number} maxHeight - Maximum allowed height
 * @param {number} imageAspectRatio - Original image aspect ratio (width/height)
 * @returns {Object} Calculated dimensions
 */
export const calculateContainerDimensions = (maxWidth, maxHeight, imageAspectRatio) => {
  const aspectRatio = imageAspectRatio || (CERTIFICATE_CONFIG.baseWidth / CERTIFICATE_CONFIG.baseHeight);
  
  let width = maxWidth;
  let height = width / aspectRatio;
  
  // If height exceeds max height, recalculate based on height
  if (height > maxHeight) {
    height = maxHeight;
    width = height * aspectRatio;
  }
  
  return {
    width: Math.floor(width),
    height: Math.floor(height),
    aspectRatio
  };
};

/**
 * Get positioning for multiple text elements (if needed for future expansion)
 * @param {Array} textElements - Array of text element configs
 * @param {number} containerWidth 
 * @param {number} containerHeight 
 * @returns {Array} Array of positioned text elements
 */
export const positionMultipleTextElements = (textElements, containerWidth, containerHeight) => {
  return textElements.map(element => {
    const position = calculateTextPosition(
      containerWidth, 
      containerHeight, 
      element.position || CERTIFICATE_CONFIG.namePosition
    );
    
    return {
      ...element,
      styles: generateTextStyles(
        containerWidth,
        containerHeight,
        element.text,
        element.config
      ),
      calculatedPosition: position
    };
  });
};

/**
 * Validate text positioning configuration
 * @param {Object} config - Positioning configuration
 * @returns {Object} Validation result
 */
export const validatePositionConfig = (config) => {
  const errors = [];
  
  if (config.position) {
    if (config.position.top < 0 || config.position.top > 100) {
      errors.push('Top position must be between 0 and 100 (percentage)');
    }
    if (config.position.left < 0 || config.position.left > 100) {
      errors.push('Left position must be between 0 and 100 (percentage)');
    }
  }
  
  if (config.fontSize && config.fontSize < 8) {
    errors.push('Font size must be at least 8px');
  }
  
  if (config.maxWidth && (config.maxWidth <= 0 || config.maxWidth > 100)) {
    errors.push('Max width must be between 0 and 100 (percentage)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Helper to convert percentage-based positioning to CSS
 * @param {Object} position - Position with top/left percentages
 * @returns {Object} CSS position object
 */
export const percentageToCSS = (position) => {
  return {
    top: `${position.top}%`,
    left: `${position.left}%`,
  };
};

/**
 * Debug helper to visualize text boundaries (for development)
 * @param {HTMLElement} element - Text element
 * @param {boolean} show - Whether to show debug boundaries
 */
export const debugTextBoundaries = (element, show = true) => {
  if (!element) return;
  
  if (show) {
    element.style.border = '2px dashed red';
    element.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
  } else {
    element.style.border = 'none';
    element.style.backgroundColor = 'transparent';
  }
};