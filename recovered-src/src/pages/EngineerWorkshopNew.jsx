import EngineerFaq from "../components/engineers/EngineerFaq";
import EngineerTools from "../components/engineers/EngineerTools";
import EngineerWho from "../components/engineers/EngineerWho";
import EngineerWhoMobile from "../components/engineers/EngineerWhoMobile";
import MasterBrand from "../components/mastermind/MasterBrands";
import MasterMarquee from "../components/mastermind/MasterMarquee";
import Slider from "../components/mastermind/MasterSlider";
import MasterStickyAds from "../components/mastermind/MasterStickyAds";
import MasterTest from "../components/mastermind/MasterTest";
import StaticAIEngineeringTimer from "../components/engineers/workshop/EngTimer";
// import Seats from "../components/mastermind/Seats";
import EngWorkMentor from "../components/generalist/EngWorkMentor";
import EngineerWorkshopHero from "../components/engineers/EngineerWorkshopHero";
import WorkshopCurr from "../components/engineers/WorkshopCurr";

const EngineerWorkshopNew = () => {
  return (
    <>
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
    </>
  );
};

export default EngineerWorkshopNew;
