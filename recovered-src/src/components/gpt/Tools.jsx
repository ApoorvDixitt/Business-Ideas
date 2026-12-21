const ToolsSection = () => {
  return (
    <div
      data-section-theme="dark"
      className="w-full font-fira-sans bg-[#08090A]"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.20)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.20)",
      }}
    >
      {/* Container with left and right borders */}
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid rgba(255, 255, 255, 0.20)",
          borderRight: "1px solid rgba(255, 255, 255, 0.20)",
        }}
      >
        {/* Content with 60px left padding */}
        <div className="px-4 md:px-0 md:pl-[60px] md:pr-[60px] py-12 md:py-24">
          <h1 className="text-[30px] md:text-[38px] font-medium mb-8 md:mb-12 text-white text-center">
            Learn <span className="">25+ AI Tools</span>
          </h1>

          <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="/home/ringg.avif"
                alt="Tool 3"
                className="md:h-10 w-auto h-5"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t4.webp"
                alt="Tool 4"
                className="md:h-10 w-auto h-7"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="/accelerator/engt16.png"
                alt="Tool 1"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t18.webp"
                alt="Tool 2"
                className="md:h-10 w-auto h-6"
              />
            </div>

            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="/gpt/newemily.svg"
                alt="Tool 5"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px]">
              <img
                src="https://getmulti.ai/multi.svg"
                alt="Tool 6"
                className="md:h-10 w-auto h-6"
              />
            </div>

            {/* Row 2 */}
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t7.webp"
                alt="Tool 7"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t8.webp"
                alt="Tool 8"
                className="md:h-10 w-auto h-7"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t9.webp"
                alt="Tool 9"
                className="md:h-10 w-auto h-7"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t10.webp"
                alt="Tool 10"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t11.webp"
                alt="Tool 11"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t12.webp"
                alt="Tool 12"
                className="md:h-10 w-auto h-6"
              />
            </div>

            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t13.webp"
                alt="Tool 13"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white md:p-3 p-1 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t14.webp"
                alt="Tool 14"
                className="md:h-10 w-auto h-8"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white p-3 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t15.webp"
                alt="Tool 15"
                className="md:h-10 w-auto h-6"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white p-3 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t16.webp"
                alt="Tool 16"
                className="md:h-10 w-auto h-8"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white p-3 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t17.webp"
                alt="Tool 17"
                className="md:h-10 w-auto h-8"
              />
            </div>
            <div className="flex items-center justify-center h-10 md:h-14 bg-white p-3 rounded-[2px] blur-sm">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/t2.webp"
                alt="Tool 18"
                className="md:h-10 w-auto h-8"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolsSection;
