const MasterBrand = () => {
  const brands = [
    { name: "Uber", logo: "/mb1.svg" },
    { name: "Shiprocket", logo: "/mb2.svg" },
    { name: "Domino's", logo: "/mb3.svg" },
    { name: "Aditya Birla Group", logo: "/mb4.svg" },
    { name: "Shell", logo: "/mb5.svg" },
    { name: "Tata Communications", logo: "/mb7.svg" },
    { name: "Fresenius Medical Care", logo: "/mb8.svg" },
  ];

  return (
    <div className="w-full py-10 sm:py-20">
      <div className="w-[90%] sm:w-4/5 mx-auto">
        <div className=" mb-8">
          <h3 className="text-sm font-figtree font-medium text-gray-600">
            PAST CORPORATE TRAININGS
          </h3>
          <h2 className="text-2xl sm:text-3xl font-mackinac font-medium mt-2">
            100+ Professionals trained from brands like
          </h2>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {brands.map((brand, index) => (
            <img
              key={index}
              src={brand.logo}
              alt={brand.name}
              className="w-full h-full md:h-[104px] object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MasterBrand;
