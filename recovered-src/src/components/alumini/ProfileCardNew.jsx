import PropTypes from "prop-types";

const ProfileCard = ({
  name = "",
  title = "",
  company = "",
  location = "",
  experience = "",
  languages = [],
  consulting = "",
  imageUrl = "/default-avatar.png",
  linkedinUrl = "",
  onConnectClick,
}) => {
  const languagesDisplay = Array.isArray(languages)
    ? languages.join(", ")
    : languages;

  return (
    <div
      style={{
        backgroundImage: `var(--bg-image, none)`,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.setProperty(
          "--bg-image",
          "url(https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/alumbg.webp)"
        );
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.setProperty("--bg-image", "none");
      }}
      className="bg-[#1c1c1c] w-[319px] max-w-full h-auto border border-[#ffffff]/20 rounded-[2px] flex flex-col relative group transition-all duration-150 font-fira-sans"
    >
      {/* Profile header */}
      <div className="p-2 xs:p-3 sm:p-4 flex flex-row items-start gap-2 xs:gap-3 sm:gap-5 w-full font-fira-sans">
        <img
          src={imageUrl}
          alt={name || "Alumni"}
          className="w-[68px] h-[68px] flex-shrink-0 aspect-square object-cover border border-[#ffffff]/30 rounded-[2px] grayscale"
        />

        <div className="flex flex-col items-start text-left overflow-hidden min-w-0 flex-1">
          {name && (
            <h2
              className="text-lg font-normal text-white mb-1 leading-[135%] break-words"
              style={{ fontFeatureSettings: "'ss01' on, 'ss02' on" }}
            >
              {name}
            </h2>
          )}

          {(title || company) && (
            <p
              className="text-[0.75rem] text-sm text-white/60 font-normal leading-[150%] line-clamp-2 w-full"
              style={{ fontFeatureSettings: "'ss01' on, 'ss02' on" }}
            >
              {[title, company].filter(Boolean).join(", ")}
            </p>
          )}
        </div>
      </div>

      {/* Details — labels left, values right; border under first three rows only */}
      <div className="px-2 xs:px-3 sm:px-4 py-1 flex flex-col text-[rgba(5,34,1,0.5)]">
        {location && (
          <div className="flex justify-between items-start gap-3 py-2 xs:py-2.5 border-b border-white/30">
            <span className="text-sm font-normal text-white/50 uppercase tracking-wide shrink-0">
              Location
            </span>
            <span className="text-sm font-normal text-white/60 text-right leading-[140%]">
              {location}
            </span>
          </div>
        )}

        {experience && String(experience).trim() && (
          <div className="flex justify-between items-start gap-3 py-2 xs:py-2.5 border-b border-white/30">
            <span className="text-sm font-normal text-white/50 uppercase tracking-wide shrink-0">
              Experience
            </span>
            <span className="text-sm font-normal text-white/60 text-right leading-[140%]">
              {String(experience).trim()}
            </span>
          </div>
        )}

        {languagesDisplay && (
          <div className="flex justify-between items-start gap-3 py-2 xs:py-2.5 border-b border-white/30">
            <span className="text-sm font-normal text-white/50 uppercase tracking-wide shrink-0">
              Languages
            </span>
            <span className="text-sm font-normal text-white/60 text-right leading-[140%]">
              {languagesDisplay}
            </span>
          </div>
        )}

        {consulting && (
          <div className="flex justify-between items-start gap-3 py-2 xs:py-2.5">
            <span className="text-sm font-normal text-white/50 uppercase tracking-wide shrink-0">
              Status
            </span>
            <span className="text-sm font-normal text-white/60 text-right leading-[140%]">
              {consulting}
            </span>
          </div>
        )}
      </div>

      {/* LinkedIn + Connect */}
      <div className="mt-auto px-2 xs:px-3 sm:px-4 pb-2 xs:pb-3 sm:pb-4 pt-1 flex flex-row gap-2">
        {linkedinUrl ? (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 border border-white/25 bg-[#2a2a2a] hover:bg-[#333333] rounded-[2px] py-2 xs:py-2.5 px-2 text-white text-xs xs:text-sm font-medium transition-colors"
          >
            <img
              src="/hlink.svg"
              alt=""
              className="w-4 h-4 shrink-0 pointer-events-none"
              width={16}
              height={16}
              aria-hidden="true"
            />
            Linkedin
          </a>
        ) : null}
        <button
          type="button"
          className={`${linkedinUrl ? "flex-1" : "w-full"} flex items-center justify-center bg-[#B8EF43] hover:bg-lime-300 text-black rounded-[2px] py-2 xs:py-2.5 px-2 text-xs xs:text-sm font-medium transition-colors`}
          onClick={onConnectClick}
        >
          Connect 1v1
        </button>
      </div>
    </div>
  );
};

ProfileCard.propTypes = {
  name: PropTypes.string,
  cohort: PropTypes.string,
  title: PropTypes.string,
  company: PropTypes.string,
  location: PropTypes.string,
  experience: PropTypes.string,
  languages: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.string),
    PropTypes.string,
  ]),
  consulting: PropTypes.string,
  imageUrl: PropTypes.string,
  linkedinUrl: PropTypes.string,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      type: PropTypes.string,
      icon: PropTypes.node,
      url: PropTypes.string,
    })
  ),
  onConnectClick: PropTypes.func,
};

export default ProfileCard;
