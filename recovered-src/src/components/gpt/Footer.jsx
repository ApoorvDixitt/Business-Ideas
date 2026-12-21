const GPTFooter = () => {
  return (
    <footer className="w-full bg-white font-fira-sans py-12 md:py-16">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Branding Section */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 mb-8 pb-8 border-b border-black/10">
          {/* Growth School Logo */}
          <div className=" bg-white group cursor-pointer">
            <img
              src="/gpt/osnew.svg"
              alt="GrowthSchool Logo"
              className="w-auto h-12 object-cover grayscale-0 md:grayscale md:group-hover:grayscale-0 transition-all duration-300 invert"
            />
          </div>
        </div>

        {/* Policy Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-16">
          <a
            href="/privacy-policy"
            className="text-black/70 hover:text-black text-base transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/refund-policy"
            className="text-black/70 hover:text-black text-base transition-colors"
          >
            Refund Policy
          </a>
          <a
            href="/transparency-policy"
            className="text-black/70 hover:text-black text-base transition-colors"
          >
            Transparency Policy
          </a>
        </div>

     

       
      </div>
    </footer>
  );
};

export default GPTFooter;
