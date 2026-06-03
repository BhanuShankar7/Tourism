import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularDestinations from './components/PopularDestinations';
import WhyChooseUs from './components/WhyChooseUs';
import TopExperiences from './components/TopExperiences';
import HolidayPackages from './components/HolidayPackages';
import TravelStories from './components/TravelStories';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const handleSearch = (searchData) => {
    alert(
      `Trip search query submitted:\n` +
      `• Destination: ${searchData.destination}\n` +
      `• Check-In: ${searchData.checkIn || 'Not specified'}\n` +
      `• Check-Out: ${searchData.checkOut || 'Not specified'}\n` +
      `• Guests: ${searchData.travelers}`
    );
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero onSearch={handleSearch} />
        <PopularDestinations />
        <WhyChooseUs />
        <TopExperiences />
        <HolidayPackages />
        <TravelStories />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
