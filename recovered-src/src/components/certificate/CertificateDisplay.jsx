import { useState } from "react";
import PropTypes from "prop-types";
import { generateTextStyles } from "../../utils/textPositioning";

const CertificateDisplay = ({
  name,
  baseImageUrl = "/Outskill-Certificate.webp", // default image
  className = "",
  onImageLoad,
  maxWidth = 800,
  maxHeight = 600,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [containerDimensions, setContainerDimensions] = useState({
    width: maxWidth,
    height: maxHeight,
  });

  // Get the appropriate image URL based on current path
  const getImageUrl = () => {
    const currentPath = window.location.pathname;
    const currentUrl = window.location.href;

    // Check for moneycontrol certificate
    if (
      currentPath.includes("moneycontrol-certificate") ||
      currentUrl.includes("mastermind-moneycontrol")
    ) {
      return "/moneycontrolcertificate.webp";
    }

    if (currentPath.includes("cred-certificate")) {
      return "credos.webp";
    }

    if (currentPath.includes("certificate-eng")) {
      return "/engn.webp";
    }

    return baseImageUrl;
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    if (onImageLoad) onImageLoad();

    if (maxWidth && maxHeight) {
      setContainerDimensions({ width: maxWidth, height: maxHeight });
    }
  };

  // Check if it's a moneycontrol certificate
  const isMoneyControlCertificate = () => {
    const currentPath = window.location.pathname;
    const currentUrl = window.location.href;
    return (
      currentPath.includes("moneycontrol-certificate") ||
      currentUrl.includes("mastermind-moneycontrol")
    );
  };

  // Generate text styles for positioning the name
  const baseStyles = generateTextStyles(
    containerDimensions.width,
    containerDimensions.height,
    name || "[Your Name]",
    {
      fontFamily: "Figtree, sans-serif",
      fontWeight: "600",
      color: "#ffffff",
    }
  );

  // Override styles for moneycontrol certificate to center-align and move down
  const nameStyles = isMoneyControlCertificate()
    ? {
        ...baseStyles,
        left: "50%",
        transform: "translateX(-50%)",
        textAlign: "center",
        width: "80%", // Wider width for centered text
        top: `${parseFloat(baseStyles.top) + 20}px`, // Move down by 30px
      }
    : baseStyles;

  const finalImageUrl = getImageUrl();

  return (
    <div
      className={`certificate-container relative inline-block ${className}`}
      style={{
        maxWidth: `${maxWidth}px`,
        width: "100%",
        margin: "0 auto",
      }}
    >
      {/* Certificate Base Image */}
      <img
        src={finalImageUrl}
        alt="Certificate Template"
        className="w-full h-auto object-contain"
        onLoad={handleImageLoad}
        style={{
          display: "block",
          width: "100%",
          height: "auto",
        }}
      />

      {/* Name Overlay */}
      {imageLoaded && name && (
        <div
          className="certificate-name absolute select-none"
          style={nameStyles}
        >
          {name}
        </div>
      )}

      {/* Loading State */}
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <div className="animate-spin font-figtree rounded-full h-8 w-8 border-b-2 border-gray-500 mx-auto mb-2"></div>
            <p className="text-sm">Loading certificate...</p>
          </div>
        </div>
      )}
    </div>
  );
};

CertificateDisplay.propTypes = {
  name: PropTypes.string.isRequired,
  course: PropTypes.string,
  baseImageUrl: PropTypes.string,
  className: PropTypes.string,
  onImageLoad: PropTypes.func,
  maxWidth: PropTypes.number,
  maxHeight: PropTypes.number,
};

export default CertificateDisplay;
