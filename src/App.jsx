import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ProblemStrip from './components/ProblemStrip';
import HowItWorks from './components/HowItWorks';
import ForYou from './components/ForYou';
import Story from './components/Story';
import Waitlist from './components/Waitlist';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased">
      <Nav />
      <Hero />
      <ProblemStrip />
      <HowItWorks />
      <ForYou />
      <Story />
      <Waitlist />
      <Footer />
    </div>
  );
}

export default App;