import EngineerFaq from "../components/engineers/EngineerFaq";
import EngineerTools from "../components/engineers/EngineerTools";
import EngineerWho from "../components/engineers/EngineerWho";
import EngineerWhoMobile from "../components/engineers/EngineerWhoMobile";
import MasterBrand from "../components/mastermind/MasterBrands";
import MasterMarquee from "../components/mastermind/MasterMarquee";
import Slider from "../components/mastermind/MasterSlider";
import MasterStickyAds from "../components/mastermind/MasterStickyAds";
import MasterTest from "../components/mastermind/MasterTest";
import StaticAIEngineeringTimer from "../components/engineers/workshop/EngTimerV3";
// import Seats from "../components/mastermind/Seats";
import EngWorkMentor from "../components/generalist/EngWorkMentor";
import EngineerWorkshopHero from "../components/engineers/EngineerWorkshopHero";
import WorkshopCurr from "../components/engineers/WorkshopCurriculum";
import VoucherPopup from "../components/engineers/workshop/Popup";
import AnnouncementBar from "../components/engineers/AnnouncementBar";
import { EngineerWorkshopScheduleProvider } from "../context/EngineerWorkshopScheduleContext";
import { useEffect, useState } from "react";

const EngineerWorkshopV3 = () => {
  const [showAnnouncementBar, setShowAnnouncementBar] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const currentUrl = window.location.href;
      if (currentUrl.includes("engineer-workshop-v3")) {
        setShowAnnouncementBar(true);
      }
    }
  }, []);
  const showVoucherPopup =
    typeof window !== "undefined" &&
    window.location.pathname.includes("engineer-workshop-blinkit");



  return (
    <EngineerWorkshopScheduleProvider>
      {showAnnouncementBar && <AnnouncementBar />}
      <EngineerWorkshopHero />
      <MasterBrand />
      <MasterMarquee />
      <Slider />
      <div className="hidden md:block">
        <EngineerWho />
      </div>
      <div className="block md:hidden">
        <EngineerWhoMobile />
      </div>
      <WorkshopCurr />
      <EngineerTools />
      <MasterTest />
      <EngWorkMentor />
      {/* <Seats /> */}
      <StaticAIEngineeringTimer />
      <EngineerFaq />
      <MasterStickyAds />
      {showVoucherPopup && <VoucherPopup />}
    </EngineerWorkshopScheduleProvider>
  );
};

export default EngineerWorkshopV3;
