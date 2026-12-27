import React from 'react';
import SeoMeta from '../components/SeoMeta';
import Hero from '../components/Hero';
import About from '../components/About';
import DiagonalMarquee from '../components/DiagonalMarquee';
import Services from '../components/Services';
import Projects from '../components/Projects';
import EngineeringProcess from '../components/EngineeringProcess';
import Partnerships from '../components/Partnerships';
import Contact from '../components/Contact';

interface HomePageProps {
  onOpenBooking: (type?: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onOpenBooking }) => {
  return (
    <>
      <SeoMeta
        title="V BUILD | Independent Product Engineering Studio"
        description="Mobile apps, SaaS platforms and custom software built around real business needs. Work directly with your development lead, see progress through demos, and own the agreed source code."
        path="/"
      />
      <Hero onOpenBooking={onOpenBooking} />
      <About compact />
      <DiagonalMarquee />
      <Services />
      <Projects />
      <EngineeringProcess />
      <Partnerships onOpenBooking={onOpenBooking} />
      <Contact />
    </>
  );
};

export default HomePage;
