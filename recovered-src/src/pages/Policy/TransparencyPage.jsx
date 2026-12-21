import { Helmet } from "react-helmet";
import Transparency from "../../components/Transparency";

const TransparencyPage = () => (
  <div className="font-fira-sans">
    <Helmet>
      <link rel="canonical" href="https://www.outskill.com/transparency-policy" />
    </Helmet>
    <Transparency />
  </div>
);

export default TransparencyPage;
