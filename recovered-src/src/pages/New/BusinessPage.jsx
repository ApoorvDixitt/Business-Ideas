import { Helmet } from "react-helmet";
import Business from "../../components/home/New/BusinessV2";

const BusinessPage = () => {
  return (
    <>
      <Helmet>
        <title>Outskill for Business: Upskill your Team</title>
        <meta
          name="description"
          content="Elevate your team's skills with Outskill's AI training tailored for businesses. Upskill your team to fuel efficiency and ongoing innovation."
        />
        <style>{`html, body { background-color: #08090A; }`}</style>
      </Helmet>
      <div className="min-h-screen bg-[#08090A]">
        <div className="w-full bg-[#08090A] flex justify-center py-6">
          <img
            src="/home/osnewsvg.svg"
            alt="Outskill"
            width="144"
            height="24"
            className="h-6 w-auto cursor-pointer"
            onClick={() => (window.location.href = "/")}
          />
        </div>
        <Business />
      </div>
    </>
  );
};

export default BusinessPage;
