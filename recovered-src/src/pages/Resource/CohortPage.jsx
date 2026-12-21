import Hero from "../../components/cohort/New/Hero";
import CohortOutcomes from "../../components/cohort/New/CohortOutcomes";
import CohortProducts from "../../components/cohort/New/CohortProducts";
import CohortDirectory from "../../components/cohort/New/CohortLearners";
import CohortTestimonials from "../../components/cohort/New/CohortTestimonials";
import Navbar from "../../components/home/New/Navbar";
import Footer from "../../components/home/New/Footer";

const Cohort = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <CohortOutcomes />
      <CohortProducts />
      <CohortDirectory />
      <CohortTestimonials />
      <Footer />
    </>
  );
};

export default Cohort;
