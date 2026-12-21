import { getMentorsByIds, mentorGroups } from "../../../utils/mentorsData";

const Mentor = () => {
  const mentors = getMentorsByIds(mentorGroups.mastermind);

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
        <div className="flex md:grid md:grid-cols-5 md:justify-center gap-6 overflow-x-auto scrollbar-hide">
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
                    className={mentor.invertLogo ? "invert" : ""}
                  />
                ) : (
                  <span className="text-white/80 text-sm font-medium">
                    {mentor.company}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Mentor;
