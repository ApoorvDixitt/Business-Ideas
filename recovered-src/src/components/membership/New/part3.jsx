const Part3 = () => {
  // Icons components
  const icons = {
    dollar: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 1V23M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    megaphone: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M19.17 4.17L19.17 4.17C19.3866 4.38645 19.5096 4.68644 19.5096 5C19.5096 5.31356 19.3866 5.61356 19.17 5.83M19.17 4.17L4.83 18.5M19.17 4.17C18.9534 3.95356 18.6534 3.83054 18.3399 3.83054C18.0263 3.83054 17.7264 3.95356 17.51 4.17L7.5 14.17C7.16927 14.5008 6.75478 14.7426 6.298 14.8741C5.84122 15.0056 5.35941 15.0225 4.894 14.924L3.59 14.59C3.0785 14.483 2.60643 14.192 2.26208 13.7687C1.91774 13.3453 1.72439 12.8157 1.72439 12.268C1.72439 11.7202 1.91774 11.1906 2.26208 10.7673C2.60643 10.344 3.0785 10.053 3.59 9.945L4.894 9.612C5.35941 9.51354 5.84122 9.5304 6.298 9.66188C6.75478 9.79337 7.16927 10.0352 7.5 10.366L17.51 20.376C17.7264 20.5924 18.0263 20.7154 18.3399 20.7154C18.6534 20.7154 18.9534 20.5924 19.17 20.376C19.3866 20.1596 19.5096 19.8596 19.5096 19.546C19.5096 19.2324 19.3866 18.9324 19.17 18.716L19.17 4.17ZM19.17 5.83L9.17 15.83C9.37315 16.0333 9.60273 16.2002 9.85 16.325L18.5 7.67C18.6232 7.54687 18.7215 7.39881 18.7887 7.23522C18.8559 7.07163 18.8908 6.89581 18.8908 6.718C18.8908 6.54019 18.8559 6.36437 18.7887 6.20078C18.7215 6.03719 18.6232 5.88913 18.5 5.766C18.3769 5.64287 18.2288 5.54451 18.0652 5.47734C17.9016 5.41016 17.7258 5.37524 17.548 5.37524C17.3702 5.37524 17.1944 5.41016 17.0308 5.47734C16.8672 5.54451 16.7191 5.64287 16.596 5.766L7.996 14.366C8.11947 14.6276 8.29084 14.8682 8.5 15.08L18.5 5.08C18.6232 4.95688 18.7215 4.80881 18.7887 4.64522C18.8559 4.48163 18.8908 4.30582 18.8908 4.128C18.8908 3.95018 18.8559 3.77437 18.7887 3.61078C18.7215 3.44719 18.6232 3.29913 18.5 3.176C18.3768 3.05282 18.2287 2.95445 18.0651 2.88728C17.9015 2.8201 17.7257 2.78519 17.5479 2.78523C17.37 2.78527 17.1942 2.82027 17.0307 2.88752C16.8671 2.95478 16.719 3.05323 16.596 3.1765L16.59 3.18L19.17 5.83Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    bulb: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.66347 17H14.3364M12 3V4M18.364 5.63604L17.6569 6.34315M21 12H20M4 12H3M6.34309 6.34315L5.63599 5.63604M8 17.732C5.56108 16.2994 4 13.7843 4 11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11C20 13.7843 18.4389 16.2994 16 17.732V20C16 21.1046 15.1046 22 14 22H10C8.89543 22 8 21.1046 8 20V17.732Z"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    rocket: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M4.5 16.5L3 21L7.5 19.5M4.5 16.5L12 9M4.5 16.5C4.5 16.5 8.5 15.5 12 12M12 9L19.5 4.5M12 9C12 9 10.764 7.764 7.5 4.5C4.236 1.236 4.5 4.5 4.5 4.5C4.5 4.5 7.764 4.764 12 9ZM12 9L16.5 13.5M19.5 4.5C19.5 4.5 22.264 7.264 21 12C19.736 16.736 16.5 19.5 16.5 19.5C16.5 19.5 15.264 15.764 12 12M19.5 4.5C19.5 4.5 15.764 4.236 12 7.5"
          stroke="#041B01"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return (
    <div
      id="part3-section"
      className="w-full bg-white font-fira-sans"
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
        <div className="px-4 md:px-[60px] py-8">
          {/* Main Content Section */}
          <div className="mb-10 border border-[#08090A33] rounded-[2px] relative bg-white overflow-hidden">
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
                <h3 className="text-2xl md:text-3xl font-medium text-black relative z-10 p-6 md:p-8">
                  What You&apos;ll Learn
                </h3>
              </div>

              {/* Bottom border - extends full width */}
              <div className="h-[1px] bg-[#08090A33] -mx-6 md:-mx-8 mb-6 "></div>

              {/* Content Section */}
              <div className="p-6 md:p-8">
                {/* Sales Skills Section */}
                <div className="mb-6">
                  <h4 className="text-base md:text-xl font-medium text-black mb-3">
                    Sales Skills for AI Services
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Pitch AI solutions by identifying pain points and
                        demonstrating ROI
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Build rapport, handle objections, and close deals with
                        confidence
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Use cold emailing and LinkedIn to win clients and grow your
                        network
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Marketing AI Solutions */}
                <div className="mb-6">
                  <h4 className="text-xl font-medium text-black mb-3">
                    Marketing AI Solutions
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Craft compelling value propositions and positioning for your
                        AI services
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Run digital ad campaigns on platforms like Google, Meta, and
                        LinkedIn
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Build content marketing strategies to educate and attract your
                        audience
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Building Your AI Brand */}
                <div className="mb-6">
                  <h4 className="text-xl font-medium text-black mb-3">
                    Building Your AI Brand
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Develop a personal or business brand that stands out in the AI
                        space
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Leverage testimonials, case studies, and proof of results for
                        credibility
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Launching an AI Business */}
                <div className="mb-6">
                  <h4 className="text-xl font-medium text-black mb-3">
                    Launching an AI Business or Freelance Career
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Learn the steps to set up, price, and deliver AI services
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Discover profitable niches in the AI market, from automation
                        to analytics
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Revenue Models */}
                <div className="mb-8">
                  <h4 className="text-xl font-medium text-black mb-3">
                    Revenue Models & Scaling
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Understand consulting, subscription, productized, and passive
                        income models
                      </span>
                    </li>
                    <li className="flex items-center">
                      <img
                        src="/home/gtick.png"
                        alt="Tick"
                        width="14"
                        height="11"
                        className="w-4 h-auto mt-1 flex-shrink-0 mr-2"
                        style={{ filter: "grayscale(100%)" }}
                      />
                      <span className="text-black/70 text-sm font-normal">
                        Learn how to scale your business and automate for long-term
                        growth
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom border - extends full width */}
              <div className="h-[1px] bg-[#08090A33] -mx-6 md:-mx-8 mb-6 "></div>

              {/* Outcomes Section */}
              <div className="p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-medium text-black mb-6">
                  Outcomes
                </h3>

                {/* Cards container with borders extending full width */}
                <div className="relative -mx-6 md:-mx-8 py-4 overflow-x-auto md:overflow-x-visible">
                  {/* Cards row with vertical dividers extending full height */}
                  <div className="flex flex-row flex-nowrap gap-0 relative md:static">
                    {/* Outcome 1 */}
                    <div className="p-5 flex-shrink-0 flex flex-col w-[280px] md:w-auto md:flex-1 backdrop-blur-sm relative z-10 border-r border-[#08090A33] md:border-r-0"
                      style={{
                        background: "rgba(255, 255, 255, 0.7)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div className="mb-3">{icons.dollar}</div>
                      <p className="text-black font-medium text-lg">
                        Clear Monetization Strategies
                      </p>
                      <p className="mt-2 text-black/70 text-sm">
                        to turn your skills into services, products, or income streams
                      </p>
                    </div>

                    {/* Outcome 2 */}
                    <div className="p-5 flex-shrink-0 flex flex-col w-[280px] md:w-auto md:flex-1 backdrop-blur-sm relative z-10 border-r border-[#08090A33] md:border-r-0"
                      style={{
                        background: "rgba(255, 255, 255, 0.7)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div className="mb-3">{icons.megaphone}</div>
                      <p className="text-black font-medium text-lg">
                        Practical Sales & Marketing Know-How
                      </p>
                      <p className="mt-2 text-black/70 text-sm">
                        to attract, convert, and retain clients
                      </p>
                    </div>

                    {/* Outcome 3 */}
                    <div className="p-5 flex-shrink-0 flex flex-col w-[280px] md:w-auto md:flex-1 backdrop-blur-sm relative z-10 border-r border-[#08090A33] md:border-r-0"
                      style={{
                        background: "rgba(255, 255, 255, 0.7)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div className="mb-3">{icons.bulb}</div>
                      <p className="text-black font-medium text-lg">
                        Confidence in Business Execution
                      </p>
                      <p className="mt-2 text-black/70 text-sm">
                        with models, tools, and techniques to grow effectively
                      </p>
                    </div>

                    {/* Outcome 4 */}
                    <div className="p-5 flex-shrink-0 flex flex-col w-[280px] md:w-auto md:flex-1 backdrop-blur-sm relative z-10"
                      style={{
                        background: "rgba(255, 255, 255, 0.7)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <div className="mb-3">{icons.rocket}</div>
                      <p className="text-black font-medium text-lg">
                        Real-World Revenue Generation
                      </p>
                      <p className="mt-2 text-black/70 text-sm">
                        from freelancing to scalable AI ventures
                      </p>
                    </div>
                  </div>

                  {/* Vertical dividers that extend from top border to bottom border */}
                  <div className="hidden md:block absolute top-0 bottom-0 w-[1px] bg-[#08090A33] z-20" style={{ left: "25%" }}></div>
                  <div className="hidden md:block absolute top-0 bottom-0 w-[1px] bg-[#08090A33] z-20" style={{ left: "50%" }}></div>
                  <div className="hidden md:block absolute top-0 bottom-0 w-[1px] bg-[#08090A33] z-20" style={{ left: "75%" }}></div>
                </div>
              </div>

              {/* Bottom border - extends full width */}
              <div className="h-[1px] bg-[#08090A33] -mx-6 md:-mx-8 mb-6 "></div>

              {/* Why It Matters Section */}
              <div className="relative z-10 p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-medium text-black mb-4">
                  Why It Matters
                </h3>
                <p className="text-black/70 text-sm font-normal">
                  Learning AI is powerful—but knowing how to earn from it is
                  game-changing. This section is designed to help you turn your AI
                  expertise into income. Whether you&apos;re launching a service,
                  starting a business, or boosting your freelance or full-time role,
                  you&apos;ll master the strategies that help you sell, market, and
                  scale AI-based offerings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Part3;
