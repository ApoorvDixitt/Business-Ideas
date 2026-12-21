import { Helmet } from "react-helmet";
import Contact from "../../components/Contact";

const ContactPage = () => {
  return (
    <div className="font-fira-sans">
      <Helmet>
        <title>Contact Outskill | Learner Support &amp; Assistance</title>
        <meta name="description" content="Contact Outskill for support with your learning experience. Find our support email and phone number, and get in touch with the team for assistance." />
        <meta property="og:title" content="Contact Outskill | Learner Support & Assistance" />
        <meta property="og:description" content="Contact Outskill for support with your learning experience. Find our support email and phone number, and get in touch with the team for assistance." />
        <meta property="og:image" content="https://www.outskill.com/home.webp" />
        <meta property="og:url" content="https://www.outskill.com/contact" />
        <link rel="canonical" href="https://www.outskill.com/contact" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Outskill | Learner Support & Assistance" />
        <meta name="twitter:description" content="Contact Outskill for support with your learning experience. Find our support email and phone number, and get in touch with the team for assistance." />
        <meta name="twitter:image" content="https://www.outskill.com/home.webp" />
      </Helmet>
      <Contact />
    </div>
  );
};

export default ContactPage;
