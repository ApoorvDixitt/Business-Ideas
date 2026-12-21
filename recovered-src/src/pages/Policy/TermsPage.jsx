import { Helmet } from "react-helmet";
import Terms from "../../components/Terms";
// import { trackPageView } from "../../utils/analytics";
// import { useEffect } from "react";

const TermsPage = () => {
  //  useEffect(() => {
  //     trackPageView();
  //   }, []);
  return (
    <div className="font-fira-sans">
      <Helmet>
        <link rel="canonical" href="https://www.outskill.com/terms-and-conditions" />
      </Helmet>
      <Terms />
    </div>
  );
};

export default TermsPage;
