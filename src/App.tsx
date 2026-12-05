import { useState } from 'react';
import { PageId } from './data/kadData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [focusedServiceId, setFocusedServiceId] = useState<string | null>(null);

  const handleNavigate = (page: PageId, serviceId?: string) => {
    setCurrentPage(page);
    setFocusedServiceId(serviceId || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={(page) => handleNavigate(page)} />}
        {currentPage === 'services' && (
          <ServicesPage
            key={focusedServiceId || 'all'}
            initialServiceId={focusedServiceId}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
