import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import type { PackageId, PageId } from './types';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'MyProfile — หน้าหลัก',
  services: 'MyProfile — บริการ',
  portfolio: 'MyProfile — ผลงาน',
  contact: 'MyProfile — ติดต่อ',
};

function parseHashPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  if (hash === 'services' || hash === 'portfolio' || hash === 'contact' || hash === 'home') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('resume');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(parseHashPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPackage = (packageId: PackageId) => {
    setSelectedPackage(packageId);
    setPrefilledMessage('');
    navigateTo('contact');
  };

  const handleInquireTemplate = (packageId: PackageId, templateTitle: string) => {
    setSelectedPackage(packageId);
    setPrefilledMessage(`สนใจรูปแบบผลงาน: ${templateTitle}`);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-ink font-body">
      <Header activePage={activePage} onNavigate={navigateTo} />

      <main id="top" className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={navigateTo} />}
        {activePage === 'services' && (
          <ServicesPage onSelectPackage={handleSelectPackage} />
        )}
        {activePage === 'portfolio' && (
          <PortfolioPage onInquireTemplate={handleInquireTemplate} />
        )}
        {activePage === 'contact' && (
          <ContactPage
            initialPackage={selectedPackage}
            initialMessage={prefilledMessage}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
