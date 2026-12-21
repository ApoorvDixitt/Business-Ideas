import PropTypes from "prop-types";
import { getMentorsByIds, mentorGroups } from "../../../utils/mentorsData";

const Mentor = ({ mentorGroup, gridCols = 5, logoInvertClass = "invert" }) => {
  const mentors = getMentorsByIds(mentorGroups[mentorGroup] || []);

  return (
    <section className="w-full bg-[#121212] py-10">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-base font-medium text-white uppercase tracking-wider mb-2">
            Expert-Led Learning
          </p>
          <h2 className="text-[30px] md:text-[36px] font-mackinac text-white font-medium">
            Learn from the Top 1% in AI
          </h2>
        </div>

        {/* Mentors Grid */}
        <div
          className={`flex md:grid gap-6 overflow-x-auto scrollbar-hide`}
          style={{
            gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
          }}
        >
          {mentors.map((mentor, index) => (
            <div
              key={index}
              className="border border-white/20 rounded-xl p-4 flex-shrink-0 flex flex-col items-start text-left w-[240px] md:w-auto"
            >
              <img
                src={mentor.image}
                alt={mentor.name}
                className="w-full h-auto mb-4 border border-white/40 rounded-xl"
              />
              <h3 className="text-[16px] font-medium text-white font-figtree">
                {mentor.name}
              </h3>
              <p className="text-sm text-white/60 font-normal mb-4">
                {mentor.role}
              </p>
              <div className="mt-auto">
                {mentor.companyLogo ? (
                  <img
                    src={mentor.companyLogo}
                    alt={`${mentor.name}'s company`}
                    style={{
                      width: mentor.logoWidth,
                      height: mentor.logoHeight,
                    }}
                    className={mentor.invertLogo ? logoInvertClass : ""}
                  />
                ) : (
                  <p className="text-sm text-white/80 font-medium">
                    {mentor.company}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Mentor.propTypes = {
  mentorGroup: PropTypes.string.isRequired,
  gridCols: PropTypes.number,
  logoInvertClass: PropTypes.string,
};

export default Mentor;
