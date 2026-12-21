import React from "react";
import {
  HiOutlineDocumentText,
  HiOutlinePhone,
  HiOutlineBadgeCheck,
  HiOutlineCreditCard,
  HiOutlineAcademicCap,
} from "react-icons/hi";

const steps = [
  {
    label: "STEP 1",
    title: "Submit the application",
    description:
      "Complete the application by providing the required details about yourself.",
    Icon: HiOutlineDocumentText,
  },
  {
    label: "STEP 2",
    title: "Attend the call",
    description:
      "Join the selection call to discuss your background and goals with our team.",
    Icon: HiOutlinePhone,
  },
  {
    label: "STEP 3",
    title: "Get Shortlisted",
    description:
      "Selected candidates will receive an offer of admission to the program.",
    Icon: HiOutlineBadgeCheck,
  },
  {
    label: "STEP 4",
    title: "Reserve Seat",
    description:
      "Complete the program fee payment via the Secure Your Seat option.",
    Icon: HiOutlineCreditCard,
  },
  {
    label: "STEP 5",
    title: "Start Learning",
    description:
      "Start your program on the designated cohort start date.",
    Icon: HiOutlineAcademicCap,
  },
];

const cardClassName =
  "bg-[#121212] p-6 border border-[#ffffff]/40 rounded-xl flex flex-col items-start gap-6";

function StepCard({ step }) {
  const Icon = step.Icon;
  return (
    <div className={cardClassName}>
      <div className="w-10 h-10 flex items-center justify-center text-[#B8EF43] flex-shrink-0">
        <Icon className="w-8 h-8" />
      </div>
      <div>
        <p className="text-xs font-figtree font-semibold uppercase tracking-wider text-white/60 mb-2">
          {step.label}
        </p>
        <h3 className="text-base md:text-lg font-medium font-mackinac mb-2">
          {step.title}
        </h3>
        <p className="text-[13px] md:text-base font-normal text-gray-400 font-figtree">
          {step.description}
        </p>
      </div>
    </div>
  );
}

const ApplicationProcess = () => {
  return (
    <section className="w-full bg-[#121212] text-white pt-6 sm:pt-10 pb-10 sm:pb-20">
      <div className="w-[90%] md:w-[80%] mx-auto">
        {/* Header - same structure as Eligibility section in Price.jsx */}
        <div className="mb-8">
          {/* <p className="text-sm md:text-base font-medium font-figtree uppercase tracking-wide text-white mb-2">
            
          </p> */}
          <h2 className="text-[28px] sm:text-[42px] font-medium font-mackinac mb-3">
            Application Process
          </h2>
          <p className="text-gray-400 text-sm md:text-xl font-figtree font-normal">
            The application process consists of five simple steps. Upon
            selection, candidates will receive an offer of admission, which
            they can secure by remitting the admission fee.
          </p>
        </div>

        {/* Step cards - 3 in first row, 2 centered in second row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.slice(0, 3).map((step, index) => (
            <StepCard key={index} step={step} />
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-2/3">
            {steps.slice(3, 5).map((step, index) => (
              <StepCard key={index + 3} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplicationProcess;
