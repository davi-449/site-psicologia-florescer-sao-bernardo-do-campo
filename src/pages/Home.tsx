import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import ApproachesSection from '../components/sections/ApproachesSection';
import WhoIsItFor from '../components/sections/WhoIsItFor';
import SocialProof from '../components/sections/SocialProof';
import Location from '../components/sections/Location';

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Hero />
      <AboutSection />
      <ApproachesSection />
      <WhoIsItFor />
      <SocialProof />
      <Location />
    </>
  );
};

export default Home;
