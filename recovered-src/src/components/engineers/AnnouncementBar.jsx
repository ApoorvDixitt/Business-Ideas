import Marquee from "react-fast-marquee";

const AnnouncementBar = () => {
  return (
    <div className="w-full bg-[#E53935] py-2.5 overflow-hidden">
      <Marquee gradient={false} speed={50} pauseOnHover={true}>
        {[...Array(6)].map((_, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="text-white font-medium text-base md:text-xl  whitespace-nowrap">
              {/* <span className="ml-2 font-bold">FREE</span> */}
              <span className="ml-2">New Year Sale</span>
              <span className="ml-2">🎁</span>
              <span className=" opacity-90 ml-2">100% OFF</span>

            </span>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default AnnouncementBar;

