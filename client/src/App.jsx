import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { TrustProvider } from './context/TrustContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { WhatsAppFloat } from './components/WhatsAppFloat.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { WorkPage } from './pages/WorkPage.jsx';
import { AnimalRescuePage } from './pages/AnimalRescuePage.jsx';
import { FeedingDrivesPage } from './pages/FeedingDrivesPage.jsx';
import { SanctuaryPage } from './pages/SanctuaryPage.jsx';
import { StoriesPage } from './pages/StoriesPage.jsx';
import { GalleryPage } from './pages/GalleryPage.jsx';
import { VolunteerPage } from './pages/VolunteerPage.jsx';
import { ReportPage } from './pages/ReportPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { DonatePage } from './pages/DonatePage.jsx';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export function App() {
  return (
    <LanguageProvider>
      <TrustProvider>
        <BrowserRouter>
          <ScrollManager />
          <Header />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/activities" element={<WorkPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/animal-rescue" element={<AnimalRescuePage />} />
              <Route path="/feeding-drives" element={<FeedingDrivesPage />} />
              <Route path="/sanctuary" element={<SanctuaryPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/volunteer" element={<VolunteerPage />} />
              <Route path="/report" element={<ReportPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/donate" element={<DonatePage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          {/* <WhatsAppFloat /> */}
        </BrowserRouter>
      </TrustProvider>
    </LanguageProvider>
  );
}

export default App;
