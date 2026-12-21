import { useState } from "react";
import PropTypes from "prop-types";

export default function CodingPopup({ onClose }) {
  const [showPopup, setShowPopup] = useState(true);

  const handleClose = () => {
    setShowPopup(false);
    if (onClose) onClose();
  };

  function getUtmParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const utms = [];
    urlParams.forEach((value, key) => {
      if (key.startsWith("utm_"))
        utms.push(`${key}=${encodeURIComponent(value)}`);
    });
    return utms.join("&");
  }

  function appendUtmParams(baseUrl) {
    const utmString = getUtmParams();
    if (!utmString) return baseUrl;
    return baseUrl.includes("?")
      ? `${baseUrl}&${utmString}`
      : `${baseUrl}?${utmString}`;
  }

  // Check current page URL
  const isEngineerWorkshopGpay = window.location.pathname.includes(
    "engineer-workshop-gpay"
  );
  const isEngineerWorkshopV7 = window.location.pathname.includes(
    "engineer-workshop-zomato"
  );
  const isEngineerWorkshopV9 = window.location.pathname.includes(
    "engineer-workshop-zepto"
  );
  const isEngineerWorkshopV8 = window.location.pathname.includes(
    "engineer-workshop-swiggy"
  );
  const isEngineerWorkshopV10 = window.location.pathname.includes(
    "engineer-workshop-blinkit"
  );
  const isEngineerWorkshopUSA = window.location.pathname.includes(
    "engineer-workshop-usa"
  );
  const isEngineerWorkshopUK = window.location.pathname.includes(
    "engineer-workshop-uk"
  );
  const isEngineerWorkshopQuora = window.location.pathname.includes(
    "engineer-workshop-quora"
  );

  // Set forms based on current page
  const getFormUrls = () => {
    if (isEngineerWorkshopGpay) {
      return {
        yesForm: "https://applications.outskill.com/2021/15896",
        noForm: "https://applications.outskill.com/2021/15929",
      };
    }
    if (isEngineerWorkshopV7) {
      return {
        yesForm: "https://applications.outskill.com/2021/16226",
        noForm: "https://applications.outskill.com/2021/16259",
      };
    }
    if (isEngineerWorkshopV8) {
      return {
        yesForm: "https://applications.outskill.com/2021/16292",
        noForm: "https://applications.outskill.com/2021/16294",
      };
    }
    if (isEngineerWorkshopV9) {
      return {
        yesForm: "https://applications.outskill.com/2021/16293",
        noForm: "https://applications.outskill.com/2021/16295",
      };
    }
    if (isEngineerWorkshopV10) {
      return {
        yesForm: "https://applications.outskill.com/2021/16361",
        noForm: "https://applications.outskill.com/2021/16362",
      };
    }
    if (isEngineerWorkshopUSA) {
      return {
        yesForm: "https://applications.outskill.com/2021/17414",
        noForm: "https://applications.outskill.com/2021/17480",
      };
    }
    if (isEngineerWorkshopUK) {
      return {
        yesForm: "https://applications.outskill.com/2021/17513",
        noForm: "https://applications.outskill.com/2021/17546",
      };
    }
    if (isEngineerWorkshopQuora) {
      return {
        yesForm: "https://applications.outskill.com/2021/17711",
        noForm: "https://applications.outskill.com/2021/17712",
      };
    }

    // Default forms (original)
    return {
      yesForm: "https://applications.outskill.com/2021/14081",
      noForm: "https://applications.outskill.com/2021/15302",
    };
  };

  const handleYes = () => {
    const { yesForm } = getFormUrls();
    const url = appendUtmParams(yesForm);
    window.open(url);
    handleClose();
  };

  const handleNo = () => {
    const { noForm } = getFormUrls();
    const url = appendUtmParams(noForm);
    window.open(url);
    handleClose();
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white border p-8 max-w-md w-full text-center">
        <h2 className="text-2xl font-medium font-mackinac text-black mb-8">
          Do you know coding?
        </h2>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleYes}
            className="px-8 py-3 text-black font-medium border border-black"
            style={{ backgroundColor: "#EEFE05" }}
          >
            YES
          </button>

          <button
            onClick={handleNo}
            className="px-8 py-3 text-black font-medium border border-black"
            style={{ backgroundColor: "#EEFE05" }}
          >
            NO
          </button>
        </div>
      </div>
    </div>
  );
}

CodingPopup.propTypes = {
  onClose: PropTypes.func,
};
