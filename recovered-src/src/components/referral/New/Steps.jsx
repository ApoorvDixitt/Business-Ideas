const Steps = () => {
  return (
    <div className="w-full bg-[#121212] pt-4 md:py-16">
      <div className="container mx-auto w-[90%] md:w-4/5 ">
        <div className=" mb-4">
          <p className="text-white uppercase text-sm font-medium tracking-wider">
            HOW IT WORKS
          </p>
        </div>

        <h2 className="text-3xl md:text-4xl font-medium mb-12 text-white font-mackinac">
          Start Your AI Journey in Just 3 Steps
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-2">
          {/* Card 1 */}
          <div className="bg-[#1c1c1c] text-white p-5 md:p-8 w-full rounded-xl border border-white/60 md:w-[30%]">
            <div className="mb-4">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osr1.svg"
                alt="Calendar icon"
                className="w-10 h-10 text-[#F1FE06]"
              />
            </div>
            <h3 className="text-xl font-medium font-mackinac mb-3">
              Book a Call
            </h3>
            <p className="text-gray-400 text-base">
              Click the CTA enter your referral code to book a interview call
              and discuss the program.
            </p>
            <div className="w-full h-auto mt-5">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/step1.png"
                alt="Step 1 image"
                className="w-full h-full rounded-md"
              />
            </div>
          </div>

          {/* Arrow 1 */}
          <div className="block md:rotate-0 rotate-90">
            <img
              src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/arrrl.svg"
              alt="Calendar icon"
              className="w-8 h-8 text-[#F1FE06] invert"
            />
          </div>

          {/* Card 2 */}
          <div className="bg-[#1c1c1c] text-white p-5 md:p-8 w-full rounded-xl border border-white/60 md:w-[30%]">
            <div className="mb-4">
              <img
                     src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osr2.svg"
                alt="Interview icon"
                className="w-10 h-10 text-[#F1FE06]"
              />
            </div>
            <h3 className="text-xl font-medium font-mackinac mb-3">
              Attend the Interview
            </h3>
            <p className="text-gray-400 text-base">
              Join the interview where we&apos;ll assess your fit for the AI
              Generalist Fellowship.
            </p>
            <div className="w-full h-auto mt-5">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/step2.png"
                alt="Step 2 image"
                className="w-full h-full rounded-md"
              />
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="block md:rotate-0 rotate-90">
            <img
              src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/arrrl.svg"
              alt="Calendar icon"
              className="w-8 h-8 text-[#F1FE06] invert"
            />
          </div>

          {/* Card 3 */}
          <div className="bg-[#1c1c1c] text-white p-5 md:p-8 w-full rounded-xl border border-white/60 md:w-[30%]">
            <div className="mb-4 ">
              <img
                      src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osr3.svg"
                alt="Offer icon"
                className="w-10 h-10 text-[#F1FE06]"
              />
            </div>
            <h3 className="text-xl font-medium font-mackinac mb-3">
              Receive Your Offer
            </h3>
            <p className="text-gray-400 text-base">
              If selected, you&apos;ll receive your offer mail with all the
              details to get started in.
            </p>
            <div className="w-full h-auto mt-5">
              <img
                src="https://d31bwppm8yl9g2.cloudfront.net/learner/gs/step3.png"
                alt="Step 3 image"
                className="w-full h-full rounded-md"
              />
            </div>
          </div>
        </div>

    
      </div>
    </div>
  );
};

export default Steps;
