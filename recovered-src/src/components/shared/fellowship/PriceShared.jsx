import { AiOutlineCheck } from "react-icons/ai";
import { useState, useContext } from "react";
import PropTypes from "prop-types";
import FellowshipPopup from "../../generalist/GenPopup";
import AiEngineerPopup from "../../AiEngineerPopup";
import { CurrencyContext } from "../../../context/CurrencyContext";
import { trackCTAClick } from "../../../utils/analytics";
import { getISTTime } from "../../../utils/time";
import { appendUTMParams } from "../../../context/UTM";

const Price = ({
  features,
  scholarshipCards,
  popupType = "fellowship",
  pricingData = {
    INR: { price: "₹3,50,000", strikePrice: "₹6,00,000" },
    USD: { price: "$9995" },
  },
  applyLink,
}) => {
  const useApplyLink = Boolean(applyLink);
  let currency = "INR";
  try {
    const currencyContext = useContext(CurrencyContext);
    if (currencyContext && currencyContext.currency) {
      currency = currencyContext.currency;
    }
  } catch {
    // CurrencyContext might not be available, use default
  }

  const { price, strikePrice } = pricingData[currency] || {
    price: "₹3,50,000",
  };

  const [isFellowshipPopupOpen, setIsFellowshipPopupOpen] = useState(false);
  const [isAiEngineerPopupOpen, setIsAiEngineerPopupOpen] = useState(false);

  const openFellowshipPopup = (e) => {
    trackCTAClick(e, "apply_now", {
      page: window.location.pathname,
      timestamp: getISTTime(),
    });
    if (popupType === "fellowship") {
      setIsFellowshipPopupOpen(true);
    } else {
      setIsAiEngineerPopupOpen(true);
    }
  };

  const closeFellowshipPopup = () => setIsFellowshipPopupOpen(false);
  const closeAiEngineerPopup = () => setIsAiEngineerPopupOpen(false);

  return (
    <div className="w-full bg-[#121212] text-white pt-10 pb-6 md:pt-16 md:pb-8">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Pricing Section */}
        <div className="mb-24">
          {/* Header */}
          <div className="mb-8">
            <p className="text-sm font-medium uppercase tracking-wide text-white">
              Expert-Led Learning
            </p>
            <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac">
              Pricing
            </h2>
          </div>

          {/* Pricing Box */}
          <div
            className="flex flex-col md:flex-row rounded-xl justify-center items-center md:items-stretch p-4 md:p-8 border border-white/40"
            style={{
              backgroundImage:
                "url('https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/genpbg.webp')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Price Section */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:items-center text-left md:text-center border-b md:border-b-0 md:border-r border-[#FFFFFF66] pb-8 md:pb-0 md:pr-8">
              <p className="text-[32px] font-medium font-mackinac text-white mb-1">
                {price}
              </p>
              {strikePrice && (
                <p className="text-[38px] text-white/60 font-mackinac line-through mb-3">
                  {strikePrice}
                </p>
              )}
              <p className="text-sm text-white mb-4 font-figtree font-normal">
                For 6 Months Program
              </p>
              {useApplyLink ? (
                <a
                  href={appendUTMParams(applyLink)}
                  className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base inline-flex items-center justify-center text-center"
                >
                  Apply Now
                </a>
              ) : (
                <button
                  onClick={openFellowshipPopup}
                  className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[213px] rounded-lg transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base"
                >
                  <span className="w-full text-center">Apply Now</span>
                </button>
              )}
            </div>

            {/* Features Section */}
            <div className="w-full md:w-1/2 flex flex-col justify-center md:pl-8 mt-6 md:mt-0">              <h4 className="text-base md:text-xl font-figtree font-medium text-white mb-4">
            Flexible Payment Options
            </h4>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center font-figtree font-normal text-sm md:text-base"
                  >
                    <AiOutlineCheck className="text-white mr-2" /> {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Scholarships Section */}
        <div className="mb-14">
          {/* Header */}
          <div className="mb-8">
            <p className="text-sm md:text-base font-medium font-figtree uppercase tracking-wide text-white mb-2">
              Accessible Learning
            </p>
            <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac mb-3">
              Eligibility-Based Scholarships
            </h2>
            <p className="text-gray-400 text-sm md:text-xl font-figtree font-normal">
              Making learning accessible for everyone, these scholarships
              recognize talent, need, and excellence across diverse backgrounds.
            </p>
          </div>

          {/* Scholarships Cards - 3 in first row, 2 centered in second row (same as Application section) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarshipCards.slice(0, 3).map((card, index) => (
              <div
                key={index}
                className="bg-[#121212] p-6 border border-[#ffffff]/40 rounded-xl flex flex-col items-start gap-6"
              >
                <div
                  className="w-10 h-10 bg-[#B8EF43]"
                  style={{
                    mask: `url(${card.icon}) no-repeat center`,
                    maskSize: "contain",
                    WebkitMask: `url(${card.webkitMask || card.icon
                      }) no-repeat center`,
                    WebkitMaskSize: "contain",
                  }}
                />
                <div>
                  <h3 className="text-base md:text-lg font-medium font-mackinac mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[13px] md:text-base font-normal text-gray-400 font-figtree">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-2/3">
              {scholarshipCards.slice(3).map((card, index) => (
                <div
                  key={index + 3}
                  className="bg-[#121212] p-6 border border-[#ffffff]/40 rounded-xl flex flex-col items-start gap-6"
                >
                  <div
                    className="w-10 h-10 bg-[#B8EF43]"
                    style={{
                      mask: `url(${card.icon}) no-repeat center`,
                      maskSize: "contain",
                      WebkitMask: `url(${card.webkitMask || card.icon
                        }) no-repeat center`,
                      WebkitMaskSize: "contain",
                    }}
                  />
                  <div>
                    <h3 className="text-base md:text-lg font-medium font-mackinac mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[13px] md:text-base font-normal text-gray-400 font-figtree">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {!useApplyLink &&
        (popupType === "fellowship" ? (
          <FellowshipPopup
            isOpen={isFellowshipPopupOpen}
            onClose={closeFellowshipPopup}
          />
        ) : (
          <AiEngineerPopup
            isOpen={isAiEngineerPopupOpen}
            onClose={closeAiEngineerPopup}
          />
        ))}
    </div>
  );
};

Price.propTypes = {
  features: PropTypes.arrayOf(PropTypes.string).isRequired,
  scholarshipCards: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    })
  ).isRequired,
  popupType: PropTypes.oneOf(["fellowship", "engineer"]),
  applyLink: PropTypes.string,
  pricingData: PropTypes.shape({
    INR: PropTypes.shape({
      price: PropTypes.string.isRequired,
      strikePrice: PropTypes.string,
    }),
    USD: PropTypes.shape({ price: PropTypes.string.isRequired }),
  }),
};

export default Price;
