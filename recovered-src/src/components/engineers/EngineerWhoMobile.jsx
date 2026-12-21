import { AiOutlineCheck } from "react-icons/ai";

const EngineerWhoMobile = () => {
  const isMastermindPage = window.location.pathname.includes(
    "2-day-ai-engineering-mastermind"
  );

  const categories = [
    {
      title: "Software Professionals",
      roles: [
        "Software Engineers",
        "DevOps Engineers",
        "Backend Developers",
        "Full-Stack Developers",
      ],
      bgImage: "/mw1.webp", // Different background for each card
    },
    {
      title: "AI & Data Specialists",
      roles: [
        "Data Scientists",
        "Machine Learning Engineers",
        "NLP Specialists",
        "AI Researchers",
      ],
      bgImage: "/mw2.webp",
    },
    {
      title: "Tech Leaders",
      roles: [
        "CTOs",
        "Technical Product Managers",
        "Tech Founders",
        "Engineering Managers",
      ],
      bgImage: "/mw3.webp",
    },
    {
      title: "Tech Innovators",
      roles: [
        "Startup Founders",
        "Tech Consultants",
        "Tech Entrepreneurs",
        "Product Innovators",
      ],
      bgImage: "/mw4.webp",
    },
    {
      title: "AI Enthusiasts & Learners",
      roles: [
        "Tech Hobbyists",
        "Career Transitioners",
        "Self-Taught Programmers",
        "Engineering Students",
      ],
      bgImage: "/mw5.webp",
    },
  ];

  return (
    <section
      className={`w-full py-8 block sm:hidden ${
        isMastermindPage ? "bg-[#121212]" : "bg-white"
      }`}
    >
      <div className="w-[90%] mx-auto">
        {/* Heading */}
        <div className="mb-6">
          <p
            className={`text-sm font-medium uppercase tracking-wide mb-2 ${
              isMastermindPage ? "text-white" : "text-gray-500"
            }`}
          >
            are you the right fit?
          </p>
          <h2
            className={`text-[30px] font-mackinac font-normal ${
              isMastermindPage ? "text-white" : "text-black"
            }`}
          >
            Who should take this challenge?
          </h2>
        </div>

        {/* List of Categories */}
        <ul className="space-y-6">
          {categories.map((category, index) => (
            <li
              key={index}
              className={`w-full h-[210px] p-6 text-white border flex flex-col justify-end ${
                isMastermindPage ? "rounded-xl border-white/20" : ""
              }`}
              style={{
                backgroundImage: `url(${category.bgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <h3 className="text-base font-figtree font-medium mb-4">
                {category.title}
              </h3>
              <ul className="space-y-1">
                {category.roles.map((role, roleIndex) => (
                  <li
                    key={roleIndex}
                    className="flex items-center text-sm font-figtree font-normal"
                  >
                    <AiOutlineCheck className="text-white mr-2" />
                    {role}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default EngineerWhoMobile;
