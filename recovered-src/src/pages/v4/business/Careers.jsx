import { Helmet } from "react-helmet";
import { Nav } from "../../../components/v4/homepage/Nav";
import { Footer } from "../../../components/v4/homepage/Footer";
import { CareersHero } from "../../../components/v4/careers/CareersHero";
import { CareersOpenRoles } from "../../../components/v4/careers/CareersOpenRoles";

export default function Careers() {
  return (
    <div className="bg-white font-fira-sans">
      <Helmet>
        <title>Careers at Outskill | Help Shape AI Education</title>
        <meta name="description" content="Explore career opportunities at Outskill and help more people build practical AI skills. Join a team working to make AI education accessible at scale." />
        <meta property="og:title" content="Careers at Outskill | Help Shape AI Education" />
        <meta property="og:description" content="Explore career opportunities at Outskill and help more people build practical AI skills. Join a team working to make AI education accessible at scale." />
        <meta property="og:image" content="https://www.outskill.com/og/og-careers.jpg" />
        <meta property="og:url" content="https://www.outskill.com/careers" />
        <link rel="canonical" href="https://www.outskill.com/careers" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Careers at Outskill | Help Shape AI Education" />
        <meta name="twitter:description" content="Explore career opportunities at Outskill and help more people build practical AI skills. Join a team working to make AI education accessible at scale." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-careers.jpg" />
      </Helmet>
      <Nav forceDark />
      <CareersHero />
      <CareersOpenRoles />
      <Footer />
    </div>
  );
}
