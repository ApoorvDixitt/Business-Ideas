import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import { trackFormSubmission } from "../../utils/analytics";

const ReachOutToAlumni = ({ isOpen, onClose, selectedAlumni }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedinUrl: "",
    phone: "",
    connectReason: [],
    isOpenToAlternative: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const GOOGLE_SHEETS_URL =
    "https://script.google.com/macros/s/AKfycbxrTzYvdAMDerHxl0TjTyZiFtXwujtTYJZfHYzit6yQNkuJ5ZTULueU_3AcV8h1FrfK/exec";

  // Update the title based on whether an alumni is selected
  const getTitle = () => {
    if (isSubmitted) return "Thank you!";
    if (selectedAlumni && selectedAlumni.name) {
      return `Connect with ${selectedAlumni.name.split(" ")[0]}`;
    }
    return "Connect with Alumni";
  };

  // Update form when selectedAlumni changes
  useEffect(() => {
    if (selectedAlumni && selectedAlumni.name) {
      // You could pre-fill some fields if needed
      setFormData((prevData) => ({
        ...prevData,
        selectedAlumniName: selectedAlumni.name,
        selectedAlumniLinkedIn: selectedAlumni.linkedinUrl || "",
      }));
    }
  }, [selectedAlumni]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      const updatedReasons = [...formData.connectReason];
      if (checked) {
        updatedReasons.push(value);
      } else {
        const index = updatedReasons.indexOf(value);
        if (index > -1) {
          updatedReasons.splice(index, 1);
        }
      }
      setFormData({ ...formData, connectReason: updatedReasons });
    } else if (name === "isOpenToAlternative") {
      setFormData({ ...formData, isOpenToAlternative: value });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Format the connect reasons into a readable string
      const connectReasons = formData.connectReason.join(", ");

      // Create a formatted message for the comment field
      const message = `
Alumni Connection Request:
${selectedAlumni ? `- Selected Alumni: ${selectedAlumni.name}` : ""}
- LinkedIn: ${formData.linkedinUrl}
- Reason for Connection: ${connectReasons || "Not specified"}
- Open to Alternative: ${formData.isOpenToAlternative || "Not specified"}
      `.trim();

      // ====== GOOGLE SHEETS INTEGRATION ======
      // Prepare data to send to Google Sheets
      const sheetsData = {
        name: formData.name,
        email: formData.email,
        linkedinUrl: formData.linkedinUrl,
        phone: formData.phone,
        connectReason: formData.connectReason,
        isOpenToAlternative: formData.isOpenToAlternative,
        selectedAlumniName: selectedAlumni ? selectedAlumni.name : "",
        timestamp: new Date().toISOString(),
      };

      const sheetsResponse = await fetch(GOOGLE_SHEETS_URL, {
        method: "POST",
        body: JSON.stringify(sheetsData),
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
      });

      console.log("Google Sheets submission attempted");

      const apiData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        comment: message,

        requestType: "alumni_connection",
      };

      const webhookUrl = "https://api.growthschool.io/outskill-leads";
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiData),
      });

      const slackAlertUrl =
        "https://api.growthschool.io/outskill-leads/slack-alert-lead";
      const slackMessage = `
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
LinkedIn: ${formData.linkedinUrl}
Selected Alumni: ${selectedAlumni ? selectedAlumni.name : "Not specified"}
Reason for Connection: ${connectReasons || "Not specified"}
Open to Alternative: ${formData.isOpenToAlternative || "Not specified"}`;

      const slackResponse = await fetch(slackAlertUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: slackMessage,
        }),
      });

      if (slackResponse.ok) {
        console.log("Slack notification sent successfully");
      } else {
        console.warn(
          "Failed to send Slack notification:",
          slackResponse.status
        );
      }

      if (response.ok) {
        // Track via analytics util
        trackFormSubmission("alumni_connection_request", {
          full_name: formData.name,
          email: formData.email,
          linkedin_url: formData.linkedinUrl,
          phone: formData.phone,
          connect_reason: formData.connectReason,
          is_open_to_alternative: formData.isOpenToAlternative,
          selected_alumni: selectedAlumni ? selectedAlumni.name : null,
          page: window.location.pathname,
          timestamp: new Date().toISOString(),
        });

        // Show success message
        setIsSubmitted(true);
      } else {
        console.warn("API responded with an error:", response.status);
        // Still show success to user for better UX
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(
        "There was an error submitting your form. Please try again."
      );
      // Still show success to user but log the error
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form when closing
  const handleClose = () => {
    // Wait a bit before resetting the form state to avoid visual glitches
    setTimeout(() => {
      setIsSubmitted(false);
      setSubmitError(null);
      setFormData({
        name: "",
        email: "",
        linkedinUrl: "",
        phone: "",
        connectReason: [],
        isOpenToAlternative: null,
      });
    }, 300);

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white w-[90%] max-w-md shadow-lg relative rounded-xl max-h-[90vh] overflow-y-auto ">
        <div className="sticky top-0 z-10 bg-white p-6 pb-4 border-b border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <h2 className="text-[32px] text-[#041B01] font-serif leading-tight">
              {getTitle()}
            </h2>
            <button
              onClick={handleClose}
              className="text-black text-2xl font-thin hover:text-gray-700"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6 pt-4">
          {submitError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 mb-4 rounded">
              {submitError}
            </div>
          )}

          {isSubmitted ? (
            <div className="text-center">
              <p className="text-[#041B01] text-xl leading-normal mb-8">
                We&apos;ve received your request. Our team will reach out to
                connect you with
                {selectedAlumni ? ` ${selectedAlumni.name}` : " an alumni"}
                within 24 hours.
              </p>
              <button
                onClick={handleClose}
                className="w-full bg-[#041B01] text-white py-4 hover:bg-[#052b01] transition text-center text-base"
              >
                Close
              </button>
            </div>
          ) : (
            <form id="alumni-connect-form" onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-[#041B01] text-base font-medium mb-2">
                  Full Name<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full p-4 border rounded-md border-gray-300 text-gray-500 focus:outline-none"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-[#041B01] text-base font-medium mb-2">
                  LinkedIn Profile URL<span className="text-red-500">*</span>
                </label>
                <input
                  type="url"
                  name="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full p-4 rounded-md border border-gray-300 text-gray-500 focus:outline-none"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-[#041B01] text-base font-medium mb-2">
                  Email<span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane@example.com"
                  className="w-full p-4 border rounded-md border-gray-300 text-gray-500 focus:outline-none"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-[#041B01] text-base font-medium mb-2">
                  Phone number<span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXXXXXXX"
                  className="w-full p-4 border rounded-md border-gray-300 text-gray-500 focus:outline:none"
                  required
                />
              </div>

              <div className="mb-6">
                <label className="block text-[#041B01] text-base font-medium mb-4">
                  Reason for connecting<span className="text-red-500">*</span>
                </label>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        id="advice"
                        name="connectReason"
                        value="Want to hire as a Consulant"
                        onChange={handleChange}
                        className="h-5 w-5 border border-gray-300 rounded-none"
                      />
                    </div>
                    <label
                      htmlFor="advice"
                      className="ml-3 text-base text-[#041B01]"
                    >
                      Want to hire as a Consulant
                    </label>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        id="project"
                        name="connectReason"
                        value="Want to hire as a person full time"
                        onChange={handleChange}
                        className="h-5 w-5 border border-gray-300 rounded-none"
                      />
                    </div>
                    <label
                      htmlFor="project"
                      className="ml-3 text-base text-[#041B01]"
                    >
                      Want to hire as a person full time
                    </label>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-0.5">
                      <input
                        type="checkbox"
                        id="freelance"
                        name="connectReason"
                        value="Want to get a review/ reference check before joining Outskill Program"
                        onChange={handleChange}
                        className="h-5 w-5 border border-gray-300 rounded-none"
                      />
                    </div>
                    <label
                      htmlFor="freelance"
                      className="ml-3 text-base text-[#041B01]"
                    >
                      Want to get a review/ reference check before joining
                      Outskill Program
                    </label>
                  </div>
                </div>
              </div>

              <div className="mb-10">
                <label className="block text-[#041B01] text-base font-medium mb-4">
                  Would you be open to connecting with someone else if this alum
                  is not available for a call?
                  <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="yes"
                      name="isOpenToAlternative"
                      value="Yes"
                      onChange={handleChange}
                      className="mr-2 h-5 w-5"
                      required
                    />
                    <label htmlFor="yes" className="text-[#041B01]">
                      Yes
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="radio"
                      id="no"
                      name="isOpenToAlternative"
                      value="No"
                      onChange={handleChange}
                      className="mr-2 h-5 w-5"
                    />
                    <label htmlFor="no" className="text-[#041B01]">
                      No
                    </label>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {!isSubmitted && (
          <div className="sticky bottom-0 z-10 bg-white p-6 pt-4 border-t border-gray-200 shadow-sm">
            <button
              type="submit"
              form="alumni-connect-form"
              className="w-full bg-[#B8EF43] text-black py-4 rounded-md transition text-center text-base"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

ReachOutToAlumni.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  selectedAlumni: PropTypes.shape({
    name: PropTypes.string,
    title: PropTypes.string,
    company: PropTypes.string,
    linkedinUrl: PropTypes.string,
  }),
};

export default ReachOutToAlumni;
