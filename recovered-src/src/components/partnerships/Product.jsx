import { useContext } from "react";
import { CurrencyContext } from "../../context/CurrencyContext";
import { trackCTAClick } from "../../utils/analytics";
import DateTimeDisplay from "../mastermind/New/Dates";
import getISTTime from "../../utils/time";

const Product = () => {
  const { currency } = useContext(CurrencyContext);

  const pricing = {
    INR: {
      link: "/2-day-ai-mastermind",
    },
    USD: {
      link: "/2-day-ai-mastermind",
    },
  };

  const { link } = pricing[currency];

  return (
    <div
      className="w-full bg-white font-fira-sans"
      style={{
        borderTop: "1px solid #08090A33",
        borderBottom: "1px solid #08090A33",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px]"
        style={{
          borderLeft: "1px solid #08090A33",
          borderRight: "1px solid #08090A33",
        }}
      >
        <div className="px-4 py-10 sm:py-20 md:px-0 md:pl-[60px] md:pr-[60px]">
          <p className="text-[14px] md:text-base font-medium uppercase tracking-wide mb-4 text-gray-600">
            FLAGSHIP PROGRAM
          </p>

          <h2 className="text-[28px] md:text-[42px] font-medium mb-4 text-black">
            The Product you will be promoting
          </h2>

          <div className="relative w-full min-h-[700px] overflow-hidden rounded-[2px] border border-[#08090A33] md:min-h-[400px]">
            {/* Grayscale background only — content stays in color */}
            <div
              className="absolute inset-0 bg-cover bg-center grayscale md:hidden"
              style={{
                backgroundImage: "url('/mastermind/masterherom.webp')",
              }}
              aria-hidden
            />
            <div
              className="absolute inset-0 hidden bg-cover bg-center grayscale md:block"
              style={{
                backgroundImage: "url('/mastermind/masterhero.webp')",
              }}
              aria-hidden
            />

            <div className="relative z-10 flex flex-col p-4 md:flex-row md:items-center md:justify-between md:p-8 md:h-[400px]">
              <div className="flex w-full flex-col items-start text-left md:w-1/2">
                <div className="mb-4 rounded-[2px] bg-[#FFFFFF]/70 p-2 text-sm font-normal text-black">
                  1 WEEKEND ◆ 5 EXPERT SESSIONS
                </div>

                <h1 className="mb-4 font-medium text-3xl text-white md:text-4xl">
                  2 Day AI Mastermind
                </h1>

                <p className="mb-4 text-sm text-white md:text-lg">
                  Build your own AI-driven apps, create stunning visuals, and
                  Automate Workflows. Unlock the power of Prompt Engineering,
                  Diffusion models, and Custom GPTs
                </p>

                <DateTimeDisplay />

                <a
                  href={link}
                  onClick={(e) => {
                    trackCTAClick(e, "buy_now", {
                      page: window.location.pathname,
                      timestamp: getISTTime(),
                    });
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center rounded-[2px] bg-[#B8EF43] px-5 py-[10px] text-base font-normal text-black shadow-lg transition-all duration-300 ease-in-out hover:bg-lime-300 hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] md:mt-0 md:w-[80%]"
                >
                  Know More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
