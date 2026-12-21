const Mentors = () => {
  // GPT mentor images from gptm1.webp to gptm4.webp
  const mentorImages = Array.from(
    { length: 4 },
    (_, i) => `/gpt/gptm${i + 1}.webp`
  );

  return (
    <div
      data-section-theme="light"
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-16">
          {/* Heading Section */}
          <div className="mb-12">
            <p className="text-black text-[16px] tracking-[1.75px] leading-[160%] font-normal uppercase mb-4">
              EXPERT-LED LEARNING
            </p>
            <h2 className="text-black text-[30px] md:text-[38px] leading-[120%] font-medium">
              Learn from the top 1% in AI
            </h2>
            {/* Description */}
            <p className="font-normal mb-8 text-[14px] md:text-[18px] leading-relaxed text-black/70 mx-auto w-full px-2 font-fira-sans mt-3">
              ...as They Guide You Through Cutting-Edge Tools—Transforming the
              Way You Work and Create
            </p>
          </div>

          {/* Desktop: Static 4 columns grid */}
          <div className="hidden md:grid md:grid-cols-4 gap-8">
            {mentorImages.map((image, index) => (
              <div key={index} className="relative">
                <img
                  src={image}
                  alt={`Mentor ${index + 1}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          {/* Mobile: Draggable horizontal slider */}
          <div className="md:hidden overflow-x-auto scrollbar-hide -mx-4 px-4" style={{ WebkitOverflowScrolling: 'touch' }}>
            <div className="flex gap-4 w-max">
              {mentorImages.map((image, index) => (
                <div key={index} className="relative flex-shrink-0 w-[280px]">
                  <img
                    src={image}
                    alt={`Mentor ${index + 1}`}
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mentors;
