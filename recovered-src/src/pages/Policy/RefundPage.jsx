import { Helmet } from "react-helmet";
import Refund from "../../components/Refund";
// import { trackPageView } from "../../utils/analytics";
// import { useEffect } from "react";

const RefundPage = () => {
  //  useEffect(() => {
  //     trackPageView();
  //   }, []);
  return (
    <div className="font-fira-sans">
      <Helmet>
        <link rel="canonical" href="https://www.outskill.com/refund-policy" />
      </Helmet>
      <Refund />
    </div>
  );
};

export default RefundPage;
