import { useEffect, useState } from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import Footer from './components/Footer';
import ContactPage from './pages/ContactPage';
import SolutionsPage from './pages/SolutionsPage';

function getPageFromLocation() {
  const path = window.location.pathname.toLowerCase();
  if (path === '/contact' || path === '/contact/') {
    return 'contact';
  }
  if (path === '/solutions' || path === '/solutions/') {
    return 'solutions';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentPage === 'contact') {
      document.title = 'Contact Us | Saudi Oil Solutions (SOS)';
    } else if (currentPage === 'solutions') {
      document.title = 'Our Solutions | Saudi Oil Solutions (SOS)';
    } else {
      document.title =
        'Saudi Oil Solutions (SOS) | Oil, Gas & Petrochemical Chemical Solutions';
    }
  }, [currentPage]);

  const handleNavigate = (target) => {
    if (target === 'contact') {
      if (window.location.pathname !== '/contact') {
        window.history.pushState({}, '', '/contact');
      }
      setCurrentPage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target === 'solutions') {
      if (window.location.pathname !== '/solutions') {
        window.history.pushState({}, '', '/solutions');
      }
      setCurrentPage('solutions');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header activePage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'contact' ? (
          <ContactPage />
        ) : currentPage === 'solutions' ? (
          <SolutionsPage onNavigateContact={() => handleNavigate('contact')} />
        ) : (
          <>
            <HeroBanner />
            <AboutSection />
            <ProductsSection />
          </>
        )}
      </main>

      <Footer activePage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
