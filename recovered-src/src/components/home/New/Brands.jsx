import { useLocation } from "react-router-dom";

const BusinessBrands = () => {
  const { pathname } = useLocation();
  const isHomeRoute =
    pathname === "/" ||
    pathname === "/6-month-ai-generalist-fellowship" ||
    pathname === "/6-month-ai-engineering" ||
    pathname === "/2-day-ai-mastermind" ||
    pathname === "/mastermind-dark-uk" ||
    pathname === "/ai-tools-deepdive" ||
    pathname === "/ai-generalist-bootcamp" ||
  pathname === "/ai-accelerator" || pathname === "/engineering-accelerator" ||
    pathname === "/business";

  const containerClass = isHomeRoute
    ? "w-full"
    : "w-[90%] md:w-[80%] mx-auto mb-12 md:mb-0";
  const brands = [
    {
      name: "Uber",
      logo: "/home/nbs1.png",
      mobileW: 80,
      mobileH: 40,
      desktopW: 120,
      desktopH: 60,
    },
    {
      name: "Shiprocket",
      logo: "/home/nbs2.png",
      mobileW: 85,
      mobileH: 45,
      desktopW: 130,
      desktopH: 65,
    },
    {
      name: "Shell",
      logo: "/home/shellnew.svg",
      mobileW: 50,
      mobileH: 50,
      desktopW: 60,
      desktopH: 60,
    },
    {
      name: "Domino's",
      logo: "/home/nbs3.png",
      mobileW: 70,
      mobileH: 40,
      desktopW: 80,
      desktopH: 50,
    },
    {
      name: "Aditya Birla Group",
      logo: "/home/nbs4.png",
      mobileW: 70,
      mobileH: 30,
      desktopW: 150,
      desktopH: 80,
    },
    {
      name: "Medical Care",
      logo: "/home/nbs6.png",
      mobileW: 75,
      mobileH: 55,
      desktopW: 160,
      desktopH: 90,
    },
    {
      name: "Tata Communications",
      logo: "/home/nbs7.png",
      mobileW: 140,
      mobileH: 65,
      desktopW: 250,
      desktopH: 100,
    },
  ];

  // Split brands into two rows: first 4, then 3
  const firstRow = brands.slice(0, 4);
  const secondRow = brands.slice(4, 7);

  return (
    <div className={`${containerClass} mt-10 pt-0 py-10`}>
      <div className="w-full mx-auto">
        <h3 className="text-base font-medium text-white mb-8">
          Brands in Collaboration
        </h3>

        {/* Mobile: Two flex rows (4+3), Desktop: Single flex row */}
        <div className="px-0">
          {/* Mobile: Two separate rows */}
          <div className="md:hidden flex flex-col gap-4">
            {/* First Row - 4 brands */}
            <div className="flex gap-4 justify-center items-center">
              {firstRow.map((brand, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center"
                  style={{
                    width: "calc(25% - 12px)",
                  }}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="object-contain grayscale"
                    style={{
                      width: `${brand.mobileW}px`,
                      height: `${brand.mobileH}px`,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Second Row - 3 brands */}
            <div className="flex gap-4 ">
              {secondRow.map((brand, index) => (
                <div
                  key={index + 4}
                  className="flex items-center justify-center"
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="object-contain grayscale"
                    style={{
                      width: `${brand.mobileW}px`,
                      height: `${brand.mobileH}px`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: Single flex row with all brands */}
          <div className="hidden md:flex gap-8 justify-start items-center">
            {brands.map((brand, index) => (
              <div key={index} className="flex items-center justify-center">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="object-contain grayscale"
                  style={{
                    width: `${brand.desktopW}px`,
                    height: `${brand.desktopH}px`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessBrands;
