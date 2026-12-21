import { useState, useContext } from "react";
import PropTypes from "prop-types";
import DownloadPopup from "../../DownloadPopup";
import AiEngineerPopup from "../../AiEngineerPopup";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";

const Agent = ({
  buttonType = "download",
  headerDescription,
  functions = [],
  ctaSubtitle = "To know more about other Functions",
  downloadLink,
  showCtaSection = true,
}) => {
  let currency = "INR";
  try {
    const currencyContext = useContext(CurrencyContext);
    if (currencyContext?.currency) {
      currency = currencyContext.currency;
    }
  } catch {}

  const pricingData = {
    INR: { price: "₹5k" },
    USD: { price: "$495" },
  };

  const { price } = pricingData[currency] || { price: "₹5k" };

  const [isDownloadPopupOpen, setIsDownloadPopupOpen] = useState(false);
  const [isAiEngineerPopupOpen, setIsAiEngineerPopupOpen] = useState(false);

  const openDownloadPopup = (e) => {
    trackCTAClick(e, "download_brochure", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
    setIsDownloadPopupOpen(true);
  };

  const openFellowshipPopup = (e) => {
    trackCTAClick(e, "apply_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
    setIsAiEngineerPopupOpen(true);
  };

  return (
    <div
      className="w-full bg-white text-black font-fira-sans"
      style={{
        borderTop: "1px solid rgba(0,0,0,0.2)",
        borderBottom: "1px solid rgba(0,0,0,0.2)",
      }}
    >
      {/* OUTER FRAME — MATCHES CURRICULUM */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(0,0,0,0.2)",
          borderRight: "1px solid rgba(0,0,0,0.2)",
        }}
      >
        {/* ================= HEADER ================= */}
        <div
          className="pt-16 pb-10 px-4 md:px-0 md:pl-[60px]"
          style={{
            borderBottom: "1px solid rgba(0,0,0,0.2)",
          }}
        >
          <p className="text-sm uppercase tracking-wide mb-3">
            AI Beyond Automation
          </p>

          <h2 className="text-[32px] md:text-[42px] font-medium leading-tight mb-4">
            What are ‘Agentic Workflows?’
          </h2>

          <p className="text-black/60 text-base md:text-lg max-w-3xl">
            {headerDescription}
          </p>
        </div>

        {/* ================= FUNCTIONS ================= */}
        {functions.map((func, index) => (
          <div
            key={index}
            className="py-14 px-4 md:px-0 md:pl-[60px]"
            style={{
              borderBottom: "1px solid rgba(0,0,0,0.2)",
            }}
          >
            {/* Heading Row */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-12 pr-0 md:pr-[60px]">
              <h3 className="text-[24px] md:text-[28px] font-medium">
                {func.title}
              </h3>

              <p className="text-black/60 md:max-w-[400px] text-base">
                {func.description}
              </p>
            </div>

            {/* Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pr-0 md:pr-[60px]">
              {/* OLD WAY */}
              <div className="relative border border-black/20 rounded-[2px] overflow-hidden bg-black">
                <img
                  src={func.oldWayImage}
                  alt="Old Way"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-6 rounded-[2px] ">
                  <p className="text-white text-base font-medium mb-2">
                    Old Way
                  </p>
                  <p className="text-white/80 text-sm">
                    {func.oldWayDescription}
                  </p>
                </div>
              </div>

              {/* AGENTIC WORKFLOW */}
              <div className="relative border border-black/20 rounded-[2px] overflow-hidden bg-black">
                <img
                  src={func.agenticImage}
                  alt="Agentic Workflow"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-6 rounded-[2px]">
                  <p className="text-white text-base font-medium mb-2">
                    Agentic Workflow
                  </p>
                  <p className="text-white/80 text-sm">
                    {func.agenticDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ================= CTA ================= */}
        {showCtaSection && (
          <div className="text-center py-20 px-4 md:px-0">
            <p className="text-lg mb-6">{ctaSubtitle}</p>

            {buttonType === "download" ? (
              downloadLink ? (
                <a
                  href={downloadLink}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-black/40 rounded-[2px] hover:bg-black/5 transition-colors"
                >
                  Download Brochure
                </a>
              ) : (
                <button
                  onClick={openDownloadPopup}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-black/40 rounded-[2px] hover:bg-black/5 transition-colors"
                >
                  Download Brochure
                </button>
              )
            ) : (
              <button
                onClick={openFellowshipPopup}
                className="inline-flex items-center gap-2 px-6 py-3 border border-black/40 rounded-[2px] hover:bg-black/5 transition-colors"
              >
                Apply Now ({price} Booking Fee)
              </button>
            )}
          </div>
        )}
      </div>

      {/* ================= POPUPS ================= */}
      {buttonType === "download" && !downloadLink && (
        <DownloadPopup
          isOpen={isDownloadPopupOpen}
          onClose={() => setIsDownloadPopupOpen(false)}
        />
      )}

      {buttonType !== "download" && (
        <AiEngineerPopup
          isOpen={isAiEngineerPopupOpen}
          onClose={() => setIsAiEngineerPopupOpen(false)}
        />
      )}
    </div>
  );
};

Agent.propTypes = {
  buttonType: PropTypes.oneOf(["download", "apply"]),
  headerDescription: PropTypes.string.isRequired,
  ctaSubtitle: PropTypes.string,
  downloadLink: PropTypes.string,
  showCtaSection: PropTypes.bool,
  functions: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      oldWayImage: PropTypes.string.isRequired,
      oldWayDescription: PropTypes.string.isRequired,
      agenticImage: PropTypes.string.isRequired,
      agenticDescription: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default Agent;
