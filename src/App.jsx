import React, { useState } from 'react';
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

// Inner subpages
import DestinationsPage from './components/DestinationsPage';
import ToursPage from './components/ToursPage';
import BlogPage from './components/BlogPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedItem(null);
    window.scrollTo(0, 0);
  };

  const handleSelectPackage = (id) => {
    if (id === null) {
      handleNavigate('tours');
    } else {
      setSelectedItem(id);
      setCurrentPage('tours');
      window.scrollTo(0, 0);
    }
  };

  const handleSelectArticle = (id) => {
    if (id === null) {
      handleNavigate('blog');
    } else {
      setSelectedItem(id);
      setCurrentPage('blog');
      window.scrollTo(0, 0);
    }
  };

  const handleSearch = (searchData) => {
    // When searching on the hero widget, we can redirect directly to the Destinations page
    handleNavigate('destinations');
  };

  return (
    <>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      <main style={{ minHeight: '80vh' }}>
        {currentPage === 'home' && (
          <>
            <Hero onSearch={handleSearch} />
            <PopularDestinations />
            <WhyChooseUs />
            <TopExperiences />
            <HolidayPackages onSelectPackage={handleSelectPackage} />
            <TravelStories onSelectArticle={handleSelectArticle} />
            <Testimonials />
            <CTA />
          </>
        )}
        {currentPage === 'destinations' && <DestinationsPage />}
        {currentPage === 'tours' && <ToursPage selectedItem={selectedItem} setSelectedItem={setSelectedItem} />}
        {currentPage === 'blog' && <BlogPage selectedItem={selectedItem} setSelectedItem={setSelectedItem} />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </>
  );
}

export default App;
