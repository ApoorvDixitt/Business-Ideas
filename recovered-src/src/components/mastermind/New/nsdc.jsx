import PropTypes from "prop-types";
import { useSelector } from "react-redux";

const NsdcSection = ({ programName, slug }) => {
  const { isIndia, loading } = useSelector((state) => state.country);

  if (loading || !isIndia) return null;

  const normalizedSlug = slug?.replace(/^\/|\/$/g, "");
  const isFellowship =
    normalizedSlug === "6-month-ai-generalist-fellowship" ||
    normalizedSlug === "6-month-ai-engineering" ||
    normalizedSlug === "ai-accelerator" ||
    normalizedSlug === "engineering-accelerator"; 

  // 👉 default (other pages stay same)
  if (!isFellowship) {
    return (
      <div className="w-full py-8 md:py-16 bg-[#121212]">
        <div className="w-[90%] md:w-[80%] mx-auto">
          <div className="bg-[#1C1C1C99] rounded-xl p-6 border border-white/10">
            <NsdcContent programName={programName} />
          </div>
        </div>
      </div>
    );
  }

  // 👉 fellowship framed version
  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] py-10 sm:py-20"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        <div className="px-4 md:px-[60px]">
          <NsdcContentWhite programName={programName} />
        </div>
      </div>
    </div>
  );
};

const NsdcContent = ({ programName }) => (
  <>
    {/* Desktop */}
    <div className="hidden lg:flex items-center justify-between gap-12">
      <div>
        <h2 className="text-white text-3xl font-fira-sans font-semibold mb-3">
          NSDC Recognised Program
        </h2>
        <p className="text-white/60 text-base leading-relaxed font-fira-sans">
          This course is delivered under our NSDC Training Partnership.
          <br />
          The corresponding NSDC program name is {programName}.
        </p>
      </div>

      <div className="flex items-center gap-8">
        <img src="/nsdc/nsdc1.webp" className="h-20 object-contain" />
        <div className="w-px h-16 bg-white/30" />
        <img src="/nsdc/nsdc2.webp" className="h-20 object-contain" />
        <div className="w-px h-16 bg-white/30" />
        <img src="/nsdc/nsdc3.webp" className="h-20 object-contain" />
      </div>
    </div>

    {/* Mobile */}
    <div className="lg:hidden text-center">
      <h2 className="text-white text-2xl font-fira-sans font-semibold mb-4">
        NSDC Recognised Program
      </h2>

      <p className="text-white/60 mb-8 font-fira-sans">
        This course is delivered under our NSDC Training Partnership.
        <br />
        The corresponding NSDC program name is {programName}.
      </p>

      <div className="flex items-center justify-center gap-4">
        <img src="/nsdc/nsdc1.webp" className="h-14" />
        <div className="w-px h-14 bg-white/30" />
        <img src="/nsdc/nsdc2.webp" className="h-14" />
        <div className="w-px h-14 bg-white/30" />
        <img src="/nsdc/nsdc3.webp" className="h-14" />
      </div>
    </div>
  </>
);

const NsdcContentWhite = ({ programName }) => {
  // Split programName if it contains "(previously called"
  const splitProgramName = programName?.includes("(previously called") 
    ? programName.split("(previously called")
    : [programName];
  
  const mainProgramName = splitProgramName[0]?.trim();
  const previouslyCalled = splitProgramName[1] 
    ? `(previously called${splitProgramName[1]}`.trim()
    : null;

  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:flex items-center justify-between gap-8 md:gap-12">
        <div className="flex-1 min-w-0">
          <h2 className="text-black text-3xl font-fira-sans font-semibold mb-3">
            NSDC Recognised Program
          </h2>
          <div className="text-black/70 text-base leading-relaxed font-fira-sans">
            <p className="mb-2">
              This course is delivered under our NSDC Training Partnership.
            </p>
            <p>
              The corresponding NSDC program name is {mainProgramName}
              {previouslyCalled && (
                <>
                  <br />
                  {previouslyCalled}
                </>
              )}
            </p>
          </div>
        </div>

      <div className="flex items-center gap-6 md:gap-8 flex-shrink-0">
        <img src="/nsdc/nsdc1.webp" className="h-20 object-contain " alt="NSDC Logo" />
        <div className="w-px h-16 bg-black/20" />
        <img src="/nsdc/nsdc2.webp" className="h-20 object-contain " alt="Emblem of India" />
        <div className="w-px h-16 bg-black/20" />
        <img src="/nsdc/nsdc3.webp" className="h-20 object-contain " alt="Skill India" />
      </div>
    </div>

    {/* Mobile */}
    <div className="lg:hidden text-center">
      <h2 className="text-black text-2xl font-fira-sans font-semibold mb-4">
        NSDC Recognised Program
      </h2>

      <div className="text-black/70 mb-8 font-fira-sans">
        <p className="mb-2">
          This course is delivered under our NSDC Training Partnership.
        </p>
        <p>
          The corresponding NSDC program name is {mainProgramName}
          {previouslyCalled && (
            <>
              <br />
              {previouslyCalled}
            </>
          )}
        </p>
      </div>

      <div className="flex items-center justify-center gap-4">
        <img src="/nsdc/nsdc1.webp" className="h-14 " />
        <div className="w-px h-14 bg-black/20" />
        <img src="/nsdc/nsdc2.webp" className="h-14" />
        <div className="w-px h-14 bg-black/20" />
        <img src="/nsdc/nsdc3.webp" className="h-14" />
      </div>
    </div>
    </>
  );
};

NsdcSection.propTypes = {
  programName: PropTypes.string.isRequired,
  slug: PropTypes.string,
};

NsdcContent.propTypes = {
  programName: PropTypes.string.isRequired,
};

NsdcContentWhite.propTypes = {
  programName: PropTypes.string.isRequired,
};

export default NsdcSection;
