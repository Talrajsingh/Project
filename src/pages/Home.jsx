import React from "react";
import Hero from "../components/Hero";
import Feature from "../components/Feature";
import Offers from "../components/Offers";
import Testim from "../components/Testim";
import Newsletter from "../components/Newsletter";
import FeaturesSection from "../components/FeaturesSection";


const Home = () => {
  return (
    <div>
      <>
        <Hero />
        <FeaturesSection/>
        <Feature />
        <Offers />
        <Testim/>
        <Newsletter/>
        
      </>
    </div>
  );
};

export default Home;
