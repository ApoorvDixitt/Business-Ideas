import Hero from "../../components/alumini/New/Hero";
import Navbar from "../../components/home/New/Navbar";
import { parseJSONToProfiles } from "../../utils/dataParser";
import Directory from "../../components/alumini/DirectoryNew";
// import { trackPageView } from "../../utils/analytics";
import { useEffect, useState } from "react";
import Testimonials from "../../components/home/New/VIdeoSlider";
import Explore from "../../components/alumini/New/Explore";
import Footer from "../../components/home/New/Footer";
import AlumSticky from "../../components/alumini/New/Sticky";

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

const Alumni = () => {
  const [profilesData, setProfilesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // trackPageView();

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

  return (
    <>
      <Navbar />
      <Hero />
      {!loading && <Directory profiles={profilesData} />}
      <Testimonials />
      <Explore />
      <Footer />
      <AlumSticky/>
    </>
  );
};

export default Alumni;
