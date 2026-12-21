import { useState, useEffect } from "react";

const QuoteSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const quotes = [
    {
      id: 1,
      quote:
        "AI is like fire. It can cook your food, or it can burn down your house.",
      author: "Sam Altman",
      title: "Founder, OpenAI",
      desktopImage:
        "url('/homepage/ostd1.webp')",
      mobileImage:
        "url('/homepage/ostm1.webp')",
      textColor: "text-white",
    },
    {
      id: 2,
      quote: "AI is a tool. The choice about how it gets deployed is ours.",
      author: "Mark Zuckerberg",
      title: "Founder, Meta",
      desktopImage:
        "url('/homepage/ostd2.webp')",
      mobileImage:
        "url('/homepage/ostm2.webp')",
      textColor: "text-white",
    },
    {
      id: 3,
      quote:
        "AI is the most powerful technology force of our time. It's enabling breakthroughs in every industry, from healthcare to transportation to finance.",
      author: "Jensen Huang",
      title: "Founder, NVIDIA",
      desktopImage:
        "url('/homepage/ostd3.webp')",
      mobileImage:
        "url('/homepage/ostm3.webp')",
      textColor: "text-white",
    },
  ];

  // Auto-advance slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % quotes.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [quotes.length]);

  return (
    <div
      className=" flex items-center justify-center py-10 md:py-20"
      style={{ backgroundColor: "#121212" }}
    >
      {/* Slider Container - 80% on desktop, 100% on mobile */}
      <div className="relative w-full md:w-[80%] mx-auto border rounded-xl border-[#66666699]/60">
        <div className="overflow-hidden rounded-2xl shadow-2xl">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {quotes.map((quote, index) => (
              <div
                key={quote.id}
                className="w-full flex-shrink-0 relative bg-gray-800 "
                style={{
                  backgroundImage: quote.desktopImage,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                {/* Mobile background image overlay */}
                <div
                  className="md:hidden absolute inset-0 h-[350px]"
                  style={{
                    backgroundImage: quote.mobileImage,
                    backgroundSize: "contain",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }}
                />

                {/* Dark overlay for better text readability */}
                <div className="absolute inset-0" />
                {/* Quote Content */}
                <div className="relative z-10 px-8  md:px-16 md:py-20 min-h-[350px] md:min-h-[400px] flex flex-col justify-center">
                  {/* Quote Mark */}
                  <div className="mb-6">
                  <img src="https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/com.svg" alt="comma logo"/>
                  </div>

                  {/* Quote Text */}
                  <blockquote
                    className={`text-2xl md:text-[32px] font-light leading-tight mb-8 ${quote.textColor} max-w-2xl font-mackinac`}
                  >
                    {quote.quote}
                  </blockquote>

                  {/* Author Info */}
                  <div className={`${quote.textColor}`}>
                    <div className="text-sm font-normal mb-1">
                      {quote.author}
                    </div>
                    <div className="text-xs opacity-75">{quote.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteSlider;
