import { useState, useEffect } from "react";

const VoucherPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup after a brief delay when component mounts
    const showTimer = setTimeout(() => {
      setShowPopup(true);
    }, 1000); // 1 second delay

    // Hide popup after 5 seconds of being shown
    const hideTimer = setTimeout(() => {
      setShowPopup(false);
    }, 6000); // 1 second delay + 5 seconds display = 6 seconds total

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const closePopup = () => {
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 ">
      <div className="bg-white rounded-2xl max-w-md w-full mx-4 relative overflow-hidden">
        {/* Close button */}
        <button
          onClick={closePopup}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Popup Content */}
        <div className="p-8 text-center">
          {/* Party Icon */}
          <div className="text-6xl mb-4">🎉</div>

          {/* Header */}
          <h2 className="text-3xl font-bold text-gray-800 mb-2 font-mackinac">
            Congratulations!
          </h2>

          {/* Sub Header */}
          <p className="text-xl text-gray-600 mb-4 font-figtree">
            Voucher successfully applied!
          </p>

          {/* Body Text */}
          <p className="text-gray-700 mb-6 font-figtree">
            You&apos;ve unlocked this premium course
          </p>

          {/* Button Section */}
          <div className="bg-[#faff00]  text-black font-medium px-8 py-4 rounded-xl text-lg mb-4 transition-all hover:scale-105 mx-auto block shadow-lg hover:shadow-xl">
            <div className="">
              <div className="flex items-center justify-center mb-2">
                <span className="text-2xl mr-2">✨</span>
                <span className="text-2xl font-medium font-figtree">
                  ABSOLUTELY FREE
                </span>
                <span className="text-2xl ml-2">✨</span>
              </div>
              <p className="text-xl font-figtree">Worth ₹4,999</p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex items-center justify-center text-gray-700 mb-4">
            <span className="text-2xl mr-2">🎓</span>
            <p className="text-lg font-figtree">
              Continue to secure your access!
            </p>
            <span className="text-2xl ml-2">🚀</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoucherPopup;
