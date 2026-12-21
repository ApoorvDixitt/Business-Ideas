const STEPS = [
  {
    number: 1,
    title: "Apply",
    description:
      "Fill out a quick form with your details and content information.",
    image: "/partnerships/step1.svg",
  },
  {
    number: 2,
    title: "Review",
    description:
      "Our team reviews applications within 24-48 hours for audience fit.",
    image: "/partnerships/step2.svg",
  },
  {
    number: 3,
    title: "Connect",
    description:
      "A partnerships manager reaches out to discuss fit, answer questions, and finalize the campaign.",
    image: "/partnerships/step3.svg",
  },
  {
    number: 4,
    title: "Go Live",
    description:
      "Get your custom assets and start partnering with Outskill to grow together.",
    image: "/partnerships/step4.svg",
  },
];

const Steps = () => {
  return (
    <div className="w-full bg-[#08090A] font-fira-sans">
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        <div className="px-4 py-10 md:px-0 md:py-12 md:pl-[60px] md:pr-[60px]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
            {/* Left: header */}
            <div className="shrink-0 lg:max-w-[min(100%,380px)]">
              <p className="mb-4 text-sm font-medium uppercase tracking-wide text-white/60 md:text-base">
                HOW IT WORKS
              </p>
              <h2 className="text-3xl font-medium leading-tight text-white md:text-4xl lg:text-[40px]">
                Start Partnership Journey in Just 4 Steps
              </h2>
            </div>

            {/* Right: stacked cards */}
            <div className="flex min-w-0 flex-1 flex-col gap-4">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative min-h-[220px] overflow-hidden rounded-[2px] border border-[#FFFFFF99] bg-[#1C1C1C] md:min-h-[160px]"
                >
                  {/* Mobile: full-width text + bottom padding for art; md: reserve right column for tall SVG */}
                  <div className="relative z-10 flex h-full gap-4 p-5 pb-[7.5rem] md:gap-6 md:p-6 md:pr-[42%]">
                    <span
                      className="shrink-0 select-none text-4xl font-medium leading-none text-white md:text-5xl"
                      aria-hidden
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1 pr-0">
                      <h3 className="mb-2 text-lg font-medium text-white md:text-[18px]">
                        {step.title}
                      </h3>
                      <p className="text-sm font-normal leading-relaxed text-gray-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  <img
                    src={step.image}
                    alt=""
                    className="pointer-events-none absolute bottom-0 right-0 h-24 w-auto max-w-[42%] object-contain object-bottom-right opacity-90 sm:h-28 md:bottom-auto md:right-0 md:top-0 md:h-full md:max-w-none md:object-right"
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

export default Steps;
