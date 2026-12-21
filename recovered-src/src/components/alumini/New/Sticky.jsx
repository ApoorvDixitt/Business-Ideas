import { useState, useEffect } from "react";
import ReachOutToAlumni from "../Reach";
import { setupStickyVisibility } from "../../../utils/stickyUtils";

const AlumSticky = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const cleanup = setupStickyVisibility({ scrollThreshold: 300 }, setShowSticky);
    return cleanup;
  }, []);

  useEffect(() => {
    document.body.style.paddingBottom = showSticky ? "110px" : "0";
    return () => {
      document.body.style.paddingBottom = "0";
    };
  }, [showSticky]);

  const handleRequestCall = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      {showSticky && (
        <>
          {/* Desktop — same shell as shared/WorkshopSticky */}
          <div className="hidden md:block fixed bottom-0 left-0 w-full bg-black/60 backdrop-blur-md border-t border-white/40 shadow-lg z-50 font-fira-sans">
            <div className="w-[90%] md:w-[80%] mx-auto py-4 flex items-center justify-between gap-6">
              <div className="text-left min-w-0 flex-1">
                <h2 className="text-[22px] lg:text-[28px] font-medium text-white leading-tight">
                  Curious about someone with a similar journey?
                </h2>
                <p className="text-base text-white/80 mt-1">
                  We&apos;ll bridge your connection!
                </p>
              </div>
              <button
                type="button"
                onClick={handleRequestCall}
                className="shrink-0 bg-[#B8EF43] hover:bg-lime-300 text-black font-normal px-5 py-[10px] w-full max-w-[213px] md:w-[213px] rounded-[2px] transition-all duration-300 ease-in-out shadow-lg hover:shadow-[0_8px_16px_-4px_rgba(184,239,67,0.4),_8px_8px_16px_-4px_rgba(184,239,67,0.4),_-8px_8px_16px_-4px_rgba(184,239,67,0.4)] text-base whitespace-nowrap"
              >
                Request 1v1 call
              </button>
            </div>
          </div>

          {/* Mobile — same shell as WorkshopSticky mobile */}
          <div className="md:hidden fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-md border-t border-white/30 shadow-lg z-50 font-fira-sans">
            <div className="w-full px-4 py-3 flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-medium text-white leading-tight line-clamp-2">
                  Curious about someone with a similar journey?
                </p>
                <p className="text-[10px] text-white/70 mt-0.5 line-clamp-1">
                  We&apos;ll bridge your connection!
                </p>
              </div>
              <button
                type="button"
                onClick={handleRequestCall}
                className="shrink-0 bg-[#B8EF43] hover:bg-lime-300 active:bg-lime-400 text-black font-semibold px-3 py-2 rounded-[2px] transition-all duration-200 shadow-lg text-xs whitespace-nowrap"
              >
                Request 1v1 call
              </button>
            </div>
          </div>
        </>
      )}

      <ReachOutToAlumni isOpen={showPopup} onClose={handleClosePopup} />
    </>
  );
};

export default AlumSticky;
