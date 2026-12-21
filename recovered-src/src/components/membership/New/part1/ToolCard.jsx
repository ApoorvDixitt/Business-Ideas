import PropTypes from 'prop-types';

const ToolCard = ({ title, backgroundImage, useCases, learningPoints, icons }) => {
  return (
    <div className="mb-10 border border-[#08090A33] rounded-[2px] relative bg-white overflow-hidden font-fira-sans">
      {/* Background image at bottom right of main card */}
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt={`${title} background`}
          className="hidden md:block absolute bottom-0 right-0 object-contain pointer-events-none z-0"
          style={{ maxHeight: "400px" }}
        />
      )}

      <div className="relative z-10">
        {/* Heading with gradient only in heading box */}
        <div className="relative ">
          {/* Green gradient only on right side, touching top and bottom */}
          <div
            className="absolute top-0 bottom-0 right-0 w-[30%] pointer-events-none"
            style={{
              background:
                "linear-gradient(to left, rgba(184,239,67,0.6) 0%, rgba(184,239,67,0.3) 50%, rgba(255,255,255,0) 100%)",
            }}
          />
          <h3 className="text-2xl md:text-3xl font-medium text-black relative z-10 p-4 md:p-8">
            {title}
          </h3>
        </div>

        {/* Bottom border - extends full width */}
        <div className="h-[1px] bg-[#08090A33] -mx-6 md:-mx-8 mb-6 "></div>

        {/* Use Cases */}
        <div className=" p-4 md:p-8">
          <div className="flex items-center mb-4 -mr-6 md:-mr-8">
            <h4 className="text-2xl font-medium text-black">Use Cases</h4>
            <div className="flex-1 h-[1px] bg-[#08090A33] ml-4"></div>
          </div>

          {/* Cards container with borders extending full width */}
          <div className="relative -mx-6 md:-mx-8 py-4 overflow-x-auto md:overflow-x-visible">
            {/* Cards row with vertical dividers extending full height */}
            <div className="flex flex-row flex-nowrap gap-0 relative md:static">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className={`p-5 flex-shrink-0 flex flex-col w-[280px] md:w-auto md:flex-1 backdrop-blur-sm relative z-10 ${
                    index < useCases.length - 1 ? "border-r border-[#08090A33] md:border-r-0" : ""
                  }`}
                  style={{
                    background: "rgba(255, 255, 255, 0.7)",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <div className="mb-3">{icons[useCase.icon]}</div>
                  <p className="text-black/70 font-normal text-sm leading-relaxed">
                    {useCase.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Vertical dividers that extend from top border to bottom border */}
            {useCases.map((useCase, index) => {
              if (index === 0) return null;
              return (
                <div
                  key={`divider-${index}`}
                  className="hidden md:block absolute top-0 bottom-0 w-[1px] bg-[#08090A33] z-20"
                  style={{
                    left: `${(index / useCases.length) * 100}%`,
                  }}
                />
              );
            })}
          </div>
        </div>
        {/* Bottom border - extends full width */}
        <div className="h-[1px] bg-[#08090A33] -mx-6 md:-mx-8 mb-6 "></div>
      </div>

      {/* What You'll Learn */}
      <div className="relative z-10 p-4 md:p-8">
        <h4 className="text-xl font-medium text-black mb-4">
          What You&apos;ll Learn
        </h4>
        <ul className="space-y-3">
          {learningPoints.map((point, index) => (
            <li key={index} className="flex items-center">
              <img
                src="/home/gtick.png"
                alt="Tick"
                width="14"
                height="11"
                className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                style={{ filter: "grayscale(100%)" }}
              />
              <span className="text-black/70 text-sm font-normal">
                {point}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

ToolCard.propTypes = {
  title: PropTypes.string.isRequired,
  backgroundImage: PropTypes.string,
  useCases: PropTypes.array.isRequired,
  learningPoints: PropTypes.array.isRequired,
  icons: PropTypes.object.isRequired,
};

export default ToolCard;
