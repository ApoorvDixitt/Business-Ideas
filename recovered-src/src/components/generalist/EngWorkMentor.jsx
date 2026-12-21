import { useEffect, useState } from "react";

const EngWorkMentor = () => {
  const mentors2 = [
    {
      name: "Ishan Dutta",
      role: "MLE II @ Ex - NVidia",
      companyLogo: "Nvidia",
      image: "https://d31bwppm8yl9g2.cloudfront.net/learner/gs/ishan.svg",
      logoWidth: "100px",
      logoHeight: "21px",
    },
    {
      name: "Sidharth",
      role: "Head of Product",
      companyLogo: "Outskill",
      image: "/sidd.png",
      logoWidth: "61px",
      logoHeight: "31px",
    },
    {
      name: "KVS Dileep",
      role: "Head of AI Initiatives",
      companyLogo: "Outskill",
      image: "/ddil.png",
      logoWidth: "98px",
      logoHeight: "27px",
    },
  ];

  const mentors2WithoutSagar = [
    {
      name: "Sidharth",
      role: "Head of Product",
      companyLogo: "Outskill",
      image: "/sidd.png",
      logoWidth: "61px",
      logoHeight: "31px",
    },
    {
      name: "KVS Dileep",
      role: "Head of AI Initiatives",
      companyLogo: "Outskill",
      image: "/ddil.png",
      logoWidth: "98px",
      logoHeight: "27px",
    },
  ];

  const [currentMentors, setCurrentMentors] = useState(mentors2WithoutSagar);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = window.location.href.toLowerCase();

      // Check for v3 - show all 3 mentors including Sagar
      if (url.includes("engineer-workshop-v3")) {
        setCurrentMentors(mentors2);
      }
      // Check for v2 - hide Sagar
      else if (url.includes("engineer-workshop-v2")) {
        setCurrentMentors(mentors2WithoutSagar);
      } else if (url.includes("engineer-workshop-v4")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-v5")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-zomato")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-swiggy")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-usa")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-uk")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-zepto")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-blinkit")) {
        setCurrentMentors(mentors2);
      } else if (url.includes("engineer-workshop-quora")) {
        setCurrentMentors(mentors2);
      }
      // Default case - hide Sagar
      else {
        setCurrentMentors(mentors2WithoutSagar);
      }
    }
  }, []);

  return (
    <section className="w-full bg-white py-10">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <p className="text-base font-medium text-gray-600 uppercase tracking-wider mb-2">
            Expert-Led Learning
          </p>
          <h2 className="text-[30px] md:text-[36px] font-mackinac text-black font-medium">
            Learn from the Top 1% in AI
          </h2>
        </div>

        {/* Mentors Grid */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide md:flex md:flex-wrap md:justify-center">
          {currentMentors.map((mentor, index) => (
            <div
              key={index}
              className="border border-gray-300 p-4 flex-shrink-0 flex flex-col items-start text-left w-[240px] md:w-[240px]"
            >
              <div className="w-full aspect-square overflow-hidden mb-4 border">
                <img
                  src={mentor.image || "/placeholder.svg"}
                  alt={mentor.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-[16px] font-medium text-black font-figtree">
                {mentor.name}
              </h3>
              <p className="text-sm text-gray-600 font-normal mb-4">
                {mentor.role}
              </p>
              <div className="mt-auto">
                <p className="text-xl text-gray-600 font-normal mb-4">
                  {mentor.companyLogo}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngWorkMentor;
