import { Helmet } from "react-helmet";
import { Nav } from "../../../components/v4/homepage/Nav";
import { Footer } from "../../../components/v4/homepage/Footer";
import { PeopleHero } from "../../../components/v4/people/PeopleHero";
import { PeopleStats } from "../../../components/v4/people/PeopleStats";
import { PeopleMission } from "../../../components/v4/people/PeopleMission";
import { PeopleValues } from "../../../components/v4/people/PeopleValues";
import { PeopleHowWeWork } from "../../../components/v4/people/PeopleHowWeWork";
// import { PeopleFoundingTeam } from "../../../components/v4/people/PeoplePeople"; // "Our leadership" section, hidden for now
import { PeopleLife } from "../../../components/v4/people/PeopleLife";

export default function People() {
  return (
    <div className="bg-white font-fira-sans">
      <Helmet>
        <title>About Us | Outskill</title>
        <meta name="description" content="Meet Vaibhav Sisinty and the team behind Outskill. Explore the mission, values, and culture shaping practical AI education for learners around the world." />
        <meta property="og:title" content="About Us | Outskill" />
        <meta property="og:description" content="Meet Vaibhav Sisinty and the team behind Outskill. Explore the mission, values, and culture shaping practical AI education for learners around the world." />
        <meta property="og:image" content="https://www.outskill.com/og/og-careers.jpg" />
        <meta property="og:url" content="https://www.outskill.com/about" />
        <link rel="canonical" href="https://www.outskill.com/about" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | Outskill" />
        <meta name="twitter:description" content="Meet Vaibhav Sisinty and the team behind Outskill. Explore the mission, values, and culture shaping practical AI education for learners around the world." />
        <meta name="twitter:image" content="https://www.outskill.com/og/og-careers.jpg" />
      </Helmet>
      <Nav forceDark />
      <PeopleHero
        headline={<>Meet the team<br />behind Outskill</>}
        sub="Get to know how we work and what inspires us."
      />
      <PeopleStats />
      <PeopleMission />
      <PeopleValues />
      <PeopleHowWeWork />
      {/* "Our leadership" section hidden for now. Restore: uncomment the import above and this line. */}
      {/* <PeopleFoundingTeam /> */}
      <PeopleLife />
      <Footer />
    </div>
  );
}
