import Navbar from "../components/layout/navbar/Navbar";
import Hero from "../features/hero/Hero";
import SocialProof from "../features/socialProof/SocialProof";
import ValueProposition from "../features/valueProposition/ValueProposition";
import Brands from "../features/brands/Brands";
import FastLaunch from "../features/fastLaunch/FastLaunch";
import Metrics from "../features/metrics/Metrics";
import Reviews from "../features/reviews/Reviews";
import CaseStudy from "../features/caseStudy/CaseStudy";
import CTA from "../features/cta/CTA";
import LatestTrends from "../features/latestTrends/LatestTrends";
import Footer from "../components/layout/footer/Footer";
import { useState } from "react";

const LandingPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />
      <Hero isOpen={isOpen} />
      <SocialProof />
      <Metrics />
      <ValueProposition />
      <Brands />
      <FastLaunch />
      <Reviews />
      <CaseStudy />
      <CTA />
      <LatestTrends />
      <Footer />
    </>
  );
};

export default LandingPage;
