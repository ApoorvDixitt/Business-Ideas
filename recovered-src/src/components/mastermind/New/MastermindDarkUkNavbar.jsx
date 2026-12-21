const MastermindDarkUkNavbar = () => {
  return (
    <header
      className="w-full bg-[#08090A] font-fira-sans"
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.20)",
      }}
    >
      <div
        className="w-[90%] md:w-auto mx-auto md:mx-[153px] pt-4 pb-4 md:pt-6 md:pb-5"
        style={{
          borderLeft: "1px solid rgba(255,255,255,0.20)",
          borderRight: "1px solid rgba(255,255,255,0.20)",
        }}
      >
        <div className="md:px-[60px] px-4">
          <img
            src="/gpt/osnew.svg"
            alt=""
            className=" h-auto object-contain inline-block w-[30%] md:w-[13%] max-w-[160px] md:max-w-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8EF43] rounded-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default MastermindDarkUkNavbar;
