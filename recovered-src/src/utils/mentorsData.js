/**
 * Centralized Mentors Data
 * All mentor information in one place to avoid duplication across components
 */

export const mentorsData = [
  {
    id: "kvs-dileep",
    name: "KVS Dileep",
    role: "Head of AI Initiatives",
    company: "Outskill",
    companyLogo:
      "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osm.svg",
    image: "/bootcamp/dil.png",
    alternateImage: "/mdil.png",
    logoWidth: "78px",
    logoHeight: "17px",
    invertLogo: false,
  },
  {
    id: "siddharth",
    name: "Siddharth",
    role: "Head of Product",
    company: "Outskill",
    companyLogo:
      "https://d31bwppm8yl9g2.cloudfront.net/learner/outskill/osm.svg",
    image: "/mastermind/sidmm.webp",
    alternateImage: "/sidm.png",
    logoWidth: "78px",
    logoHeight: "17px",
    invertLogo: false,
  },
  {
    id: "raghuveer-nishthala",
    name: "Raghuveer Nishthala",
    role: "Brand Marketer",
    company: "Unacademy",
    companyLogo: "/accelerator/raghu.png",
    image: "/mastermind/raghumm.webp",
    logoWidth: "48px",
    logoHeight: "17px",
    invertLogo: true,
  },
  {
    id: "priyanku-sarmah",
    name: "Priyanku Sarmah",
    role: "Visual Art Director",
    company: "Samurai",
    companyLogo: "/mc3.svg",
    image: "/aigf/aigfm3.webp",
    alternateImage: "/mhp.webp",
    logoWidth: "78px",
    logoHeight: "17px",
    invertLogo: true,
  },
  {
    id: "divij-bajaj",
    name: "Divij Bajaj",
    role: "Data & Applied Scientist",
    company: "Microsoft",
    companyLogo: "/micro.svg",
    image: "/aigf/aigfm5.webp",
    alternateImage: "/men8.svg",
    logoWidth: "73px",
    logoHeight: "16px",
    invertLogo: true,
  },
  {
    id: "krishna-kumar",
    name: "Krishna Kumar",
    role: "Co-Founder & CEO",
    company: "GreenPepper",
    image: "/bootcamp/newm5.webp",
    logoWidth: "30px",
    logoHeight: "30px",
  },
  {
    id: "simran-anand",
    name: "Simran Anand",
    role: "Senior ML Engineer",
    company: "Bosch",
    companyLogo: "/aigf/bosch.png",
    image: "/bootcamp/newm3.webp",
    logoWidth: "120px",
    logoHeight: "30px",
    invertLogo: false,
  },
  {
    id: "matthew-cohn",
    name: "Matthew Cohn",
    role: "Founder",
    company: "FutureFlow AI",
    image: "/bootcamp/newm6.webp",
    logoWidth: "30px",
    logoHeight: "30px",
  },
  {
    id: "jitesh-dugar",
    name: "Jitesh Dugar",
    role: "Founder",
    company: "Mediajade",
    image: "/bootcamp/newm2.webp",
    logoWidth: "40px",
    logoHeight: "35px",
  },
  {
    id: "shantanu-tungare",
    name: "Shantanu Tungare",
    role: "AI Film maker",
    company: "Bulb Chamka",
    image: "/bootcamp/newm1.webp",
    logoWidth: "100px",
    logoHeight: "30px",
  },
  {
    id: "aman-sharma",
    name: "Aman Sharma",
    role: "Co-Founder & CEO",
    company: "FlowScale.AI",
    image: "/bootcamp/newm4.webp",
  },
  {
    id: "sagar-kalbande",
    name: "Sagar Kalbande",
    role: "EX AI researcher",
    company: "Qualcomm",
    image: "/aigf/aigfm2.webp",
    alternateImage: "/mhs.webp",
  },
  {
    id: "vaibhav-sisinty",
    name: "Vaibhav Sisinty",
    role: "Founder",
    company: "GrowthSchool",
    image: "/mhv.webp",
  },
  {
    id: "ritesh-hegde",
    name: "Ritesh Hegde",
    role: "Founder & CEO",
    company: "Ritz7.com",
    image: "/bootcamp/newm8.webp",
  },
  {
    id: "amr-tahtawi",
    name: "Amr Tahtawi",
    role: "Art Director",
    company: "Arizona State University",
    image: "/bootcamp/newm7.webp",
  },
  {
    id: "ramanathan-r",
    name: "Ramanathan R",
    role: "Data Science, Machine Learning, GenAI",
    company: "Outskill",
    companyLogo: "/aief/ose11.png",
    image: "/aief/osengf1.webp",
    logoWidth: "57px",
    logoHeight: "50px",
    invertLogo: true,
  },
  {
    id: "vishnuvardhan-bkm",
    name: "Vishnuvardhan B K M",
    role: "Seasoned Software Leader",
    company: "Outskill",
    companyLogo: "/aief/ose11.png",
    image: "/aief/osengf3.webp",
    logoWidth: "57px",
    logoHeight: "50px",
    invertLogo: true,
  },
  {
    id: "ishan-dutta",
    name: "Ishan Dutta",
    role: "MLE II @ Ex - NVidia",
    company: "NVidia",
    companyLogo: "/aief/nvidia.png",
    image: "/aief/osengf4.webp",
    logoWidth: "112px",
    logoHeight: "25px",
    invertLogo: true,
  },
  {
    id: "akhil-kumar-alampally",
    name: "Akhil Kumar Alampally",
    role: "Software Developer",
    company: "Amazon",
    companyLogo: "/engacc/akhilc.png",
    image: "/engacc/akhil.webp",
    logoWidth: "158px",
    logoHeight: "27px",
    invertLogo: false,
  },
  {
    id: "paras-madan",
    name: "Paras Madan",
    role: "AI Engineer",
    company: "Athena Intelligence",
    companyLogo: "/engacc/athc.webp",
    image: "/engacc/paras.webp",
    logoWidth: "68px",
    logoHeight: "67px",
    invertLogo: true,
  },
];

/**
 * Get mentors by their IDs
 * @param {string[]} ids - Array of mentor IDs
 * @returns {Array} Array of mentor objects
 */
export const getMentorsByIds = (ids) => {
  return mentorsData.filter((mentor) => ids.includes(mentor.id));
};

/**
 * Get all mentors
 * @returns {Array} Array of all mentor objects
 */
export const getAllMentors = () => {
  return mentorsData;
};

/**
 * Predefined mentor groups for different pages
 */
export const mentorGroups = {
  generalist: [
    "priyanku-sarmah",
    "divij-bajaj",
    "krishna-kumar",
    "simran-anand",
    "matthew-cohn",
    "jitesh-dugar",
    "shantanu-tungare",
    "aman-sharma",
    "raghuveer-nishthala",
  ],
  mastermind: [
    "shantanu-tungare",
    "kvs-dileep",
    "siddharth",
    "raghuveer-nishthala",
    "priyanku-sarmah",
  ],
  bootcamp: [
    "sagar-kalbande",
    "priyanku-sarmah",
    "divij-bajaj",
    "shantanu-tungare",
    "ritesh-hegde",
    "amr-tahtawi",
    "matthew-cohn",
    "krishna-kumar",
    "aman-sharma",
    "simran-anand",
    "jitesh-dugar",
    "kvs-dileep",
  ],
  engineers: ["ramanathan-r", "vishnuvardhan-bkm", "ishan-dutta"],
  /** 6-month AI Engineering Fellowship page (/6-month-ai-engineering-fellowship) */
  engineerFellowship: [
    "raghuveer-nishthala",
    "priyanku-sarmah",
    "divij-bajaj",
    "krishna-kumar",
    "simran-anand",
    "matthew-cohn",
    "jitesh-dugar",
    "shantanu-tungare",
    "aman-sharma",
    "ramanathan-r",
    "vishnuvardhan-bkm",
    "ishan-dutta",
  ],
  engineersWorkshop: ["kvs-dileep", "siddharth", "ishan-dutta"],
  engineersAccelerator: [
    "ishan-dutta",
    "kvs-dileep",
    "siddharth",
    "akhil-kumar-alampally",
    "divij-bajaj",
    "paras-madan",
  ],
  generalistOld: ["sagar-kalbande", "priyanku-sarmah", "divij-bajaj"],
  engineersHero: ["priyanku-sarmah", "sagar-kalbande", "vaibhav-sisinty"],
  engineerHeroSimple: ["divij-bajaj", "priyanku-sarmah"],
  mastermindHero: ["divij-bajaj", "priyanku-sarmah", "sagar-kalbande"],
  workshopHero: ["siddharth", "sagar-kalbande", "kvs-dileep"],
};
