import { useState, useRef, useCallback } from "react";
import PropTypes from "prop-types";
import CertificateDisplay from "./CertificateDisplay";
import {
  generateCertificatePDF,
  validateCertificateData,
  formatCertificateName,
} from "../../utils/certificateUtils";

const CertificateGenerator = ({
  certificateData,
  onGenerateStart,
  onGenerateSuccess,
  onGenerateError,
  showPreview = true,
  autoGenerate = false,
  className = "",
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);
  const certificateRef = useRef(null);

  // Format and validate certificate data
  const processedData = {
    ...certificateData,
    name: formatCertificateName(certificateData.name),
  };

  const validation = validateCertificateData(processedData);

  // Handle PDF generation
  const generatePDF = useCallback(async () => {
    if (!validation.isValid) {
      setGenerationStatus("error");
      setStatusMessage(validation.errors.join(", "));
      if (onGenerateError) onGenerateError(validation.errors);
      return;
    }

    if (!certificateRef.current) {
      setGenerationStatus("error");
      setStatusMessage("Certificate not ready for generation");
      if (onGenerateError) onGenerateError(["Certificate element not found"]);
      return;
    }

    setIsGenerating(true);
    setGenerationStatus(null);
    setStatusMessage("");

    if (onGenerateStart) onGenerateStart();

    try {
      const fileName = `${processedData.name.replace(
        /\s+/g,
        "_"
      )}_Certificate.pdf`;

      setStatusMessage("Preparing certificate...");

      const result = await generateCertificatePDF(
        certificateRef.current,
        fileName,
        {
          scale: 2, // Good quality but faster generation
          useCORS: false, // Disable CORS
          allowTaint: true, // Allow cross-origin images
        }
      );

      if (result.success) {
        setGenerationStatus("success");
        setStatusMessage("Certificate downloaded successfully!");
        if (onGenerateSuccess) onGenerateSuccess(fileName);

        // Clear status message after 3 seconds
        setTimeout(() => {
          setGenerationStatus(null);
          setStatusMessage("");
        }, 3000);
      } else {
        throw new Error(result.error || "PDF generation failed");
      }
    } catch (error) {
      setGenerationStatus("error");
      setStatusMessage("Failed to generate certificate. Please try again.");
      if (onGenerateError) onGenerateError([error.message]);
    } finally {
      setIsGenerating(false);
    }
  }, [
    processedData,
    validation,
    onGenerateStart,
    onGenerateSuccess,
    onGenerateError,
  ]);

  // Handle image load
  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
    if (autoGenerate && validation.isValid) {
      // Small delay to ensure DOM is ready
      setTimeout(generatePDF, 500);
    }
  }, [autoGenerate, validation.isValid, generatePDF]);

  return (
    <div className={`certificate-generator ${className}`}>
      {/* Certificate Display */}
      <div
        ref={certificateRef}
        className="certificate-display-wrapper"
        style={{
          // Ensure consistent sizing for PDF generation
          maxWidth: "800px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        <CertificateDisplay
          name={processedData.name}
          course={processedData.course}
          baseImageUrl={processedData.baseImageUrl}
          onImageLoad={handleImageLoad}
          maxWidth={800}
        />
      </div>

      {/* Control Panel */}
      {showPreview && (
        <div className="certificate-controls mt-6 text-center">
          {/* Validation Errors */}
          {!validation.isValid && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-center">
                <span className="text-red-500 mr-2">⚠️</span>
                <div className="text-center">
                  <p className="text-red-700 font-medium">
                    Please fix the following issues:
                  </p>
                  <ul className="text-red-600 text-sm mt-1">
                    {validation.errors.map((error, index) => (
                      <li key={index}>• {error}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Generation Status */}
          {(generationStatus || statusMessage) && (
            <div
              className={`rounded-lg p-4 mb-4 ${
                generationStatus === "success"
                  ? "bg-green-50 border border-green-200"
                  : generationStatus === "error"
                  ? "bg-red-50 border border-red-200"
                  : "bg-blue-50 border border-blue-200"
              }`}
            >
              <div className="flex items-center justify-center">
                {generationStatus === "success" && (
                  <span className="text-green-500 mr-2">✅</span>
                )}
                {generationStatus === "error" && (
                  <span className="text-red-500 mr-2">❌</span>
                )}
                {!generationStatus && (
                  <span className="text-blue-500 mr-2">ℹ️</span>
                )}
                <p
                  className={`font-medium ${
                    generationStatus === "success"
                      ? "text-green-700"
                      : generationStatus === "error"
                      ? "text-red-700"
                      : "text-blue-700"
                  }`}
                >
                  {statusMessage}
                </p>
              </div>
            </div>
          )}

          {/* Download Button */}
          <button
            onClick={generatePDF}
            disabled={isGenerating || !imageLoaded || !validation.isValid}
            className={`
              px-8 py-3 rounded-lg font-medium font-figtree transition-all duration-200 text-lg
              ${
                isGenerating || !imageLoaded || !validation.isValid
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-[#041B01] text-white hover:bg-[#034a00] shadow-lg hover:shadow-xl"
              }
            `}
          >
            {isGenerating ? (
              <div className="flex font-figtree items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating PDF...
              </div>
            ) : !imageLoaded ? (
              "Loading Certificate..."
            ) : (
              "📥 Download Certificate PDF"
            )}
          </button>

          {/* Help Text */}
          <p className="text-gray-600 text-sm mt-3">
            {!imageLoaded
              ? "Please wait for the certificate to load completely."
              : !validation.isValid
              ? "Please provide valid information to generate your certificate."
              : "Click the button above to download your certificate as a PDF file."}
          </p>
        </div>
      )}
    </div>
  );
};

CertificateGenerator.propTypes = {
  certificateData: PropTypes.shape({
    name: PropTypes.string.isRequired,
    course: PropTypes.string,
    baseImageUrl: PropTypes.string,
  }).isRequired,
  onGenerateStart: PropTypes.func,
  onGenerateSuccess: PropTypes.func,
  onGenerateError: PropTypes.func,
  showPreview: PropTypes.bool,
  autoGenerate: PropTypes.bool,
  className: PropTypes.string,
};

export default CertificateGenerator;
