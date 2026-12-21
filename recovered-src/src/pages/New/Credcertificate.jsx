import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Form from "../../components/certificate/Form";
import CertificateGenerator from "../../components/certificate/CertificateGenerator";

const Credcertificate = () => {
  const [showForm, setShowForm] = useState(true);
  const [certificateData, setCertificateData] = useState(null);

  // Handle form submission success
  const handleFormSuccess = (formData) => {
    setCertificateData({
      name: formData.name,
      course: formData.course,
      email: formData.email, // Store for reference
    });
    setShowForm(false);
  };

  // Handle going back to form
  const handleBackToForm = () => {
    setShowForm(true);
    setCertificateData(null);
  };

  // Handle certificate download success
  // const handleCertificateSuccess = (fileName) => {
  //   console.log('Certificate downloaded:', fileName);
  //   // Optionally show success message or redirect
  // };

  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          {/* Form Section - Shows by default */}
          {showForm && (
            <Form onSuccess={handleFormSuccess} className="max-w-2xl mx-auto" />
          )}

          {/* Certificate Section - Shows after form submission */}
          {!showForm && certificateData && (
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-mackinac font-medium text-gray-900 mb-2">
                  🎉 Congratulations!
                </h2>
                <p className="font-figtree text-gray-600">
                  Your certificate is ready for download
                </p>
              </div>

              {/* Certificate Generator */}
              <CertificateGenerator
                certificateData={certificateData}
                showPreview={true}
                className="max-w-3xl mx-auto"
              />

              {/* Back to Form Button */}
              <div className="text-center mt-8">
                <button
                  onClick={handleBackToForm}
                  className="text-gray-600 hover:text-gray-800 text-sm underline"
                >
                  ← Back to form
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Credcertificate;
