import { useState } from "react";
import PartnershipForm from "./Form";

export default function Hero() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="relative w-full h-[600px] md:h-screen overflow-hidden font-fira-sans">
        <div
          className="absolute inset-0 bg-cover bg-center bg-[url('/partnerships/partnermob.webp')] md:bg-[url('/partnerships/partnerdesk.webp')]"
          aria-hidden
        />
      

        {/* 153px side rails + vertical borders (matches other heroes) */}
        <div className="relative z-10 flex h-full w-[90%] md:w-auto mx-auto md:mx-[153px] border-l border-r border-white/20">
          {/* 60px horizontal inset + vertical spacing between headline / sub / CTA */}
          <div className="flex flex-1 flex-col items-center justify-center text-center px-4 md:px-[60px] py-10 md:py-16 space-y-[20px]">
            <h1 className="text-[30px] md:text-[40px] font-medium text-white leading-tight max-w-4xl">
              Monetise your Distribution
              <br />
              <span className="block">by Partnering with Outskill</span>
            </h1>

            <p className="text-[12px] md:text-[18px] font-normal text-white/50 max-w-[700px] leading-relaxed">
              Join a growing ecosystem of 1500+ creators & partners bringing
              world-class AI education to their community, backed by mentors from
              Google, Amazon, & OpenAI.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 w-full max-w-3xl mx-auto">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-[251px] max-w-full rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base shrink-0"
              >
                Apply Now
              </button>

              <div className="hidden md:block h-8 w-px bg-white/30 shrink-0" />

              <p className="text-white/60 text-sm font-normal md:text-left leading-relaxed max-w-[300px]">
                Our team will review your application &amp; reach out to you in
                24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {isOpen && <PartnershipForm onClose={() => setIsOpen(false)} />}
    </>
  );
}
