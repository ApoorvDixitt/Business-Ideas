import PropTypes from "prop-types";
import { useState } from "react";
import ProfileCard from "./ProfileCardNew";
import ReachOutToAlumni from "./Reach";

const Directory = ({ profiles,  variant = "dark"  }) => {
  // Check if we're on the alumni page (should show 9 profiles)
  const isAlumniPage = window.location.pathname.includes("ai-generalist-review-alumni");
  // Home page and other pages show 3, alumni page shows 9
  const initialVisibleCount = isAlumniPage ? 9 : 3;
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const visibleProfiles = profiles ? profiles.slice(0, visibleCount) : [];

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + 9);
  };

  const handleConnectClick = (alumni) => {
    setSelectedAlumni(alumni);
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    setTimeout(() => {
      setSelectedAlumni(null);
    }, 300);
  };

  const navigateToAlumniPage = () => {
    window.location.href = "/ai-generalist-review-alumni";
  };

    const styles = {
    dark: {
      bg: "bg-[#08090A]",
      title: "text-white",
        description: "text-white",
      buttonbg: "bg-[#1c1c1c]",
      buttontext: "text-black",
      buttonborder: "border-white/60",

    },
    light: {
      bg: "bg-white",
      title: "text-black",
      description: "text-black",
      buttonbg: "bg-[#1c1c1c]",
      buttontext: "text-white",
      buttonborder: "border-black",
    },
  };

    const currentStyle = styles[variant];

  const frameBorderClass =
    variant === "dark" ? "border-x border-white/20" : "border-x border-black/15";

  return (
    <div className={`w-full ${currentStyle.bg}  font-fira-sans`}>
      <div
        className={`w-[90%] md:w-auto mx-auto md:mx-[153px] py-12 md:py-12 ${frameBorderClass}`}
      >
        <div className="px-4 md:px-[60px]">
          <div className="md:mb-10 mb-6 flex justify-between items-center ">
            <div>
              <p className={`${currentStyle.title} text-sm font-medium uppercase tracking-wide mb-4`}>
                Outskill Directory
              </p>
              <h2 className={`${currentStyle.title} md:text-[42px] text-[28px] leading-[1.1] max-w-[700px] font-medium`}>
                Curated AI-First Talent Network
              </h2>
            </div>
            {!isAlumniPage && (
              <button
                onClick={navigateToAlumniPage}
                className={`${currentStyle.buttonbg} border border-white/60 rounded-lg px-8 py-3 text-white hover:bg-black cursor-pointer transition-colors hidden md:block`}
              >
                See More
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mx-auto ">
            {visibleProfiles.map((profile, index) => (
              <div key={index} className="flex justify-center ">
                <ProfileCard
                  {...profile}
                  onConnectClick={() => handleConnectClick(profile)}
                />
              </div>
            ))}
          </div>
          {isAlumniPage && profiles && visibleCount < profiles.length && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleLoadMore}
                className="border border-white/60 rounded-md  px-8 py-3 text-white hover:bg-black transition-colors"
              >
                Load More
              </button>
            </div>
          )}
          {!isAlumniPage && (
            <div className="flex justify-center mt-8 md:hidden w-full">
              <button
                onClick={navigateToAlumniPage}
                className={`${currentStyle.buttonbg} border border-white/60 rounded-md  px-8 py-3 text-white hover:bg-black transition-colors w-full`}
              >
                See More
              </button>
            </div>
          )}
        </div>
      </div>
      <ReachOutToAlumni
        isOpen={showPopup}
        onClose={handleClosePopup}
        selectedAlumni={selectedAlumni}
      />
    </div>
  );
};

Directory.propTypes = {
  profiles: PropTypes.arrayOf(PropTypes.object).isRequired,
  variant: PropTypes.oneOf(["dark", "light"]),
};


export default Directory;