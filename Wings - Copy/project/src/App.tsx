import React from 'react';
import Hero from './components/Hero';
import Technology from './components/Technology';
import Stats from './components/Stats';
import Mission from './components/Mission';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <Technology />
      <Stats />
      <Mission />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;