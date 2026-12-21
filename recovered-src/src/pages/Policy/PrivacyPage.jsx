import { Helmet } from "react-helmet";
import Privacy from "../../components/Privacy";
// import { trackPageView } from "../../utils/analytics";
// import { useEffect } from "react";

const PrivacyPage = () => {
  //  useEffect(() => {
  //     trackPageView();
  //   }, []);
  return (
    <div className="font-fira-sans">
      <Helmet>
        <link rel="canonical" href="https://www.outskill.com/privacy-policy" />
      </Helmet>
      <Privacy />
    </div>
  );
};

export default PrivacyPage;
