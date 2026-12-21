import { useEffect, useState } from "react";
import PartnerBenefits from "../../components/partnerships/Benefits";
import Hero from "../../components/partnerships/Hero";
import TrustedPartners from "../../components/partnerships/Trusted";
// import { trackPageView } from "../../utils/analytics";
import Navbar from "../../components/home/New/Navbar";
import What from "../../components/partnerships/What";
import Who from "../../components/partnerships/Who";
import Steps from "../../components/partnerships/Steps";
import Product from "../../components/partnerships/Product";
import WhyJoin from "../../components/partnerships/Why";
import InfluencerSection from "../../components/home/New/InfluencerSection";
import Mentors from "../../components/home/New/Mentors";
import PartnerCTA from "../../components/partnerships/Cta";
import Footer from "../../components/home/New/Footer";
import Directory from "../../components/alumini/DirectoryNew";
import { parseJSONToProfiles } from "../../utils/dataParser";


// Fallback profile data in case JSON loading fails
const fallbackProfiles = Array(6).fill({
  name: "Shanshank Mukherjee",
  cohort: "AIGF Cohort 1",
  title: "Software Developer",
  company: "Atlassian",
  location: "Netherlands",
  experience: "5+ Years",
  languages: ["English", "French", "Bengali"],
  consulting: "Open for Consulting",
  imageUrl: "/default-profile.jpg",
  linkedin: "https://linkedin.com",
});

const Partnerships = () => {

    const [profilesData, setProfilesData] = useState([]);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
  
      // Load profiles from JSON
      const loadProfiles = async () => {
        try {
          const profiles = await parseJSONToProfiles();
          if (profiles && profiles.length > 0) {
            setProfilesData(profiles);
          } else {
            setProfilesData(fallbackProfiles);
          }
        } catch (error) {
          console.error("Error loading profiles:", error);
          setProfilesData(fallbackProfiles);
        } finally {
          setLoading(false);
        }
      };
  
      loadProfiles();
    }, []);

//  useEffect(() => {
//    trackPageView();
//  }, []);


  return (
    <>
      <Navbar />
      <Hero />
      <TrustedPartners />
      <WhyJoin />
      <What />
      <PartnerBenefits />
      <Who />
      <Steps />
      <Product />
      {!loading && <Directory profiles={profilesData} variant="dark"/>}
      <Mentors />
      <InfluencerSection />
      <PartnerCTA />
      <Footer />
    </>
  );
};

export default Partnerships;
