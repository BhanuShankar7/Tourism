import React, { useState, useEffect } from 'react';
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
  const [activeSection, setActiveSection] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleScroll = () => {
      const sections = ['home', 'destinations', 'about', 'tours', 'blog', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset for sticky header

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavigate = (page) => {
    setActiveSection(page);
    
    // Always navigate to home context first if we were on subpages
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(page);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const el = document.getElementById(page);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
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
    // When searching on the hero widget, scroll to destinations section
    handleNavigate('destinations');
  };

  return (
    <>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage === 'home' ? activeSection : currentPage} />
      <main style={{ minHeight: '80vh' }}>
        {currentPage === 'home' && (
          <>
            <div id="home"><Hero onSearch={handleSearch} /></div>
            <div id="destinations"><PopularDestinations /></div>
            <div id="about"><WhyChooseUs /></div>
            <div id="experiences"><TopExperiences /></div>
            <div id="tours"><HolidayPackages onSelectPackage={handleSelectPackage} /></div>
            <div id="blog"><TravelStories onSelectArticle={handleSelectArticle} /></div>
            <div id="testimonials"><Testimonials /></div>
            <div id="contact"><ContactPage isSection={true} /></div>
            <div id="cta"><CTA /></div>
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
