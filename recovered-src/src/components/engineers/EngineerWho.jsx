import { AiOutlineCheck } from "react-icons/ai";

const EngineerWho = () => {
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
    },
    {
      title: "AI & Data Specialists",
      roles: [
        "Data Scientists",
        "Machine Learning Engineers",
        "NLP Specialists",
        "AI Researchers",
      ],
    },
    {
      title: "Tech Leaders",
      roles: [
        "CTOs",
        "Technical Product Managers",
        "Tech Founders",
        "Engineering Managers",
      ],
    },
    {
      title: "Tech Innovators",
      roles: [
        "Startup Founders",
        "Tech Consultants",
        "Tech Entrepreneurs",
        "Product Innovators",
      ],
    },
    {
      title: "AI Enthusiasts & Learners",
      roles: [
        "Tech Hobbyists",
        "Career Transitioners",
        "Self-Taught Programmers",
        "Engineering Students",
      ],
    },
  ];

  return (
    <div
      className={`w-full py-20 ${
        isMastermindPage ? "bg-[#121212]" : "bg-white"
      }`}
    >
      <div className="w-[90%] md:w-4/5 mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <p
            className={`text-sm font-figtree font-medium uppercase tracking-wide mb-2 ${
              isMastermindPage ? "text-white" : "text-gray-500"
            }`}
          >
            Are you the right fit?
          </p>
          <h2
            className={`text-[32px] md:text-[42px] font-medium font-mackinac ${
              isMastermindPage ? "text-white" : "text-black"
            }`}
          >
            Who should take this challenge?
          </h2>
        </div>

        {/* Content Section */}
        <div
          className={`relative h-[487px] w-full border ${
            isMastermindPage ? "border-white/20 rounded-xl" : "border-gray-400"
          }`}
          style={{
            backgroundImage: "url('/who1.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Cards Row */}
          <div className="absolute bottom-10 w-full flex flex-col md:flex-row items-center justify-center px-5 gap-6">
            {categories.map((category, index) => (
              <div key={index} className={`w-[90%] md:w-[18%] `}>
                <h3 className="text-[18px] md:text-[20px] font-medium text-white font-figtree">
                  {category.title}
                </h3>
                <ul className="mt-2 text-[12px] md:text-[16px] text-white ">
                  {category.roles.map((role, roleIndex) => (
                    <li
                      key={roleIndex}
                      className="flex items-center font-figtree font-normal"
                    >
                      <AiOutlineCheck className="text-white mr-2" /> {role}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EngineerWho;
