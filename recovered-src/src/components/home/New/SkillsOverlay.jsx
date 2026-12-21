import PropTypes from "prop-types";

const SkillsOverlay = ({ isOpen, onClose, content }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center font-fira-sans">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Overlay Content */}
      <div
        className="relative z-10 w-[90%] max-w-[1013px] max-h-[80vh] md:max-h-[780px] overflow-y-auto"
        style={{
          backgroundColor: "#141516",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: "2px",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-[5px] bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 5L5 15M5 5L15 15"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Content Wrapper - only render when content is provided */}
        {content && (
          <div className="p-4 md:p-8">
            {/* Top Section - Text and Points */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-6 md:mb-8">
              {/* Left Side - Heading and Subheading (45%) */}
              <div className="md:w-[45%]">
                <h2 className="text-white text-[20px] md:text-[28px] font-normal mb-3 md:mb-4 leading-tight">
                  {content.heading}
                </h2>
                <p className="text-white/50 text-sm md:text-lg">
                  {content.subheading}
                </p>
              </div>

              {/* Right Side - Points with Ticks (55%) */}
              <div className="md:w-[55%]">
                <ul className="space-y-2">
                  {content.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-2 md:gap-3">
                      <img
                        src="/home/gtick.png"
                        alt=""
                        width="14"
                        height="11"
                        className="w-3 md:w-4 h-auto mt-1 flex-shrink-0"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-white/50 text-sm md:text-base leading-snug">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Section - Images (per-content layout and sources) */}
            {content.imageLayout === "two" && content.images?.length >= 2 ? (
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="flex-1">
                  <img
                    src={content.images[0]}
                    alt=""
                    className="w-full h-[400px] md:h-[520px] object-cover rounded-lg"
                    style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
                  />
                </div>
                <div className="flex-1">
                  <img
                    src={content.images[1]}
                    alt=""
                    className="w-full h-[400px] md:h-[520px] object-cover rounded-lg"
                    style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <div className="md:w-[415px]">
                  <img
                    src={content.images?.[0] || "/home/hc1.webp"}
                    alt=""
                    className="w-full h-[400px] md:h-[525px] object-cover rounded-[2px]"
                    style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
                  />
                </div>
                <div className="md:w-[502px] flex flex-col gap-4 md:gap-6">
                  <div>
                    <img
                      src={content.images?.[1] || "/home/hc2.webp"}
                      alt=""
                      className="w-full h-[150px] md:h-[248px] object-cover rounded-[2px]"
                      style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
                    />
                  </div>
                  <div>
                    <img
                      src={content.images?.[2] || "/home/hc3.webp"}
                      alt=""
                      className="w-full h-[150px] md:h-[248px] object-cover rounded-[2px]"
                      style={{ border: "1px solid rgba(255, 255, 255, 0.20)" }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

SkillsOverlay.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  content: PropTypes.shape({
    heading: PropTypes.string.isRequired,
    subheading: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
    imageLayout: PropTypes.oneOf(["two", "three"]),
    images: PropTypes.arrayOf(PropTypes.string),
  }),
};

export default SkillsOverlay;
